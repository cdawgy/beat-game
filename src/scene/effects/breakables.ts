import { Color, MeshBasicMaterial, MeshLambertMaterial } from 'three'
import { currentSettings } from '../../profile/profile'
import type { Breakable } from '../../world/breakables'
import { isGone } from '../../world/climb/whatStoodThere'
import { mapOf } from '../../world/mapOf'
import type { Point } from '../../world/maths'
import { currentRealm } from '../../world/progress'
import { everyRealm, type RealmId } from '../../world/realms'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'
import { looks } from '../looks'
import type { BreakableLook } from '../looks/look'
import { burst } from './burst'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { createInstances } from './instances'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'
import { secondsToFall } from '../world/fallingGround'

const capacity = 24
const shardCapacity = 160
const shardsPerColour = 5
const modelScale = 1.15
const usualGlow = 0.9
const glowOnBeat = 0.5
const dropGravity = 34

type Dropping = Breakable & { age: number }

const createWares = ({ model, shard, shardColours, light }: BreakableLook) => {
  const { solid, glow } = model()
  return { solid: solid!, glow: glow!, shard: shard(), shards: shardColours.map((hex) => new Color(hex)), light: glowing(light, 0.8), puff: glowing(light, 1.4) }
}

export const createBreakables = (): EffectPart => {
  const lit = () => new MeshLambertMaterial({ vertexColors: true, flatShading: true })
  const wares = Object.fromEntries(Object.entries(looks).map(([id, { breakable }]) => [id, createWares(breakable)])) as Record<RealmId, ReturnType<typeof createWares>>
  let shownRealm: RealmId = everyRealm[0].id
  const bodies = createInstances(wares[shownRealm].solid, lit(), capacity)
  const glows = createInstances(wares[shownRealm].glow, new MeshBasicMaterial({ vertexColors: true }), capacity)
  const shards = createParticlePool(shardCapacity, wares[shownRealm].shard, new MeshLambertMaterial({ flatShading: true }))
  const puffs = createParticlePool(120)
  const halos = createDiscs(capacity)
  const glowTint = new Color()
  let standing: Breakable[] = []
  let dropping: Dropping[] = []

  const show = (realm: RealmId) => {
    if (realm === shownRealm) return
    shownRealm = realm
    bodies.mesh.geometry = wares[realm].solid
    glows.mesh.geometry = wares[realm].glow
    shards.mesh.geometry = wares[realm].shard
    shards.clear()
  }

  const shatter = ({ x, z }: Point) => {
    const { shards: colours, puff } = wares[shownRealm]
    for (const from of colours) burst(shards, { x, y: 1.1, z, count: shardsPerColour, speed: 10, lift: 13, life: 0.85, size: 1.05, from, gravity: 30, drag: 1.2, spread: 0.6 })
    burst(puffs, { x, y: 0.9, z, count: 14, speed: 9, lift: 6, life: 0.4, size: 0.5, from: puff, gravity: 4, drag: 4 })
  }

  return {
    objects: [bodies.mesh, glows.mesh, shards.mesh, puffs.mesh, halos.mesh],
    react(events: BattleEvents, { battle }: Frame) {
      events.smashed.forEach(shatter)
      if (events.groundFell === null) return
      const ground = mapOf(battle)
      dropping.push(...standing.filter(({ position }) => isGone(ground, position)).map((breakable) => ({ ...breakable, age: 0 })))
    },
    update({ battle, beatPulse, seconds }: Frame) {
      show(currentRealm(battle).id)
      bodies.begin()
      glows.begin()
      halos.begin()
      for (const { position: { x, z }, turn, size } of battle.breakables) {
        const scale = size * modelScale
        const pose = { x, y: 0, z, yaw: turn, scaleX: scale * (1 - beatPulse * 0.05), scaleY: scale * (1 + beatPulse * 0.12), scaleZ: scale * (1 - beatPulse * 0.05) }
        bodies.add(pose)
        glows.add({ ...pose, colour: glowTint.setScalar(usualGlow + beatPulse * glowOnBeat) })
        halos.add({ x, z, y: 0.18, radius: 1.5 * scale, colour: wares[shownRealm].light, edgeAlpha: beatPulse * 0.4, fillAlpha: 0.1, edgeWidth: 0.4 })
      }
      standing = battle.breakables
      dropping = dropping.filter(({ age }) => age < secondsToFall)
      const isCalm = currentSettings().reducedMotion
      for (const fallen of dropping) {
        fallen.age += seconds
        const { position: { x, z }, turn, size, age } = fallen
        const scale = size * modelScale * (isCalm ? Math.max(0.01, 1 - age / secondsToFall) : 1)
        const pose = { x, y: isCalm ? 0 : -dropGravity * age * age, z, yaw: turn, pitch: isCalm ? 0 : age * 3, roll: isCalm ? 0 : age * 2, scaleX: scale }
        bodies.add(pose)
        glows.add({ ...pose, colour: glowTint.setScalar(usualGlow) })
      }
      bodies.commit()
      glows.commit()
      halos.commit()
      shards.update(seconds)
      puffs.update(seconds)
    },
    clear() {
      standing = []
      dropping = []
      shards.clear()
      puffs.clear()
    },
  }
}
