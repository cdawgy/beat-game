import type { Groove } from '../../world/grooves'
import type { Mix } from '../mix'
import type { GenreId } from './genreList'

export type Mode = 'natural' | 'dorian' | 'phrygian' | 'harmonic' | 'major' | 'phrygianDominant'
export type Key = 'C' | 'D' | 'E' | 'F' | 'F sharp' | 'G' | 'A'
export type TrackPlan = { name: string; subgenre: string; key?: Key; mode: Mode; swing: number; mix: Partial<Mix>; groove: Groove }

export type TrackSet = {
  id: GenreId
  genre: string
  key: Key
  tempo: { start: number; end: number; boss: number }
  enemyLevel: number
  travel: [TrackPlan, TrackPlan, TrackPlan]
  boss: TrackPlan
}
