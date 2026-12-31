import type { Call } from '../../enemies/enemyType'
import type { Sound } from '../soundStage'

type NoteAt = (degree: number, octave: number) => number
type EnemyVoice = (step: number, noteAt: NoteAt) => Sound[]
export type EnemySound = Call['sound'] | 'boss'
export type EnemyVoiceName = `${EnemySound}Call` | `${EnemySound}Answer`
type DrifterVoiceName = 'drifterCall' | 'drifterAnswer'
export type EnemyVoices = Record<Exclude<EnemyVoiceName, DrifterVoiceName>, EnemyVoice> & Partial<Record<DrifterVoiceName, EnemyVoice>>

export const pickByEighth = (degrees: number[], step: number) => degrees[(step >> 1) % degrees.length]
