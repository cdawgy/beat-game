import type { TrackSet } from '../trackSet'

export const jazz: TrackSet = {
  id: 'jazz',
  genre: 'Jazz',
  key: 'F sharp',
  tempo: { start: 166, end: 172, boss: 176 },
  enemyLevel: 0.72,
  travel: [
    { name: 'coolJazz', subgenre: 'Cool jazz', mode: 'phrygian', swing: 0, mix: { volume: 0.9 }, groove: { kick: [0, 10, 3, 6], snare: [12, 4, 15, 7, 9, 2, 14, 13], hats: [4, 12, 0, 8], bass: [0, 8, 12, 4], hook: [8, 0, 12, 4] } },
    { name: 'modalJazz', subgenre: 'Modal jazz', mode: 'phrygian', swing: 0, mix: { volume: 0.9 }, groove: { kick: [0, 10, 3, 7, 15, 14], snare: [11, 3, 6, 14, 15, 1, 9], hats: [4, 12, 0, 8], bass: [0, 4, 12, 8], hook: [0, 8, 12, 4] } },
    { name: 'bebop', subgenre: 'Bebop', mode: 'phrygian', swing: 0, mix: { volume: 0.85 }, groove: { kick: [0, 10, 3, 15, 7], snare: [15, 11, 2, 9, 12, 6, 14, 4, 7, 13], hats: [4, 12, 0, 8], bass: [0, 4, 8, 12], hook: [4, 8, 0, 12] } },
  ],
  boss: { name: 'freeBop', subgenre: 'Free bop', mode: 'phrygian', swing: 0, mix: { volume: 0.7 }, groove: { kick: [0, 6, 3, 8, 11, 14, 10, 2, 5, 13], snare: [6, 12, 14, 4, 10, 15, 2, 0, 8, 13], hats: [12, 4, 0, 8], bass: [0, 8, 4, 12, 2, 6, 10, 14], hook: [4, 0, 12, 8] } },
}
