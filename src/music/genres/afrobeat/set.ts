import type { TrackSet } from '../trackSet'

export const afrobeat: TrackSet = {
  id: 'afrobeat',
  genre: 'Afrobeat',
  key: 'E',
  tempo: { start: 116, end: 122, boss: 124 },
  enemyLevel: 0.7,
  travel: [
    { name: 'highlife', subgenre: 'Highlife', mode: 'dorian', swing: 0.14, mix: { volume: 0.9 }, groove: { kick: [0, 7, 10, 15, 13], snare: [4, 14, 15, 7, 9], hats: [6, 14, 3, 7, 11, 15, 0, 2, 4, 8], bass: [3, 10, 0, 6, 12, 2, 7, 14, 1, 5], hook: [6, 4, 10, 0, 8, 12, 14] } },
    { name: 'afroFunk', subgenre: 'Afro-funk', mode: 'dorian', swing: 0.1, mix: { volume: 0.85 }, groove: { kick: [0, 7, 10, 14, 3, 13, 8], snare: [14, 4, 12, 9, 7, 11, 10, 6, 15, 13], hats: [2, 6, 10, 14, 15, 0, 3, 4, 7, 8], bass: [0, 5, 8, 13, 2, 3, 10, 4, 6, 7], hook: [8, 6, 10, 0, 12, 14, 4, 2] } },
    { name: 'lagosAfrobeat', subgenre: 'Lagos afrobeat', mode: 'dorian', swing: 0.12, mix: { volume: 0.85 }, groove: { kick: [0, 7, 10, 15, 3, 6], snare: [14, 4, 12, 15, 9, 11, 7, 2, 6, 10], hats: [2, 6, 10, 14, 4, 12, 0, 8, 7, 15], bass: [0, 14, 3, 6, 10, 13, 2, 12, 1, 4], hook: [0, 14, 12, 8, 10, 4, 6, 2] } },
  ],
  boss: { name: 'marathon', subgenre: 'Marathon afrobeat', mode: 'dorian', swing: 0.08, mix: { volume: 0.7 }, groove: { kick: [0, 7, 10, 12, 13, 2, 4, 14, 3, 6], snare: [14, 4, 11, 15, 7, 9, 10, 12, 2, 6], hats: [6, 14, 0, 3, 4, 8, 11, 12, 15, 2], bass: [0, 5, 7, 14, 2, 3, 10, 12, 1, 8], hook: [8, 12, 0, 4, 6, 10, 14, 2] } },
}
