import type { TrackSet } from '../trackSet'

export const grime: TrackSet = {
  id: 'grime',
  genre: 'Grime',
  key: 'E',
  tempo: { start: 138, end: 142, boss: 144 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'eskibeat', subgenre: 'Eskibeat', mode: 'phrygian', swing: 0.06, mix: { volume: 0.74 },
      groove: {
        kick: [0, 3, 6, 14, 10, 12, 13, 4],
        snare: [8, 14, 15, 10, 12, 11, 13],
        hats: [14, 2, 10, 4, 6, 15, 0, 8, 13, 7],
        bass: [0, 12, 4, 14, 8, 9, 1, 5, 10, 3],
        hook: [6, 0, 12, 10, 2, 4, 8, 14, 15, 3],
      },
    },
    {
      name: 'sinogrime', subgenre: 'Sinogrime', mode: 'natural', swing: 0.08, mix: { volume: 0.76 },
      groove: {
        kick: [0, 2, 7, 12, 14, 6, 10, 13, 3, 4],
        snare: [8, 14, 15, 12, 10, 13],
        hats: [15, 6, 10, 12, 3, 0, 4, 8, 2, 14],
        bass: [0, 12, 6, 4, 14, 8],
        hook: [4, 0, 8, 6, 12, 10, 14, 2],
      },
    },
    {
      name: 'eightBar', subgenre: '8-bar', mode: 'harmonic', swing: 0.04, mix: { volume: 0.68 },
      groove: {
        kick: [0, 6, 11, 14, 2, 4, 5, 12, 15, 3],
        snare: [8, 12, 13, 14, 15, 11, 4, 6, 9, 10],
        hats: [2, 14, 6, 10, 0, 3, 8, 11, 13, 15],
        bass: [0, 6, 8, 14, 1, 4, 7, 10, 3, 11],
        hook: [4, 8, 12, 0, 6, 10, 14, 15, 11, 7],
      },
    },
  ],
  boss: {
    name: 'sublow', subgenre: 'Sublow', mode: 'phrygian', swing: 0.04, mix: { volume: 0.62 },
    groove: {
      kick: [0, 7, 14, 6, 4, 10, 2, 3, 13, 15],
      snare: [8, 12, 13, 14, 15, 10, 11],
      hats: [10, 2, 14, 13, 15, 0, 4, 8, 12, 6],
      bass: [0, 8, 6, 14, 12, 2, 3, 10],
      hook: [12, 0, 8, 4, 14, 6, 10, 2],
    },
  },
}
