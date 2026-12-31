import type { TrackSet } from '../trackSet'

export const ebm: TrackSet = {
  id: 'ebm',
  genre: 'EBM',
  key: 'A',
  tempo: { start: 134, end: 138, boss: 140 },
  enemyLevel: 0.68,
  travel: [
    { name: 'oldSchoolEbm', subgenre: 'Old school EBM', mode: 'natural', swing: 0, mix: { volume: 0.68 }, groove: { kick: [0, 4, 8, 12, 14, 10, 13, 15], snare: [4, 12, 14, 13, 15, 8, 10], hats: [6, 10, 2, 14, 15, 13, 12, 0, 1, 3], bass: [0, 3, 7, 8, 11, 15, 1, 2, 4, 5], hook: [12, 4, 14, 8, 0, 6, 3, 11, 13, 10] } },
    { name: 'anhaltEbm', subgenre: 'Anhalt EBM', mode: 'natural', swing: 0.02, mix: { volume: 0.64 }, groove: { kick: [0, 4, 8, 12, 7, 11, 14, 3, 6, 10], snare: [4, 12, 15, 14, 11, 3, 7, 8, 13, 9], hats: [6, 2, 10, 14, 13, 15, 0, 1, 3, 4], bass: [0, 1, 4, 8, 9, 12, 14, 5, 6, 10], hook: [8, 0, 3, 14, 6, 11, 10, 12, 1, 4] } },
    { name: 'darkElectro', subgenre: 'Dark electro', mode: 'phrygian', swing: 0, mix: { volume: 0.66, pads: 0.65 }, groove: { kick: [0, 8, 4, 12, 6, 10, 3, 15], snare: [12, 4, 9, 13, 14, 7, 15, 11, 10], hats: [6, 14, 11, 2, 10, 0, 3, 8, 13, 7], bass: [0, 2, 4, 5, 8, 10, 12, 13, 1, 3], hook: [0, 8, 3, 11, 6, 12, 13, 14, 2, 5] } },
  ],
  boss: { name: 'industrialEbm', subgenre: 'Industrial EBM', mode: 'phrygian', swing: 0, mix: { volume: 0.6 }, groove: { kick: [0, 4, 8, 12, 7, 14, 15, 1, 2, 3], snare: [4, 12, 14, 9, 13, 15, 5, 6, 7, 8], hats: [2, 6, 10, 14, 11, 13, 15, 0, 1, 3], bass: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12], hook: [8, 0, 2, 4, 6, 10, 12, 3, 14, 9] } },
}
