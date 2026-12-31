import type { TrackSet } from '../trackSet'

export const futureBass: TrackSet = {
  id: 'futureBass',
  genre: 'Future bass',
  key: 'A',
  tempo: { start: 146, end: 152, boss: 154 },
  enemyLevel: 0.7,
  travel: [
    { name: 'wonky', subgenre: 'Wonky', mode: 'dorian', swing: 0.14, mix: { volume: 0.65 }, groove: { kick: [0, 5, 11, 10, 14], snare: [8, 14, 10, 13, 2, 7, 11], hats: [0, 5, 8, 11, 13, 15, 14, 10, 6, 1], bass: [0, 7, 5, 12], hook: [0, 10, 12, 3, 6, 13, 11, 14] } },
    { name: 'chill', subgenre: 'Chill future bass', mode: 'dorian', swing: 0.05, mix: { volume: 0.72 }, groove: { kick: [0, 10, 13], snare: [8, 15], hats: [4, 12, 0, 6, 8, 14, 2, 3, 10, 11], bass: [0, 10], hook: [0, 8, 4, 12, 6, 14, 2, 10] } },
    { name: 'kawaii', subgenre: 'Kawaii future bass', mode: 'dorian', swing: 0, mix: { volume: 0.65 }, groove: { kick: [0, 4, 14, 11, 12, 6], snare: [8, 14, 10, 6, 2], hats: [2, 6, 10, 14, 13, 15, 0, 7, 8, 4], bass: [6, 14, 4, 12, 2, 3, 7, 10, 11, 15], hook: [0, 4, 8, 12, 2, 6, 10] } },
  ],
  boss: { name: 'hardwave', subgenre: 'Hardwave', mode: 'dorian', swing: 0, mix: { volume: 0.55 }, groove: { kick: [0, 6, 10, 14, 15, 2, 11], snare: [8, 14, 15, 12], hats: [10, 14, 0, 4, 8, 12, 2, 6, 1, 3], bass: [0, 2, 4, 6, 8, 10, 12, 14], hook: [0, 6, 8, 12, 14, 2, 10, 1, 3, 4] } },
}
