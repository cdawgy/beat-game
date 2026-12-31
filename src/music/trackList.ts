import { everyRealm } from '../world/realms'
import type { GenreId } from './genres/genreList'
import type { Key, Mode, TrackPlan, TrackSet } from './genres/trackSet'

export type Track = Omit<TrackPlan, 'name'> & { id: string; setId: GenreId; tonic: number; isBoss: boolean }

export const scaleSteps: Record<Mode, number[]> = {
  natural: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  harmonic: [0, 2, 3, 5, 7, 8, 11],
  major: [0, 2, 4, 5, 7, 9, 11],
  phrygianDominant: [0, 1, 4, 5, 7, 8, 10],
}

const lowestTonic = 12
const semitonesAboveC: Record<Key, number> = { C: 0, D: 2, E: 4, F: 5, 'F sharp': 6, G: 7, A: 9 }

const tracksOf = ({ id, key, enemyLevel, travel, boss }: TrackSet): Track[] =>
  [...travel, boss].map(({ name, ...plan }) => ({ ...plan, mix: { enemies: enemyLevel, ...plan.mix }, id: `${id}/${name}`, setId: id, tonic: lowestTonic + semitonesAboveC[plan.key ?? key], isBoss: name === boss.name }))

export const zonesPerRealm = 3
export const tracks: Record<string, Track[]> = Object.fromEntries(everyRealm.map(({ set }) => [set.id, tracksOf(set)]))

const tonicOfCombatSounds = 9
export const firstTrack = tracks[everyRealm[0].set.id][0]

export const transpositionFor = ({ tonic }: Track) => ((tonic - tonicOfCombatSounds + 5) % 12) - 5
export const combatNoteIn =
  ({ mode }: Track) =>
  (degree: number, octave: number) =>
    lowestTonic + tonicOfCombatSounds + 12 * (octave + Math.floor(degree / 7)) + scaleSteps[mode][((degree % 7) + 7) % 7]
