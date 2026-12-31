import type { TrackSet } from '../trackSet'

export const baileFunk: TrackSet = {
  id: 'baileFunk',
  genre: 'Baile funk',
  key: 'E',
  tempo: { start: 140, end: 146, boss: 150 },
  enemyLevel: 0.7,
  travel: [
    { name: 'funkMelody', subgenre: 'Funk melody', mode: 'phrygian', swing: 0.04, mix: { volume: 0.85 }, groove: { kick: [0, 3, 6, 10, 12, 14], snare: [12, 4, 15, 9, 14], hats: [2, 6, 10, 14, 0, 4, 8, 12], bass: [0, 8], hook: [0, 8, 12, 6, 4, 10, 2] } },
    { name: 'tamborzao', subgenre: 'Tamborzão', mode: 'phrygian', swing: 0.03, mix: { volume: 0.7 }, groove: { kick: [0, 3, 6, 10, 12, 15], snare: [12, 4], hats: [1, 5, 9, 13, 0, 3, 6, 10, 12, 2], bass: [0, 3, 6, 10, 12, 14, 2, 5, 9], hook: [10, 8, 12, 6, 0, 3, 14, 1] } },
    { name: 'mandelao', subgenre: 'Mandelão', mode: 'phrygian', swing: 0, mix: { volume: 0.7 }, groove: { kick: [0, 3, 6, 10, 12, 14, 1, 2], snare: [12, 4, 14], hats: [14, 6, 10, 2, 7, 15, 0, 3, 12], bass: [0, 10, 6, 12, 3, 14, 4, 2, 7, 8], hook: [6, 12, 0, 8, 2, 4, 10, 13, 7, 9] } },
  ],
  boss: { name: 'funk150', subgenre: 'Funk 150', mode: 'phrygian', swing: 0.02, mix: { volume: 0.65 }, groove: { kick: [0, 3, 6, 10, 12, 15, 13, 7], snare: [12, 4, 15, 9, 14, 10, 11, 1, 6, 2], hats: [0, 3, 6, 10, 12, 2, 4, 7, 8, 11], bass: [2, 6, 10, 14, 0, 4, 8, 12, 3, 7], hook: [12, 0, 8, 6, 2, 4, 10, 14] } },
}
