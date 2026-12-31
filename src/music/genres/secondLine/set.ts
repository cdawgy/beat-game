import type { TrackSet } from '../trackSet'

export const secondLine: TrackSet = {
  id: 'secondLine',
  genre: 'Second line',
  key: 'F',
  tempo: { start: 112, end: 118, boss: 122 },
  enemyLevel: 0.7,
  travel: [
    { name: 'streetParade', subgenre: 'Street parade', mode: 'dorian', swing: 0.2, mix: { volume: 0.85 }, groove: { kick: [0, 6, 14, 8, 12], snare: [14, 10, 12, 15, 2, 3, 6, 4, 7, 13], hats: [15, 0, 10, 6, 12, 3, 7, 11, 14, 2], bass: [0, 6, 8, 14, 3, 11, 13, 12, 2, 5], hook: [6, 0, 12, 10, 8, 2, 4, 14] } },
    { name: 'jazzFuneral', subgenre: 'Jazz funeral', mode: 'dorian', swing: 0.24, mix: { volume: 0.85 }, groove: { kick: [0, 6, 14, 8, 10, 4], snare: [14, 6, 12, 2, 15, 10, 13, 3, 4, 7], hats: [14, 15, 3, 7, 11, 0, 4, 8, 12, 1], bass: [0, 6, 10, 14, 1, 2, 3, 4, 7, 8], hook: [6, 8, 0, 2, 10, 14, 4, 12] } },
    { name: 'brassFunk', subgenre: 'Brass-band funk', mode: 'dorian', swing: 0.14, mix: { volume: 0.8 }, groove: { kick: [0, 14, 6, 10, 2, 11, 9], snare: [12, 4, 14, 15, 10, 9, 7, 13, 6, 2], hats: [2, 6, 10, 14, 7, 15, 0, 3, 4, 8], bass: [0, 3, 11, 13, 14, 1, 5, 6, 7, 8], hook: [6, 12, 0, 4, 8, 10, 2, 14] } },
  ],
  boss: { name: 'bounce', subgenre: 'Brass-band bounce', mode: 'dorian', swing: 0.12, mix: { volume: 0.7 }, groove: { kick: [8, 0, 6, 14, 10, 3, 12], snare: [12, 4, 15, 14, 7, 10, 2, 6, 13, 3], hats: [6, 2, 10, 14, 0, 12, 4, 8, 15, 1], bass: [0, 8, 14, 13, 3, 5, 6, 11, 15, 1], hook: [8, 0, 4, 10, 12, 2, 6, 14] } },
}
