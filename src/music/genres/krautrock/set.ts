import type { TrackSet } from '../trackSet'

export const krautrock: TrackSet = {
  id: 'krautrock',
  genre: 'Krautrock',
  key: 'D',
  tempo: { start: 120, end: 124, boss: 126 },
  enemyLevel: 0.68,
  travel: [
    { name: 'motorik', subgenre: 'Motorik', mode: 'dorian', swing: 0, mix: { volume: 0.86 }, groove: { kick: [0, 8, 2, 6, 10, 14, 15, 12], snare: [4, 12, 7, 9, 8, 10, 14, 15], hats: [8, 0, 4, 12, 14, 2, 6, 10, 3, 7], bass: [0, 2, 4, 6, 8, 10, 12, 14], hook: [0, 6, 8, 12, 2, 4, 10, 14] } },
    { name: 'kosmische', subgenre: 'Kosmische sequencer', mode: 'natural', swing: 0, mix: { volume: 0.82 }, groove: { kick: [0, 8, 10, 14, 6, 12], snare: [4, 12, 15, 14, 13], hats: [0, 4, 8, 12, 2, 6, 10, 14, 1, 3], bass: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], hook: [0, 8, 12, 2, 14, 4, 10, 6] } },
    { name: 'cologneGroove', subgenre: 'Cologne groove', mode: 'dorian', swing: 0.08, mix: { volume: 0.84 }, groove: { kick: [0, 10, 3, 6, 8, 13, 4, 12], snare: [4, 12, 15, 7, 9, 14, 11, 1, 6, 8], hats: [14, 2, 6, 10, 4, 12, 0, 3, 8, 11], bass: [0, 3, 11, 12, 14, 2, 4, 5, 6, 8], hook: [0, 6, 4, 10, 12, 14, 8] } },
  ],
  boss: { name: 'runawayEngine', subgenre: 'Space rock drive', mode: 'phrygian', swing: 0, mix: { volume: 0.66 }, groove: { kick: [0, 8, 6, 2, 10, 14, 12, 7, 13, 3], snare: [4, 12, 15, 14, 7, 11, 13, 8, 9, 10], hats: [0, 4, 8, 12, 2, 6, 10, 14, 15, 1], bass: [0, 2, 4, 6, 8, 10, 12, 14, 1, 3], hook: [0, 12, 14, 8, 6, 10, 2, 4] } },
}
