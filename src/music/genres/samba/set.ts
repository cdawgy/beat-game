import type { TrackSet } from '../trackSet'

export const samba: TrackSet = {
  id: 'samba',
  genre: 'Samba',
  key: 'C',
  tempo: { start: 128, end: 134, boss: 138 },
  enemyLevel: 0.68,
  travel: [
    { name: 'sambaDeRoda', subgenre: 'Samba de roda', mode: 'dorian', swing: 0.1, mix: { volume: 0.9 }, groove: { kick: [4, 12], snare: [2, 9, 12, 6, 13, 0, 5, 11, 7, 15], hats: [6, 14, 0, 11, 3, 8, 2, 10, 1, 4], bass: [0, 12, 10, 2, 3, 4, 6, 8, 14, 5], hook: [6, 10, 0, 12, 2, 4, 8] } },
    { name: 'pagode', subgenre: 'Pagode', mode: 'dorian', swing: 0.08, mix: { volume: 0.9 }, groove: { kick: [4, 12], snare: [12, 14, 6, 3, 4, 0, 8, 15, 10, 11], hats: [2, 6, 10, 14, 0, 3, 4, 7, 8, 11], bass: [0, 8, 4, 12, 3, 11, 2, 5, 6, 10], hook: [4, 0, 6, 10, 8, 2, 12] } },
    { name: 'sambaEnredo', subgenre: 'Samba-enredo', mode: 'dorian', swing: 0.05, mix: { volume: 0.75 }, groove: { kick: [4, 12, 10], snare: [12, 0, 10, 14, 4, 7, 3, 8, 2, 15], hats: [6, 14, 0, 3, 8, 11, 2, 10, 1, 4], bass: [0, 8, 14, 6, 2, 3, 4, 10, 11, 12], hook: [8, 0, 12, 6, 4, 2] } },
  ],
  boss: { name: 'batucada', subgenre: 'Batucada', mode: 'dorian', swing: 0.03, mix: { volume: 0.7 }, groove: { kick: [4, 12, 0, 8], snare: [12, 15, 4, 10, 14, 0, 7, 11, 2, 6], hats: [2, 10, 14, 6, 0, 7, 3, 5, 8, 12], bass: [12, 4, 15, 11, 13, 0, 6, 2, 14, 3], hook: [8, 6, 0, 10, 12, 4, 14] } },
}
