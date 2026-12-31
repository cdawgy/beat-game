import type { PhraseClock } from '../twists/phraseClock'

export type Bell = { position: { x: number; z: number }; radius: number; charge: number; isRung: boolean; isRinging: boolean }

export type TideState = {
  kind: 'tide'
  clock: PhraseClock
  water: number
  coming: number
  wetSince: number | null
  stingDue: number
  floodSteps: Uint8Array
  bells: Bell[]
}
