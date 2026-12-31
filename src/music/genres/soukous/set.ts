import type { TrackSet } from '../trackSet'

export const soukous: TrackSet = {
  id: 'soukous',
  genre: 'Soukous',
  key: 'G',
  tempo: { start: 134, end: 138, boss: 142 },
  enemyLevel: 0.68,
  travel: [
    { name: 'congoleseRumba', subgenre: 'Congolese rumba', mode: 'dorian', swing: 0.08, mix: { volume: 0.9 }, groove: { kick: [0, 8, 4, 12, 11, 14, 15], snare: [10, 3, 6, 14, 13, 15, 12, 9, 2, 5], hats: [2, 6, 10, 14, 3, 7, 11, 15, 0, 4], bass: [0, 3, 14, 6, 8, 10, 12, 2, 4, 11], hook: [8, 14, 0, 12, 6, 3, 4, 10, 1, 5] } },
    { name: 'sebene', subgenre: 'Sebene', mode: 'dorian', swing: 0.04, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 13], snare: [14, 10, 6, 2, 12, 13, 9, 15, 5, 1], hats: [3, 7, 11, 15, 0, 4, 8, 12, 2, 10], bass: [0, 3, 11, 6, 8, 9, 12, 14, 15, 1], hook: [12, 10, 4, 6, 14, 0, 1, 9, 8, 2] } },
    { name: 'kwassaKwassa', subgenre: 'Kwassa kwassa', mode: 'dorian', swing: 0.1, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 15, 7], snare: [12, 4, 7, 15, 3, 11, 2, 14, 10, 9], hats: [2, 10, 6, 14, 13, 4, 12, 7, 0, 8], bass: [0, 3, 5, 6, 8, 11, 13, 14, 2, 10], hook: [10, 14, 8, 12, 4, 0, 3, 11, 13, 6] } },
  ],
  boss: { name: 'ndombolo', subgenre: 'Ndombolo', mode: 'dorian', swing: 0.02, mix: { volume: 0.65 }, groove: { kick: [0, 4, 8, 12, 7, 14, 15, 6], snare: [12, 14, 15, 10, 4, 5, 13, 1, 9, 7], hats: [3, 7, 11, 15, 2, 6, 10, 14, 0, 4], bass: [0, 2, 5, 7, 8, 10, 13, 14, 1, 3], hook: [0, 10, 8, 2, 12, 6, 3, 5, 7, 13] } },
}
