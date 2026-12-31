import type { TrackSet } from '../trackSet'

export const trap: TrackSet = {
  id: 'trap',
  genre: 'Trap',
  key: 'D',
  tempo: { start: 136, end: 142, boss: 144 },
  enemyLevel: 0.7,
  travel: [
    { name: 'southern', subgenre: 'Southern trap', mode: 'harmonic', swing: 0.04, mix: { volume: 0.68 }, groove: { kick: [0, 7, 10, 15], snare: [8, 14], hats: [0, 4, 8, 12, 14, 2, 6, 10, 15, 13], bass: [0, 7, 10], hook: [0, 6, 10, 14, 2, 4, 8] } },
    { name: 'cloud', subgenre: 'Cloud trap', mode: 'harmonic', swing: 0.06, mix: { volume: 0.75 }, groove: { kick: [0, 7, 10], snare: [8, 14, 15], hats: [0, 4, 8, 12, 14, 2, 6, 10], bass: [0, 11], hook: [0, 8, 12, 6, 4, 14, 2, 10] } },
    { name: 'driftPhonk', subgenre: 'Drift phonk', mode: 'harmonic', swing: 0.02, mix: { volume: 0.6 }, groove: { kick: [0, 7, 10, 14, 3, 13], snare: [8, 14], hats: [0, 4, 12, 6, 10, 8, 14, 2, 13, 11], bass: [3, 6, 10, 0, 13], hook: [0, 12, 8, 2, 4, 6, 14] } },
  ],
  boss: { name: 'festival', subgenre: 'Festival trap', mode: 'harmonic', swing: 0, mix: { volume: 0.6 }, groove: { kick: [0, 7, 10, 12, 3, 14], snare: [8, 12, 14, 15, 13], hats: [2, 14, 0, 4, 8, 12, 6, 10, 13, 15], bass: [0, 12, 14, 6], hook: [0, 6, 10, 12, 14] } },
}
