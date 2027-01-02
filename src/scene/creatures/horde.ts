import { Color, Group, Matrix4, Object3D } from 'three'
import { currentSettings } from '../../profile/profile'
import { isGone } from '../../world/climb/whatStoodThere'
import { enemiesOf, isBoss, isBossKind, isLarge, traits } from '../../world/creatures'
import { mapOf } from '../../world/mapOf'
import { currentRealm } from '../../world/progress'
import { twistOf } from '../../world/twists/twistList'
import type { Realm, RealmId } from '../../world/realms'
import type { Battle, BattleEvents, Enemy, EnemyKind } from '../../world/state'
import type { Frame } from '../frame'
import { groundHeight } from '../terrain/ground'
import { secondsToFall } from '../world/fallingGround'
import { bossKinds } from '../../bosses/bossList'
import { bossLooks, creatureOf } from './catalogue'
import type { Creature, Risen } from './creature'
import { createEliteHalos } from './eliteHalos'
import { createWardenCrowns } from './wardenCrowns'
import { createHealthBars } from './healthBars'
import { breed, createHerd, type Herd, type Species } from './herd'
import { createPose, eliteScale, flashSeconds, poseEnemy, wardenScaleOf } from './poses'
import { createRiggedBosses } from './rig/riggedBosses'
import { createSkins } from './skins'

const capacityFor = (kind: EnemyKind) => Math.ceil(traits[kind].mostAtOnce * 1.2) + 10

const plain = new Color(1, 1, 1)
const burning = new Color(2.6, 0.95, 0.25)
const poisoned = new Color(0.7, 2.1, 0.45)
const elite = new Color(1.75, 1.35, 0.5)
const crownDrop = 0.82
const mostTumbling = 48
const tumbleGravity = 34

type Seat = { boss: Enemy; battle: Battle; herd: Herd; at: Matrix4; isVacated: boolean }

type Tumbler = { kind: EnemyKind; x: number; z: number; facing: number; spin: number; age: number }

export const tintOf = (enemy: Enemy) => {
  if (enemy.burnSecondsLeft > 0) return enemy.isPoisoned ? poisoned : burning
  return enemy.isElite ? elite : plain
}

export const flashOf = (enemy: Enemy) => {
  const share = Math.min(1, enemy.secondsFlashing / flashSeconds)
  const strength = isBoss(enemy) ? 0.16 : isLarge(enemy) || enemy.isElite ? 0.28 : 0.55
  return Math.min(1, share * 1.5) * strength
}

export const createHorde = () => {
  const group = new Group()
  const skins = createSkins()
  const skinOf = (creature: Creature) => (creature.isGhostly ? skins.ghostly : skins.solid)
  const riggedBosses = createRiggedBosses(skinOf)
  const healthBars = createHealthBars()
  const halos = createEliteHalos()
  const crowns = createWardenCrowns()
  const herds = new Map<EnemyKind | `${EnemyKind}.twin`, Herd>()
  const twins = new Map<EnemyKind, Herd>()
  const isSecond = new WeakMap<Enemy, boolean>()
  let twinsSeen = 0
  const bred = new Map<string, Species>()
  const figure = new Object3D()
  figure.rotation.order = 'YXZ'
  const pose = createPose()
  let shownRealm: RealmId | undefined
  let tumblers: Tumbler[] = []
  let heldAt: Pick<Frame, 'barPosition' | 'elapsed'> | null = null
  let seat: Seat | null = null
  group.add(halos.mesh, crowns.group, healthBars.group, riggedBosses.group)

  const speciesFor = (key: string, creature: Creature, capacity: number) => {
    const known = bred.get(key)
    if (known) return known
    const species = breed(creature, capacity)
    bred.set(key, species)
    return species
  }

  const settle = (kind: EnemyKind, realm: RealmId) => {
    const isOfTheRealm = !isBossKind(kind)
    const creature = isOfTheRealm ? creatureOf(realm, kind) : bossLooks[kind]
    const species = speciesFor(isOfTheRealm ? `${realm}-${kind}` : kind, creature, capacityFor(kind))
    raise(kind, kind, species, creature)
    if (creature.twin) twins.set(kind, raise(`${kind}.twin`, kind, speciesFor(`${kind}.twin`, creature.twin, capacityFor(kind)), creature.twin))
  }

  const raise = (key: EnemyKind | `${EnemyKind}.twin`, kind: EnemyKind, species: Species, creature: Creature) => {
    const herd = herds.get(key)
    if (herd) {
      herd.become(species, skinOf(creature))
      return herd
    }
    const created = createHerd(species, skinOf(creature), capacityFor(kind))
    herds.set(key, created)
    group.add(created.mesh)
    return created
  }

  const herdOf = (enemy: Enemy) => {
    const twin = twins.get(enemy.kind)
    if (!twin) return herds.get(enemy.kind)
    if (!isSecond.has(enemy)) isSecond.set(enemy, twinsSeen++ % 2 === 1)
    return isSecond.get(enemy) ? twin : herds.get(enemy.kind)
  }

  const leaveSeat = (boss: Enemy, { leftBehind }: Risen, battle: Battle) => {
    const species = speciesFor(`${boss.kind}-seat`, leftBehind, 1)
    const herd = seat?.herd.species() === species ? seat.herd : createHerd(species, skinOf(leftBehind), 1)
    figure.position.set(boss.position.x, groundHeight(boss.position.x, boss.position.z), boss.position.z)
    figure.rotation.set(0, riggedBosses.facingOf(boss), 0)
    figure.scale.setScalar(1)
    figure.updateMatrix()
    group.add(herd.mesh)
    seat = { boss, battle, herd, at: figure.matrix.clone(), isVacated: false }
  }

  const riseBelowHalf = (boss: Enemy, herd: Herd, battle: Battle) => {
    if (!isBossKind(boss.kind)) return
    const seated = bossLooks[boss.kind]
    const { risen } = seated
    if (!risen) return
    const creature = boss.isBelowHalf ? risen.look : seated
    herd.become(speciesFor(boss.isBelowHalf ? `${boss.kind}-risen` : boss.kind, creature, capacityFor(boss.kind)), skinOf(creature))
    if (!boss.isBelowHalf && seat?.boss === boss) seat.isVacated = true
    if (boss.isBelowHalf && (seat?.boss !== boss || seat.isVacated)) leaveSeat(boss, risen, battle)
  }

  const showSeat = (battle: Battle) => {
    if (!seat) return
    seat.herd.clear()
    const isStillThere = seat.battle === battle && seat.boss.isBelowHalf && (battle.stage === 'bossDefeated' || battle.enemies.includes(seat.boss))
    if (isStillThere) seat.herd.add(seat.at, plain, 0)
    seat.herd.commit()
  }

  const drop = (herd: Herd) => {
    group.remove(herd.mesh)
    herd.mesh.dispose()
  }

  const freeRisen = (kind: EnemyKind) => {
    if (!isBossKind(kind) || !bossLooks[kind].risen) return
    const herd = herds.get(kind)
    if (herd) drop(herd)
    if (seat) drop(seat.herd)
    herds.delete(kind)
    seat = null
    for (const key of [kind, `${kind}-risen`, `${kind}-seat`]) {
      bred.get(key)?.geometry.dispose()
      bred.delete(key)
    }
  }

  const enterRealm = (realm: Realm) => {
    if (realm.id === shownRealm) return
    bossKinds.forEach(freeRisen)
    riggedBosses.free()
    shownRealm = realm.id
    enemiesOf(realm).forEach((role) => settle(role, realm.id))
    if (riggedBosses.isRigged(realm.boss)) riggedBosses.prepare(realm.boss)
    else if (!herds.has(realm.boss)) settle(realm.boss, realm.id)
  }

  const place = (enemy: Enemy, frame: Frame) => {
    if (isBoss(enemy) && riggedBosses.isRigged(enemy.kind)) {
      const { risen } = bossLooks[enemy.kind]
      if (risen && enemy.hasBroken && seat?.boss !== enemy) leaveSeat(enemy, risen, frame.battle)
      return riggedBosses.place(enemy, frame, tintOf(enemy), flashOf(enemy))
    }
    const { battle, barPosition, elapsed, beatPulse } = frame
    if (!herds.has(enemy.kind)) settle(enemy.kind, currentRealm(battle).id)
    const herd = herdOf(enemy)
    if (!herd) return
    if (isBoss(enemy)) riseBelowHalf(enemy, herd, battle)
    const { creature, height } = herd.species()
    poseEnemy(pose, enemy, creature.gait, isBoss(enemy), barPosition, elapsed)
    const floor = groundHeight(pose.x, pose.z)
    figure.position.set(pose.x, floor + pose.y, pose.z)
    figure.rotation.set(pose.lean, pose.facing, pose.roll)
    figure.scale.set(pose.width, pose.height, pose.length)
    figure.updateMatrix()
    herd.add(figure.matrix, tintOf(enemy), flashOf(enemy))
    if (isBoss(enemy)) return
    const { radius } = traits[enemy.kind]
    const elevation = creature.gait.elevation ?? 0
    const crest = floor + height * wardenScaleOf(enemy) + elevation
    const eliteCrest = floor + (height + elevation) * eliteScale
    if (enemy.isWarden) {
      crowns.add(pose.x, crest + 0.4, pose.z, radius * wardenScaleOf(enemy), elapsed, beatPulse)
      healthBars.add(pose.x, crest + 2, pose.z, 5, enemy.health / enemy.fullHealth)
      return
    }
    if (enemy.isElite) {
      halos.add(pose.x, pose.z, radius * 2.3, elapsed, beatPulse)
      crowns.add(pose.x, eliteCrest * crownDrop + floor * (1 - crownDrop), pose.z, radius, elapsed, beatPulse)
      healthBars.add(pose.x, eliteCrest + 0.9, pose.z, 4, enemy.health / enemy.fullHealth)
      return
    }
    if (enemy.health < enemy.fullHealth && isLarge(enemy)) {
      healthBars.add(pose.x, floor + height + elevation + 0.5, pose.z, Math.max(1.6, radius * 1.8), enemy.health / enemy.fullHealth)
    }
  }

  const tumble = (tumbler: Tumbler, seconds: number) => {
    const herd = herds.get(tumbler.kind)
    if (!herd) return
    tumbler.age += seconds
    const { x, z, facing, spin, age } = tumbler
    const isCalm = currentSettings().reducedMotion
    figure.position.set(x, groundHeight(x, z) - (isCalm ? 0 : tumbleGravity * age * age), z)
    figure.rotation.set(isCalm ? 0 : age * spin, facing, isCalm ? 0 : age * spin * 0.6)
    figure.scale.setScalar(isCalm ? Math.max(0.01, 1 - age / secondsToFall) : 1)
    figure.updateMatrix()
    herd.add(figure.matrix, plain, 0)
  }

  return {
    group,
    react(events: BattleEvents, { battle }: Frame) {
      if (events.groundFell === null) return
      const ground = mapOf(battle)
      for (const { kind, position } of events.deaths) {
        if (tumblers.length >= mostTumbling || isBossKind(kind) || !isGone(ground, position)) continue
        tumblers.push({ kind, x: position.x, z: position.z, facing: Math.random() * Math.PI * 2, spin: 3 + Math.random() * 5, age: 0 })
      }
    },
    update(frame: Frame) {
      const { battle, beatPulse } = frame
      heldAt = twistOf(battle)?.holdsStill?.(battle) ? (heldAt ?? { barPosition: frame.barPosition, elapsed: frame.elapsed }) : null
      const posed = heldAt ? { ...frame, ...heldAt } : frame
      const { barPosition } = posed
      enterRealm(currentRealm(battle))
      skins.uniforms.wingLift.value = Math.cos(barPosition * 4 * Math.PI * 2) * 0.3
      skins.uniforms.shine.value = 0.45 + beatPulse * 0.45
      herds.forEach((herd) => herd.clear())
      riggedBosses.begin()
      healthBars.clear()
      halos.clear()
      crowns.clear()
      for (const enemy of battle.enemies) place(enemy, posed)
      showSeat(battle)
      tumblers = tumblers.filter(({ age }) => age < secondsToFall)
      for (const tumbler of tumblers) tumble(tumbler, frame.seconds)
      herds.forEach((herd) => herd.commit())
      riggedBosses.commit()
      healthBars.commit()
      halos.commit()
      crowns.commit()
    },
  }
}
