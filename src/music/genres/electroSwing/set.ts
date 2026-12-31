import type { TrackSet } from '../trackSet'

export const electroSwing: TrackSet = {
  id: 'electroSwing',
  genre: 'Electro swing',
  key: 'D',
  tempo: { start: 124, end: 130, boss: 132 },
  enemyLevel: 0.7,
  travel: [
    { name: 'swingHop', subgenre: 'Swing hop', mode: 'harmonic', swing: 0.3, mix: { volume: 0.85 }, groove: { kick: [0, 8, 4, 12, 14], snare: [12, 4, 14, 15, 9, 7, 8, 13, 11], hats: [2, 6, 10, 14, 0, 4, 8, 12], bass: [0, 6, 10, 12, 2, 4, 8, 14], hook: [0, 8, 12, 4] } },
    { name: 'manoucheSwing', subgenre: 'Manouche electro swing', mode: 'harmonic', swing: 0.3, mix: { volume: 0.85 }, groove: { kick: [0, 8, 4, 12, 11], snare: [12, 4, 10, 15, 14, 2, 11, 8, 0, 3], hats: [2, 6, 10, 14, 15, 4, 12, 0, 3, 7], bass: [0, 4, 12, 6, 10, 8, 2, 14], hook: [4, 0, 8, 12] } },
    { name: 'cabaret', subgenre: 'Cabaret electro swing', mode: 'harmonic', swing: 0.3, mix: { volume: 0.85 }, groove: { kick: [0, 4, 8, 12, 14, 6], snare: [12, 4, 14, 10, 2, 6, 13, 15, 8], hats: [6, 14, 2, 10, 15, 0, 4, 8, 12], bass: [0, 12, 4, 6, 8, 10, 2, 14], hook: [8, 0, 12, 4] } },
  ],
  boss: { name: 'dirtySwing', subgenre: 'Dirty electro swing', mode: 'harmonic', swing: 0.3, mix: { volume: 0.7 }, groove: { kick: [0, 8, 4, 12, 10], snare: [12, 4, 14, 10, 15, 2, 9, 11, 6, 7], hats: [2, 6, 10, 14, 15, 0, 4, 8, 12], bass: [0, 6, 10, 14, 2, 4, 12, 8], hook: [8, 0, 12, 4] } },
}
