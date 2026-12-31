import type { TrackSet } from '../trackSet'

export const gqom: TrackSet = {
  id: 'gqom',
  genre: 'Gqom',
  key: 'F',
  tempo: { start: 124, end: 128, boss: 130 },
  enemyLevel: 0.7,
  travel: [
    { name: 'coreTribe', subgenre: 'Core tribe', mode: 'phrygian', swing: 0, mix: { volume: 0.8 }, groove: { kick: [0, 3, 6, 8, 11, 14, 13, 15], snare: [4, 14, 7, 12, 15], hats: [10, 0, 3, 6, 8, 11, 14, 2, 13], bass: [0, 6, 14, 11, 3, 8, 2, 5, 10, 13], hook: [8, 6, 0, 3, 11, 14] } },
    { name: 'uThayela', subgenre: 'uThayela', mode: 'phrygian', swing: 0, mix: { volume: 0.75 }, groove: { kick: [0, 3, 8, 11, 14, 6, 7, 12], snare: [12, 4, 15, 7, 14, 9, 10], hats: [11, 14, 1, 4, 7, 9, 12, 15, 3], bass: [0, 3, 8, 11, 14, 6, 1, 5, 9, 13], hook: [0, 6, 3, 8, 10, 4, 12, 14, 13, 11] } },
    { name: 'sgubhu', subgenre: 'Sgubhu', mode: 'phrygian', swing: 0.04, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 15], snare: [12, 4, 15, 14], hats: [6, 0, 3, 4, 7, 11, 12, 15, 2, 10], bass: [3, 10, 6, 11, 14, 0, 2, 13, 7, 8], hook: [8, 0, 3, 6, 12, 1, 11, 9, 14, 10] } },
  ],
  boss: { name: 'taxiKick', subgenre: 'Taxi kick', mode: 'phrygian', swing: 0, mix: { volume: 0.65 }, groove: { kick: [0, 3, 6, 8, 11, 14, 13, 9, 15, 1], snare: [12, 4, 14, 7, 15, 10], hats: [10, 13, 0, 3, 6, 8, 11, 14, 2, 5], bass: [0, 3, 6, 8, 11, 14, 1, 4, 9, 12], hook: [8, 0, 3, 11, 6, 2, 14, 12, 10] } },
}
