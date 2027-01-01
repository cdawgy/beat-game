import type { Triple } from '../parts'
import type { Key, Keys } from './rig'

export type Posed = { turn: Triple; shift: Triple; stretch: Triple; at: Triple; away: number; glow: number }

const resting = (): Posed => ({ turn: [0, 0, 0], shift: [0, 0, 0], stretch: [1, 1, 1], at: [0, 0, 0], away: 0, glow: 0 })

const axes = [0, 1, 2] as const

export const createBlend = (names: string[]) => {
  const posed = new Map<string, Posed>(names.map((name) => [name, resting()]))

  const layKey = (joint: Posed, { turn, shift, stretch, at, glow = 0 }: Key, weight: number, calm: number) => {
    for (const axis of axes) {
      if (turn) joint.turn[axis] += turn[axis] * weight * calm
      if (shift) joint.shift[axis] += shift[axis] * weight * calm
      if (stretch) joint.stretch[axis] *= 1 + (stretch[axis] - 1) * weight
      if (at) joint.at[axis] += at[axis] * weight
    }
    if (at) joint.away += weight
    joint.glow += glow * weight
  }

  return {
    of: (name: string) => posed.get(name)!,
    reset() {
      for (const joint of posed.values()) Object.assign(joint, resting())
    },
    lay(keys: Keys | undefined, weight: number, calm = 1) {
      if (!keys || Math.abs(weight) < 0.0001) return
      for (const name in keys) {
        const joint = posed.get(name)
        const key = keys[name]
        if (joint && key) layKey(joint, key, weight, calm)
      }
    },
  }
}

export type Blend = ReturnType<typeof createBlend>
