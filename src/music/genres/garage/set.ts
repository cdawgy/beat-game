import type { TrackSet } from '../trackSet'

export const garage: TrackSet = {
  id: 'garage',
  genre: 'UK garage',
  key: 'G',
  tempo: { start: 138, end: 142, boss: 144 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'twoStep', subgenre: '2-step', mode: 'natural', swing: 0.22, mix: { volume: 0.88 },
      groove: {
        kick: [0, 10, 7, 8, 6, 2, 14, 3],
        snare: [4, 12, 14, 7, 15, 10, 9, 6],
        hats: [2, 6, 10, 14, 13, 1, 5, 9, 0, 8],
        bass: [0, 6, 10, 2, 12, 14, 13, 8, 7, 9],
        hook: [6, 0, 10, 4, 2, 14, 8, 12],
      },
    },
    {
      name: 'futureGarage', subgenre: 'Future garage', mode: 'dorian', swing: 0.26, mix: { volume: 0.8 },
      groove: {
        kick: [0, 10, 3, 8, 6, 2, 14, 11],
        snare: [12, 4, 14, 15, 7, 10, 9, 6],
        hats: [2, 10, 5, 13, 7, 9, 15, 6, 12, 8],
        bass: [0, 10, 4, 12, 6, 14, 2, 8],
        hook: [4, 6, 12, 2, 0, 8, 14, 10],
      },
    },
    {
      name: 'speedGarage', subgenre: 'Speed garage', mode: 'natural', swing: 0.16, mix: { volume: 0.64 },
      groove: {
        kick: [0, 8, 4, 12, 15, 10, 6, 2],
        snare: [12, 4, 14, 15, 8, 10, 6, 9, 7, 2],
        hats: [2, 6, 10, 14, 15, 7, 13, 8, 0, 3],
        bass: [6, 2, 14, 10, 3, 0, 9, 11, 7, 13],
        hook: [6, 0, 12, 2, 10, 8, 4, 14],
      },
    },
  ],
  boss: {
    name: 'bassline', subgenre: 'Bassline', mode: 'phrygian', swing: 0.14, mix: { volume: 0.57 },
    groove: {
      kick: [0, 4, 8, 12, 14, 7, 10, 6],
      snare: [4, 12, 14, 10, 8, 15, 6, 13, 7],
      hats: [2, 6, 10, 14, 15, 11, 8, 0, 12, 3],
      bass: [0, 3, 5, 7, 12, 9, 8, 15, 2, 6],
      hook: [0, 12, 8, 6, 4, 2, 10, 14],
    },
  },
}
