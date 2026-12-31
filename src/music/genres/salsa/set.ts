import type { TrackSet } from '../trackSet'

export const salsa: TrackSet = {
  id: 'salsa',
  genre: 'Salsa',
  key: 'A',
  tempo: { start: 164, end: 170, boss: 174 },
  enemyLevel: 0.7,
  travel: [
    { name: 'sonMontuno', subgenre: 'Son montuno', mode: 'harmonic', swing: 0.05, mix: { volume: 0.9 }, groove: { kick: [6, 14, 12, 0, 3], snare: [12, 4, 14, 15, 10, 8, 9, 11, 13], hats: [0, 4, 8, 12, 7, 15, 1, 3, 5, 9], bass: [6, 12, 0, 3, 14], hook: [8, 0, 4, 10, 12, 6, 2, 14] } },
    { name: 'mambo', subgenre: 'Mambo', mode: 'harmonic', swing: 0.03, mix: { volume: 0.8 }, groove: { kick: [6, 14, 11, 0, 3, 10], snare: [12, 13, 14, 15, 4, 9, 11, 0, 3, 6], hats: [6, 10, 2, 14, 0, 12, 4, 8, 1, 3], bass: [6, 12, 0, 3, 9, 14], hook: [4, 0, 10, 2, 8, 6, 12] } },
    { name: 'salsaDura', subgenre: 'Salsa dura', mode: 'harmonic', swing: 0.02, mix: { volume: 0.75 }, groove: { kick: [3, 6, 14, 10, 0], snare: [12, 10, 15, 4, 0, 3, 13, 2, 5, 7], hats: [0, 4, 8, 12, 2, 3, 6, 7, 10, 11], bass: [6, 12, 3, 0, 9, 11, 14, 1], hook: [6, 12, 10, 0, 4, 2, 14, 3, 1, 7] } },
  ],
  boss: { name: 'timba', subgenre: 'Timba', mode: 'harmonic', swing: 0.02, mix: { volume: 0.65 }, groove: { kick: [0, 11, 14, 6, 3, 15, 8], snare: [12, 4, 15, 14, 9, 11, 7, 1, 3, 6], hats: [10, 6, 14, 0, 4, 12, 3, 8, 15, 2], bass: [6, 0, 12, 3, 8, 10, 14, 11, 2, 4], hook: [12, 6, 10, 8, 0, 2, 3, 4, 14] } },
}
