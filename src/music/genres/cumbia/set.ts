import type { TrackSet } from '../trackSet'

export const cumbia: TrackSet = {
  id: 'cumbia',
  genre: 'Cumbia',
  key: 'D',
  tempo: { start: 104, end: 110, boss: 112 },
  enemyLevel: 0.7,
  travel: [
    { name: 'coastCumbia', subgenre: 'Coast cumbia', mode: 'natural', swing: 0.08, mix: { volume: 0.9 }, groove: { kick: [0, 8, 14, 7], snare: [12, 4, 7], hats: [6, 14, 0, 8, 4, 12, 2, 10, 1, 3], bass: [0, 8, 12, 6, 14, 4, 3, 11, 15], hook: [8, 0, 2, 6, 10, 14, 12, 4] } },
    { name: 'chicha', subgenre: 'Chicha', mode: 'natural', swing: 0.05, mix: { volume: 0.8 }, groove: { kick: [0, 8, 6, 14, 10], snare: [12, 4, 14, 15, 7, 10, 9, 13], hats: [4, 12, 0, 6, 8, 14, 15], bass: [0, 6, 8, 14, 4, 12, 2, 3, 10, 11], hook: [6, 4, 8, 0, 12, 10, 2, 14] } },
    { name: 'sonidera', subgenre: 'Cumbia sonidera', mode: 'natural', swing: 0.06, mix: { volume: 0.8 }, groove: { kick: [0, 8, 14, 15], snare: [12, 4, 14, 15, 7, 13], hats: [6, 14, 0, 4, 8, 12, 15, 2, 10], bass: [0, 8, 14, 2, 4, 10, 12, 6, 3, 11], hook: [8, 4, 12, 0, 2, 14, 10, 6] } },
  ],
  boss: { name: 'cumbiaVillera', subgenre: 'Cumbia villera', mode: 'natural', swing: 0.02, mix: { volume: 0.65 }, groove: { kick: [0, 8, 14, 3, 12, 6], snare: [12, 4, 14, 15, 7, 13, 6, 8, 9, 10], hats: [0, 8, 4, 12, 14, 6], bass: [0, 3, 6, 8, 11, 14, 4, 12, 15, 1], hook: [8, 4, 0, 12, 10, 2, 6, 14] } },
}
