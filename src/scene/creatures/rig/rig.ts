import type { BossAttack } from '../../../world/state'
import type { Shape } from '../../../world/strikeShapes'
import type { BufferGeometry } from 'three'
import type { Triple } from '../parts'

export type Key = { turn?: Triple; shift?: Triple; stretch?: Triple; at?: Triple; glow?: number }
export type Keys = Record<string, Key | undefined>

export type Moment = { note: number; notes: number; side: 1 | -1; isFirst: boolean; isLast: boolean; isTurned: boolean; aside: number; shapes: Shape[]; attack: BossAttack }

export type Motion = {
  keys: (moment: Moment) => { ready: Keys; strike: Keys }
  swing?: number
  hop?: number
  recover?: number
  faces?: 'note' | 'start' | 'nothing'
  impact?: Partial<Impact>
}

export type Turning = { stagger: (beat: number) => Keys; snap: Keys; recover?: number }

export type Rig = {
  joints: Record<string, { at: Triple; on?: string }>
  motions: Record<string, Motion>
  stride?: (beat: number, isTurned: boolean) => Keys
  sway?: (beat: number, isTurned: boolean) => Keys
  turning: Turning
  turned?: Keys
  sheds?: Record<string, { throw: Triple; spin: Triple; rests?: number }>
  blinks?: boolean
  impact: Impact
}

export type Impact = { colour: string; glow: number; height: number; width: number; lean?: number }

export const root = 'root'
export const trunk = 'trunk'

export const joint = (name: string, parts: BufferGeometry[]) => {
  for (const part of parts) part.userData.joint = name
  return parts
}

export const jointOf = (part: BufferGeometry): string => part.userData.joint ?? trunk

export const together = (...all: Keys[]): Keys => {
  const merged: Keys = {}
  for (const keys of all) for (const [name, key] of Object.entries(keys)) merged[name] = { ...merged[name], ...key }
  return merged
}

export const eachSide = (name: string, key: (side: 1 | -1) => Key): Keys => ({ [`${name}Left`]: key(-1), [`${name}Right`]: key(1) })
export const sided = (name: string, side: number) => `${name}${side < 0 ? 'Left' : 'Right'}`

export const wave = (beat: number, beats = 1, late = 0) => Math.sin(((beat - late) / beats) * Math.PI * 2)
export const gone: Key = { stretch: [0, 0, 0] }
