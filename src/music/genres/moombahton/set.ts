import type { TrackSet } from '../trackSet'

export const moombahton: TrackSet = {
  id: 'moombahton',
  genre: 'Moombahton',
  key: 'E',
  tempo: { start: 108, end: 112, boss: 114 },
  enemyLevel: 0.7,
  travel: [
    { name: 'moombahSoul', subgenre: 'Moombah soul', mode: 'phrygian', swing: 0.14, mix: { volume: 0.88, pads: 0.65 }, groove: { kick: [0, 4, 8, 12, 14, 3, 6], snare: [6, 14, 3, 11, 12, 4, 13, 15, 9], hats: [2, 10, 6, 14, 0, 4, 8, 11, 12, 9], bass: [6, 14, 0, 3, 8, 10, 11], hook: [0, 6, 12, 4, 14, 8, 3, 11] } },
    { name: 'dutchMoombahton', subgenre: 'Dutch moombahton', mode: 'phrygian', swing: 0.06, mix: { volume: 0.7 }, groove: { kick: [0, 4, 8, 12, 14, 15], snare: [3, 6, 14, 11, 12, 15, 4, 13, 10, 5], hats: [14, 2, 10, 6, 15, 11, 0, 1, 3, 4], bass: [3, 6, 11, 14, 0, 8, 1, 7, 9, 15], hook: [3, 6, 0, 10, 12, 1, 8, 11, 14] } },
    { name: 'moombahcore', subgenre: 'Moombahcore', mode: 'phrygian', swing: 0.02, mix: { volume: 0.62 }, groove: { kick: [0, 4, 8, 12, 3, 11, 14, 2, 6], snare: [3, 6, 11, 14, 15, 13, 12, 4, 8, 10], hats: [15, 0, 2, 10, 6, 14, 4, 8, 12, 5], bass: [0, 6, 8, 14, 3, 11, 2, 10, 12, 1], hook: [0, 8, 14, 1, 4, 11, 12, 2, 6, 9] } },
  ],
  boss: { name: 'tribalMoombahton', subgenre: 'Tribal moombahton', mode: 'phrygian', swing: 0.08, mix: { volume: 0.72, hook: 1 }, groove: { kick: [0, 4, 8, 12, 7, 14, 15, 3, 6], snare: [3, 6, 11, 14, 15, 4, 9, 12, 13], hats: [2, 10, 6, 14, 15, 0, 3, 4, 5, 7], bass: [0, 3, 6, 11, 14, 8, 9], hook: [0, 3, 6, 8, 14, 12, 11, 10] } },
}
