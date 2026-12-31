import type { TrackSet } from '../trackSet'

export const footwork: TrackSet = {
  id: 'footwork',
  genre: 'Footwork',
  key: 'F sharp',
  tempo: { start: 158, end: 162, boss: 166 },
  enemyLevel: 0.7,
  travel: [
    { name: 'juke', subgenre: 'Juke', mode: 'natural', swing: 0, mix: { volume: 0.7 }, groove: { kick: [0, 8, 3, 6, 11, 14, 10, 15], snare: [12, 15, 14, 13], hats: [2, 10, 6, 14, 0, 12, 15, 8, 1, 3], bass: [0, 3, 6, 8, 11, 14], hook: [8, 0, 10, 12, 2, 5, 11, 15] } },
    { name: 'soulFootwork', subgenre: 'Soul footwork', mode: 'natural', swing: 0.04, mix: { volume: 0.75 }, groove: { kick: [0, 8, 3, 6, 11, 14, 13], snare: [12, 15, 13, 14], hats: [2, 6, 10, 14, 0, 4, 8, 12, 7, 15], bass: [0, 10], hook: [12, 8, 0, 14, 6, 4, 10, 9, 3, 13] } },
    { name: 'jazzFootwork', subgenre: 'Jazz footwork', mode: 'natural', swing: 0.1, mix: { volume: 0.75 }, groove: { kick: [0, 3, 6, 8, 11, 14, 10], snare: [12, 14, 15, 2, 9, 5], hats: [6, 14, 0, 4, 8, 12, 7, 15, 2, 10], bass: [0, 4, 8, 12], hook: [6, 5, 8, 2, 11, 10, 0, 3, 13, 4] } },
  ],
  boss: { name: 'battle', subgenre: 'Battle footwork', mode: 'natural', swing: 0, mix: { volume: 0.6 }, groove: { kick: [0, 3, 6, 8, 11, 14, 2, 10, 13, 15], snare: [12, 4, 14, 15, 13, 8, 9, 10, 11], hats: [2, 6, 10, 15, 0, 3, 4, 7, 8, 11], bass: [2, 5, 10, 13], hook: [8, 0, 2, 11, 1, 5, 9, 12, 13, 14] } },
}
