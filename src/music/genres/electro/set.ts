import type { TrackSet } from '../trackSet'

export const electro: TrackSet = {
  id: 'electro',
  genre: 'Electro',
  key: 'C',
  tempo: { start: 124, end: 130, boss: 132 },
  enemyLevel: 0.7,
  travel: [
    { name: 'electroFunk', subgenre: 'Electro-funk', mode: 'phrygian', swing: 0.08, mix: { volume: 0.75 }, groove: { kick: [0, 3, 10, 14], snare: [4, 12, 15], hats: [12, 2, 14, 10, 4, 6, 0, 3, 8, 11], bass: [14, 7, 13, 5, 6, 15], hook: [8, 0, 3, 6, 1, 4, 5, 7, 10, 12] } },
    { name: 'freestyle', subgenre: 'Freestyle', mode: 'phrygian', swing: 0.03, mix: { volume: 0.72 }, groove: { kick: [0, 3, 10, 6, 11], snare: [12, 4, 15, 9, 14], hats: [7, 0, 6, 10, 12, 15, 4, 14, 2, 8], bass: [2, 5, 8, 11, 14], hook: [0, 10, 6, 2, 12, 14, 4, 8] } },
    { name: 'miamiBass', subgenre: 'Miami bass', mode: 'phrygian', swing: 0, mix: { volume: 0.65 }, groove: { kick: [0, 3, 10, 6, 13], snare: [12, 4, 10, 14], hats: [14, 6, 12, 13, 15, 4, 10, 0, 1, 2], bass: [8, 14, 11], hook: [0, 2, 12, 10, 8, 4, 6, 14] } },
  ],
  boss: { name: 'detroit', subgenre: 'Detroit electro', mode: 'phrygian', swing: 0, mix: { volume: 0.62 }, groove: { kick: [0, 3, 10, 5, 14], snare: [12, 4, 15, 13, 14, 8], hats: [6, 2, 10, 14, 13, 0, 12, 3, 4, 7], bass: [5, 6, 7, 13, 14, 15], hook: [8, 0, 12, 4, 2, 1, 3, 5, 6, 7] } },
}
