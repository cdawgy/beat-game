import type { TrackSet } from '../trackSet'

export const amapiano: TrackSet = {
  id: 'amapiano',
  genre: 'Amapiano',
  key: 'A',
  tempo: { start: 110, end: 114, boss: 116 },
  enemyLevel: 0.7,
  travel: [
    { name: 'privateSchool', subgenre: 'Private school', mode: 'natural', swing: 0.12, mix: { volume: 0.9 }, groove: { kick: [0, 8, 14, 13], snare: [12, 4, 15, 9, 14], hats: [2, 6, 10, 14, 15, 0, 1, 3, 4, 5], bass: [3, 6, 10, 11, 14, 8, 15], hook: [6, 0, 4, 10, 12, 8, 14] } },
    { name: 'afropiano', subgenre: 'Afropiano', mode: 'natural', swing: 0.1, mix: { volume: 0.85 }, groove: { kick: [0, 4, 8, 12, 11, 14], snare: [12, 4, 15, 11, 14, 1, 13], hats: [10, 2, 6, 14, 15, 0, 4, 8, 12, 1], bass: [3, 6, 10, 11, 14, 0, 7, 13, 8, 15], hook: [6, 0, 2, 8, 12, 4, 14, 10] } },
    { name: 'sgija', subgenre: 'Sgija', mode: 'natural', swing: 0.08, mix: { volume: 0.8 }, groove: { kick: [0, 10, 12, 14, 3, 6], snare: [12, 4, 14, 9, 15, 13, 5, 7, 10, 11], hats: [2, 10, 15, 5, 13, 14, 0, 1, 3, 4], bass: [3, 6, 10, 11, 14, 5, 0, 8, 13], hook: [0, 6, 10, 14, 2, 4, 8, 12] } },
  ],
  boss: { name: 'quantumSound', subgenre: 'Quantum sound', mode: 'natural', swing: 0.04, mix: { volume: 0.7 }, groove: { kick: [0, 4, 8, 12, 7, 11, 14, 15], snare: [12, 4, 14, 15, 11, 7, 9, 13, 8, 10], hats: [13, 14, 2, 6, 10, 1, 3, 5, 7, 9], bass: [3, 6, 10, 11, 14, 0, 8, 1, 13, 15], hook: [8, 0, 6, 10, 12, 4, 14] } },
}
