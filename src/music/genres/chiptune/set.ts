import type { TrackSet } from '../trackSet'

export const chiptune: TrackSet = {
  id: 'chiptune',
  genre: 'Chiptune',
  key: 'C',
  tempo: { start: 134, end: 140, boss: 144 },
  enemyLevel: 0.65,
  travel: [
    { name: 'eightBit', subgenre: '8-bit', mode: 'natural', swing: 0, mix: { volume: 0.86 }, groove: { kick: [0, 8, 7, 10, 6, 3, 14, 4, 12, 2], snare: [4, 12, 15, 8, 10, 11, 13, 14, 7, 9], hats: [2, 6, 10, 14, 0, 4, 8, 12, 1, 3], bass: [0, 6, 8, 14, 2, 4, 10, 12, 3, 5], hook: [0, 8, 2, 6, 4, 12, 10, 15, 3, 11] } },
    { name: 'demoscene', subgenre: 'Demoscene', mode: 'dorian', swing: 0, mix: { volume: 0.74 }, groove: { kick: [0, 4, 8, 12, 14, 15, 2, 6, 10, 13], snare: [4, 12, 14, 15, 9, 7, 13, 8, 11], hats: [14, 2, 6, 10, 15, 1, 3, 5, 7, 9], bass: [1, 2, 3, 5, 6, 9, 10, 11, 13, 14], hook: [0, 2, 4, 11, 6, 10, 12, 1, 5, 7] } },
    { name: 'bitPop', subgenre: 'Bitpop', mode: 'harmonic', swing: 0.14, mix: { volume: 0.84 }, groove: { kick: [0, 7, 10, 3, 6, 13, 14, 8, 11], snare: [4, 12, 9, 15, 11, 7, 13, 8, 10, 14], hats: [4, 12, 15, 2, 6, 10, 13, 0, 3, 7], bass: [0, 12, 14, 2, 5, 9, 10, 1, 4, 6], hook: [6, 8, 0, 3, 4, 5, 1, 2, 10, 12] } },
  ],
  boss: { name: 'dragonCart', subgenre: 'Boss battle chiptune', mode: 'harmonic', swing: 0, mix: { volume: 0.64 }, groove: { kick: [0, 6, 2, 8, 10, 14, 3, 12, 7, 13], snare: [4, 12, 9, 11, 14, 15, 7, 8, 10, 13], hats: [2, 6, 10, 14, 0, 4, 8, 12, 1, 3], bass: [0, 1, 3, 5, 6, 8, 9, 11, 13, 14], hook: [0, 4, 2, 6, 9, 8, 11, 12, 1, 3] } },
}
