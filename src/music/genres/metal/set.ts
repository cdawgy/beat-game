import type { TrackSet } from '../trackSet'

export const metal: TrackSet = {
  id: 'metal',
  genre: 'Metal',
  key: 'A',
  tempo: { start: 156, end: 164, boss: 168 },
  enemyLevel: 0.72,
  travel: [
    { name: 'thrashForge', subgenre: 'Thrash metal', mode: 'phrygian', swing: 0, mix: { volume: 0.62 }, groove: { kick: [0, 4, 8, 12, 2, 6, 10, 14, 11, 15], snare: [14, 10, 2, 6, 15, 12, 4, 8, 11, 13], hats: [12, 0, 4, 8, 2, 6, 10, 14], bass: [0, 2, 3, 5, 6, 8, 10, 11, 13, 14], hook: [0, 7, 8, 2, 5, 10, 12, 14, 6, 4] } },
    { name: 'gallopingGears', subgenre: 'Power metal', mode: 'natural', swing: 0, mix: { volume: 0.64 }, groove: { kick: [0, 4, 12, 8, 2, 3, 6, 7, 10, 11], snare: [12, 4, 14, 15, 7, 13, 8, 10, 11, 9], hats: [0, 8, 4, 12, 2, 6, 10, 14], bass: [0, 2, 4, 6, 8, 10, 12, 14, 3, 7], hook: [0, 4, 8, 3, 12, 6, 1, 10, 2, 5] } },
    { name: 'slowAnvil', subgenre: 'Groove metal', mode: 'phrygian', swing: 0, mix: { volume: 0.6 }, groove: { kick: [0, 3, 6, 10, 12, 13, 15, 2, 11, 7], snare: [8, 14, 12, 15, 10, 13], hats: [0, 4, 8, 12, 2, 6, 10, 14, 15], bass: [0, 3, 6, 12, 14, 1, 4, 7, 8, 11], hook: [6, 0, 8, 10, 2, 12] } },
  ],
  boss: { name: 'gearHeart', subgenre: 'Melodic death metal', mode: 'harmonic', swing: 0, mix: { volume: 0.55 }, groove: { kick: [0, 4, 8, 12, 14, 6, 2, 3, 9, 10], snare: [12, 4, 14, 15, 9, 7, 13, 8, 10, 11], hats: [0, 8, 12, 4, 2, 6, 10, 14], bass: [0, 1, 3, 4, 6, 7, 9, 10, 12, 13], hook: [0, 6, 8, 1, 2, 3, 5, 9, 10, 14] } },
}
