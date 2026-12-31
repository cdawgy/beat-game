import { Color, Group } from 'three'
import { currentSettings } from '../../../profile/profile'
import type { Point } from '../../../world/maths'
import { activeRunes, goldRadius, type RunesState } from '../../../world/runes/state'
import type { BattleEvents } from '../../../world/state'
import { burst } from '../../effects/burst'
import { createDiscs } from '../../effects/discs'
import { glowing } from '../../effects/materials'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame } from '../../frame'
import { hoverHeight } from '../../terrain/ground'

const mostRings = 48
const ringBars = 0.22
const sight = 40

const gold = glowing('#ffd23c', 1.6)
const ember = glowing('#c86a00', 1)
const red = glowing('#ff3418', 1.6)
const maroon = glowing('#7a0800', 1)

const sparksFor: Record<string, { count: number; speed: number; lift: number; size: number; from: Color; to: Color }> = {
  runeBurst: { count: 7, speed: 9, lift: 8, size: 0.4, from: gold, to: ember },
  runeTurned: { count: 14, speed: 7, lift: 6, size: 0.4, from: gold, to: ember },
  bossTurned: { count: 14, speed: 7, lift: 6, size: 0.4, from: red, to: maroon },
  dialSet: { count: 90, speed: 20, lift: 12, size: 0.65, from: gold, to: ember },
}

export const createRuneBursts = () => {
  const rings = createDiscs(mostRings)
  const sparks = createParticlePool(260)

  const scatter = (kind: string, { x, z }: Point) => {
    const look = sparksFor[kind]
    if (look) burst(sparks, { ...look, x, z, y: hoverHeight(x, z) + 0.6, life: 0.7, spread: 1.2 })
  }

  return {
    group: new Group().add(rings.mesh, sparks.mesh),
    react({ twist }: BattleEvents, { player }: Frame) {
      for (const { kind, position } of twist) {
        if (position && Math.abs(position.x - player.position.x) < sight && Math.abs(position.z - player.position.z) < sight) scatter(kind, position)
      }
    },
    update(state: RunesState | null, { barPosition, seconds }: Frame) {
      const { flashStrength } = currentSettings()
      rings.begin()
      for (const { position, burstAt, isGold } of state ? activeRunes(state) : []) {
        const age = (barPosition - burstAt) / ringBars
        if (!isGold || age < 0 || age >= 1) continue
        const fade = (1 - age) * (0.35 + 0.65 * flashStrength)
        rings.add({ x: position.x, z: position.z, y: 0.3, radius: goldRadius * (0.5 + age * 0.5), colour: gold, edgeAlpha: fade, fillAlpha: fade * 0.4, edgeWidth: 0.22 })
      }
      rings.commit()
      sparks.update(seconds)
    },
  }
}
