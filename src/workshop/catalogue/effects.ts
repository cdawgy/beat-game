import { Group } from 'three'
import { gemTiers } from '../../gemColours'
import { createCreatures } from '../../scene/creatures/createCreatures'
import { createArrows } from '../../scene/effects/arrows'
import { createBreakables } from '../../scene/effects/breakables'
import { createEffects } from '../../scene/effects/createEffects'
import type { EffectPart } from '../../scene/effects/effectPart'
import { createEnemyShots } from '../../scene/effects/enemyShots'
import { createGems } from '../../scene/effects/gems'
import { createPotions } from '../../scene/effects/potions'
import { createPowerPickups } from '../../scene/effects/powerPickups'
import { createPowerRings } from '../../scene/effects/powerRings'
import { createSpiritAxes } from '../../scene/effects/spiritAxes'
import { createTreasureChests } from '../../scene/effects/treasureChests'
import { createHero } from '../../scene/hero/createHero'
import { heroes } from '../../world/heroes'
import { weaponLooks } from '../../scene/items/itemLooks'
import { weaponIds, weapons, type Loadout, type WeaponId } from '../../world/arsenal'
import { createBattle } from '../../world/battle'
import { firstLevel } from '../../world/levels'
import { createEnemy } from '../../world/creatures'
import { beatsPerBar, hasCrossed } from '../../world/crafts/turns'
import type { Point } from '../../world/maths'
import { createPlayer, type Player } from '../../world/player'
import { lastingPowerIds, powerIds, powers, type PowerId, type PowersLeft } from '../../world/powers'
import { everyRealm, type Realm } from '../../world/realms'
import { createEvents, type Battle, type BattleEvents, type Enemy, type EnemyRole, type Pickup, type Strike } from '../../world/state'
import { advanceCrafts, attackOnRhythm } from '../../world/weapons'
import { emptyBattle, exhibitOf, frameOf } from './frames'
import type { Entry, Exhibit, Tick } from './types'

const createEffectExhibit = (create: () => EffectPart, changes: () => Partial<Battle>): Exhibit => {
  const part = create()
  const battle = emptyBattle(changes())
  return exhibitOf(part.objects, (tick) => part.update(frameOf(tick, battle)))
}

const pickup = (kind: Pickup['kind'], value = 1): Partial<Battle> => ({
  pickups: [{ kind, value, position: { x: 0, z: 0 }, chaseSpeed: 0, isChasing: false }],
})

const effectEntry = (id: string, name: string, group: string, file: string, soundIds: string[], viewRadius: number, make: () => Exhibit): Entry => ({
  id: `${group.toLowerCase()}.${id}`,
  name,
  group,
  kind: group === 'Pickups' ? 'pickup' : 'projectile',
  sourceFile: `src/scene/effects/${file}.ts`,
  soundIds,
  states: [],
  viewRadius,
  make,
})

const gemEntries = () =>
  gemTiers.map(({ below, colour }, index) => {
    const value = Number.isFinite(below) ? below - 1 : gemTiers[index - 1].below
    return effectEntry(`gem.${index + 1}`, `Gem tier ${index + 1} (${colour})`, 'Pickups', 'gems', [`pickup.gem.${index + 1}`], 1.2, () =>
      createEffectExhibit(createGems, () => pickup('gem', value)),
    )
  })

const arena = 'ARSENL'
const crowd: [EnemyRole, number, number][] = [
  ['footman', 0.3, 5], ['swarmling', 0.8, 7], ['swarmling', 1.3, 6], ['footman', 1.9, 6.5], ['swarmling', 2.7, 5], ['crusher', 3.6, 8], ['footman', 4.5, 5.5], ['swarmling', 5, 7.5], ['swarmling', 5.6, 6],
]
const undying = 1e9
const barsUntilReturn = 0.6

const crowdAround = ({ x, z }: Point) =>
  crowd.map(([role, angle, distance]) => {
    const enemy = createEnemy(role, { x: x + Math.sin(angle) * distance, z: z + Math.cos(angle) * distance }, 0)
    return Object.assign(enemy, { age: 5, facing: angle + Math.PI, health: role === 'swarmling' ? enemy.health : undying })
  })

type Direction = (events: BattleEvents, battle: Battle, tick: Tick, player: Player, isOnBeat: boolean) => void

const createFightExhibit = (loadout: Loadout, evolved: WeaponId[], direct: Direction = () => {}): Exhibit => {
  const player = createPlayer()
  const battle = createBattle(0, player, { levelId: firstLevel.id, realmIndex: 0, isAtBoss: false, seed: arena, loadout })
  Object.assign(battle, { evolved, enemies: crowdAround(player.position) })
  player.facing = 0.5
  const creatures = createCreatures()
  const effects = createEffects()
  const hero = createHero()
  const stage = new Group().add(creatures.group, hero.group, effects.group)
  stage.position.set(-player.position.x, 0, -player.position.z)
  stage.traverse((child) => (child.userData.ignoreBounds = true))

  let fallen: { enemy: Enemy; returnsAtBar: number }[] = []

  const replaceTheFallen = (events: BattleEvents, bar: number) => {
    for (const enemy of battle.enemies.filter(({ health }) => health <= 0)) {
      events.deaths.push({ position: { ...enemy.position }, kind: enemy.kind })
      fallen.push({ enemy, returnsAtBar: bar + barsUntilReturn })
    }
    const returning = fallen.filter(({ returnsAtBar }) => returnsAtBar <= bar)
    fallen = fallen.filter(({ returnsAtBar }) => returnsAtBar > bar)
    battle.enemies = [...battle.enemies.filter(({ health }) => health > 0), ...returning.map(({ enemy }) => createEnemy(enemy.kind, enemy.position, 0))]
  }

  const fight = (tick: Tick) => {
    const { barPosition, seconds } = tick
    const from = battle.previousBar
    const events = createEvents()
    attackOnRhythm(battle, player, from, barPosition, events)
    replaceTheFallen(events, barPosition)
    advanceCrafts({ battle, player, from, to: barPosition, seconds, events })
    direct(events, battle, tick, player, hasCrossed(from, barPosition, beatsPerBar))
    for (const enemy of battle.enemies) {
      enemy.age += seconds
      for (const clock of ['secondsFlashing', 'slowedSecondsLeft', 'burnSecondsLeft'] as const) enemy[clock] = Math.max(0, enemy[clock] - seconds)
    }
    battle.previousBar = barPosition
    return events
  }

  return exhibitOf([stage], (tick) => {
    const frame = { ...frameOf(tick, battle), player }
    if (tick.seconds) effects.react(fight(tick), frame)
    creatures.update(frame)
    hero.update(frame)
    effects.update(frame)
  })
}

const stepOntoTheRune: Direction = (_, { enemies }, { barPosition }, { position }) => {
  const [walker] = enemies
  const [, angle, farthest] = crowd[0]
  const distance = farthest - (farthest - 1.6) * Math.max(0, Math.sin(barPosition * Math.PI))
  Object.assign(walker.position, { x: position.x + Math.sin(angle) * distance, z: position.z + Math.cos(angle) * distance })
}

const fallOnTheBeat: Direction = (_, { enemies }, __, ___, isOnBeat) => {
  const weakest = isOnBeat && enemies.find(({ kind, age }) => kind === 'swarmling' && age > 0.5)
  if (weakest) weakest.health = 0
}

const directions: Partial<Record<WeaponId, Direction>> = { runeMines: stepOntoTheRune, soulLantern: fallOnTheBeat }

const attackEntries = () =>
  weaponIds.filter((weapon) => weaponLooks[weapon].effect !== 'shared').flatMap((weapon) =>
    [false, true].map((isEvolved) => {
      const { name, evolution, upgrades } = weapons[weapon]
      const title = isEvolved ? `${name}, evolved: ${evolution.name}` : name
      const entry = effectEntry(isEvolved ? `${weapon}.evolved` : weapon, title, 'Attacks', 'arsenal/createArsenal', [`weapon.${weapon}.hit`, `weapon.${weapon}.bar`], 9, () =>
        createFightExhibit({ [weapon]: isEvolved ? upgrades.length + 1 : 1 }, isEvolved ? [weapon] : [], directions[weapon]),
      )
      return { ...entry, sourceFile: `src/weapons/${weapon}/effect.ts` }
    }),
  )

const busyWeapons: WeaponId[] = ['frostOrb', 'moonblade', 'starfall', 'ravenFlock']

const warningsAround = ({ x, z }: Point, source: Enemy, bar: number): Strike[] => {
  const callBar = Math.floor(bar / 2) * 2
  const shared = { source, damage: 0, callBar, hitBar: callBar + 1, hasLanded: bar > callBar + 1 }
  if (bar > callBar + 1.2) return []
  return [
    { ...shared, kind: 'crusher', shape: 'circle', effect: 'slam', centre: { x: x - 4.5, z: z + 3 }, heading: { x: 0, z: 1 }, length: 0, width: 4.5 },
    { ...shared, kind: 'charger', shape: 'line', effect: 'dash', centre: { x: x + 9, z: z - 8 }, heading: { x: -0.6, z: 0.8 }, length: 17, width: 2.4 },
  ]
}

const busyExhibit = () =>
  createFightExhibit(Object.fromEntries(busyWeapons.map((weapon) => [weapon, 5])), busyWeapons, (_, battle, { barPosition }, { position }) => {
    battle.strikes = warningsAround(position, battle.enemies[0], barPosition)
  })

const powerPickup = (power: PowerId): Partial<Battle> => ({ pickups: pickup('power').pickups!.map((each) => ({ ...each, power })) })

const barsBetweenSmashes = 2

const createBreakableExhibit = (realm: Realm): Exhibit => {
  const part = createBreakables()
  const breakable = { position: { x: 0, z: 0 }, turn: 0.4, size: 1 }
  const battle = emptyBattle({ realmIndex: firstLevel.realms.indexOf(realm), breakables: [breakable] })
  return exhibitOf(part.objects, (tick) => {
    const isWhole = tick.barPosition % barsBetweenSmashes < 1
    const isSmashedNow = !isWhole && battle.breakables.length > 0
    const frame = frameOf(tick, battle, realm)
    if (isSmashedNow) part.react?.({ ...createEvents(), smashed: [breakable.position] }, frame)
    battle.breakables = isWhole ? [breakable] : []
    part.update(frame)
  })
}

const createRingsExhibit = (): Exhibit => {
  const part = createPowerRings()
  const battle = emptyBattle()
  return exhibitOf(part.objects, (tick) => {
    battle.powersLeft = Object.fromEntries(lastingPowerIds.map((power) => [power, powers[power].seconds - (tick.elapsed % powers[power].seconds)])) as PowersLeft
    part.update(frameOf(tick, battle))
  })
}

const createHoverRingExhibit = (): Exhibit => {
  const part = createPowerRings()
  const { id, hoverSeconds } = heroes.vesper
  const battle = emptyBattle({ hero: id })
  return exhibitOf(part.objects, (tick) => {
    battle.hoverLeft = (hoverSeconds ?? 0) - (tick.elapsed % (hoverSeconds ?? 1))
    part.update(frameOf(tick, battle))
  })
}

const blastEachBar: Direction = (events, battle, { barPosition }, { position }, isOnBeat) => {
  const beat = Math.floor(barPosition * 4) % 4
  battle.blast = beat === 3 ? { bar: Math.floor(barPosition) + 1, isCalled: true } : null
  if (isOnBeat && beat === 0) events.blastAt = { ...position }
}

const flying = { position: { x: 0, z: 0 }, heading: { x: 0, z: 1 }, secondsLeft: 9 }

export const effectEntries = (): Entry[] => [
  ...gemEntries(),
  effectEntry('potion', 'Potion', 'Pickups', 'potions', ['pickup.potion'], 1.6, () => createEffectExhibit(createPotions, () => pickup('potion'))),
  effectEntry('chest', 'Treasure chest', 'Pickups', 'treasureChests', ['hero.evolution'], 3.5, () => createEffectExhibit(createTreasureChests, () => pickup('enhancement'))),
  effectEntry('lightChest', 'Small chest', 'Pickups', 'treasureChests', ['hero.levelUp'], 3.5, () => createEffectExhibit(createTreasureChests, () => pickup('lightChest'))),
  ...powerIds.map((power) =>
    effectEntry(`power.${power}`, `Power-up: ${powers[power].name}`, 'Pickups', 'powerShapes', [`pickup.power.${power}`], 2.6, () => createEffectExhibit(createPowerPickups, () => powerPickup(power))),
  ),
  effectEntry('powerRings', 'Time left on every power-up', 'Pickups', 'powerRings', [], 3.5, createRingsExhibit),
  effectEntry('hoverRing', 'Time left over deep water (Vesper)', 'Pickups', 'powerRings', [], 3.5, createHoverRingExhibit),
  ...everyRealm.map((realm) => ({ ...effectEntry(`breakable.${realm.id}`, `Breakable: ${realm.name}`, 'Breakables', 'breakables', [`world.smash.${realm.id}`], 3, () => createBreakableExhibit(realm)), sourceFile: `src/scene/looks/${realm.id}.ts` })),
  effectEntry('blast', 'Blast going off', 'Attacks', 'blastWave', ['pickup.blast'], 14, () => createFightExhibit({}, [], blastEachBar)),
  effectEntry('arrow', 'Arrow', 'Projectiles', 'arrows', ['weapon.elvenBow.hit'], 1.8, () =>
    createEffectExhibit(createArrows, () => ({ arrows: [{ ...flying, size: 1, damage: 0, hitsLeft: 1, struck: new Set() }] })),
  ),
  effectEntry('axes', 'Spirit axes in flight', 'Projectiles', 'spiritAxes', ['weapon.spiritAxes.hit'], 7, () => createEffectExhibit(createSpiritAxes, () => ({ loadout: { spiritAxes: 1 } }))),
  effectEntry('enemyShot', 'Enemy shot', 'Projectiles', 'enemyShots', ['enemy.shooterAnswer'], 1.6, () =>
    createEffectExhibit(createEnemyShots, () => ({ enemyShots: [{ ...flying, damage: 0 }] })),
  ),
  ...attackEntries(),
  effectEntry('dodge', "Dodge, from the Wanderer's Cloak", 'Attacks', 'arsenal/relicFlashes', [], 7, () => createFightExhibit({}, [], (events, _battle, { barPosition }, _player, isOnBeat) => (events.hasDodged = isOnBeat && Math.floor(barPosition * 4) % 2 === 0))),
  effectEntry('phoenix', 'Rising again, from the Phoenix Feather', 'Attacks', 'arsenal/relicFlashes', [], 12, () => createFightExhibit({}, [], (events, _battle, { barPosition }, _player, isOnBeat) => (events.hasRisen = isOnBeat && Math.floor(barPosition * 4) % 8 === 0))),
  effectEntry('busy', 'Four evolved weapons with enemy warnings', 'Attacks', 'arsenal/createArsenal', [], 11, busyExhibit),
]
