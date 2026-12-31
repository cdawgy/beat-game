import type { TrackSet } from '../trackSet'

export const hardstyle: TrackSet = {
  id: 'hardstyle',
  genre: 'Hardstyle',
  key: 'F',
  tempo: { start: 150, end: 154, boss: 156 },
  enemyLevel: 0.65,
  travel: [
    { name: 'euphoricHardstyle', subgenre: 'Euphoric hardstyle', mode: 'natural', swing: 0, mix: { volume: 0.62, pads: 0.65 }, groove: { kick: [0, 4, 8, 12, 14, 13, 9, 10, 15], snare: [4, 12, 14, 15, 13, 8, 10], hats: [2, 6, 10, 14, 15, 13, 0, 1, 3, 4], bass: [2, 6, 10, 14, 15, 5, 7, 13, 1, 3], hook: [0, 8, 4, 12, 6, 2, 7, 14, 13, 15] } },
    { name: 'rawstyle', subgenre: 'Rawstyle', mode: 'phrygian', swing: 0, mix: { volume: 0.58 }, groove: { kick: [0, 8, 4, 12, 14, 13, 11, 15, 3, 6], snare: [4, 12, 14, 8, 9, 10, 11, 13, 15], hats: [2, 6, 10, 14, 15, 3, 7, 11, 8, 12], bass: [2, 6, 10, 14, 0, 1, 3, 5, 7, 9], hook: [6, 0, 8, 3, 4, 14, 12, 1, 11, 2] } },
    { name: 'classicHardstyle', subgenre: 'Classic hardstyle', mode: 'natural', swing: 0.04, mix: { volume: 0.64 }, groove: { kick: [0, 4, 8, 12, 15, 10], snare: [12, 4, 15, 14, 2, 6, 9, 13, 8, 10], hats: [2, 6, 10, 14, 3, 15, 7, 11, 0, 4], bass: [6, 14, 2, 10, 1, 3, 5, 7, 9, 11], hook: [0, 2, 6, 8, 4, 3, 5, 9, 11, 12] } },
  ],
  boss: { name: 'rawphoric', subgenre: 'Rawphoric', mode: 'phrygian', swing: 0, mix: { volume: 0.55, pads: 0.65 }, groove: { kick: [0, 8, 4, 12, 14, 13, 7, 11, 9, 15], snare: [4, 12, 15, 14, 9, 8, 10, 11, 13], hats: [2, 10, 14, 6, 7, 13, 15, 5, 0, 1], bass: [2, 6, 10, 14, 0, 8], hook: [8, 0, 6, 3, 10, 12, 14, 1, 13, 15] } },
}
