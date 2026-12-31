import { powerIds, powers, type PowerId } from '../../world/powers'
import type { BattleEvents, Pickup } from '../../world/state'
import type { Frame } from '../frame'
import { overshoot } from './arsenal/shared'
import { burst } from './burst'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { createInstances } from './instances'
import { glowing, solidMaterial } from './materials'
import { createParticlePool } from './particlePool'
import { createPowerSymbol } from './powerShapes'

const capacity = 6
const haloCapacity = 40
const popSeconds = 0.4
const popHeight = 2.4
const facingCamera = -0.75
const swayAngle = 0.45
const motesPerSecond = 7

export const createPowerPickups = (): EffectPart => {
  const symbols = Object.fromEntries(powerIds.map((power) => [power, createInstances(createPowerSymbol(power), solidMaterial(), capacity)])) as Record<PowerId, ReturnType<typeof createInstances>>
  const lights = Object.fromEntries(powerIds.map((power) => [power, glowing(powers[power].colour, 1)])) as Record<PowerId, ReturnType<typeof glowing>>
  const halos = createDiscs(haloCapacity)
  const sparks = createParticlePool(200)
  const ages = new WeakMap<Pickup, number>()
  let clock = 0

  const float = (pickup: Pickup, power: PowerId, beatPulse: number, seconds: number) => {
    const { x, z } = pickup.position
    const age = (ages.get(pickup) ?? 0) + seconds
    ages.set(pickup, age)
    const popped = Math.min(1, age / popSeconds)
    const scale = Math.max(0.05, overshoot(popped)) * (1.05 + beatPulse * 0.16)
    symbols[power].add({ x, y: 1.9 + Math.sin(popped * Math.PI) * popHeight + Math.sin(clock * 2.4 + x) * 0.16, z, pitch: facingCamera, yaw: Math.sin(clock * 1.8 + z) * swayAngle, scaleX: scale })
    halos.add({ x, z, y: 0.22, radius: 1.75 + beatPulse * 0.35, colour: lights[power], edgeAlpha: 0.75, fillAlpha: 0.22, edgeWidth: 0.16 })
    halos.add({ x, z, y: 0.23, radius: 1.1, colour: lights[power], edgeAlpha: 0.4, fillAlpha: 0, edgeWidth: 0.12 })
    if (Math.random() < motesPerSecond * seconds) burst(sparks, { x, y: 0.3, z, count: 1, speed: 0.4, lift: 4, life: 0.9, size: 0.24, from: lights[power], gravity: 0, drag: 0.6, spread: 1.4 })
  }

  return {
    objects: [...powerIds.map((power) => symbols[power].mesh), halos.mesh, sparks.mesh],
    react(events: BattleEvents, { player }: Frame) {
      for (const power of events.powersGained) burst(sparks, { x: player.position.x, y: 1.4, z: player.position.z, count: 34, speed: 13, lift: 10, life: 0.6, size: 0.5, from: lights[power], gravity: 8, drag: 3 })
    },
    update({ battle, beatPulse, seconds }: Frame) {
      clock += seconds
      powerIds.forEach((power) => symbols[power].begin())
      halos.begin()
      for (const pickup of battle.pickups) if (pickup.power) float(pickup, pickup.power, beatPulse, seconds)
      powerIds.forEach((power) => symbols[power].commit())
      halos.commit()
      sparks.update(seconds)
    },
    clear: sparks.clear,
  }
}
