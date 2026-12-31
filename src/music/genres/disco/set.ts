import type { TrackSet } from '../trackSet'

export const disco: TrackSet = {
  id: 'disco',
  genre: 'Disco',
  key: 'A',
  tempo: { start: 118, end: 124, boss: 126 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'phillySoul', subgenre: 'Philly soul disco', mode: 'natural', swing: 0.08, mix: { volume: 0.82 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [12, 4, 15, 14, 7, 9],
        hats: [10, 14, 2, 6, 7, 15, 0, 4, 8, 12],
        bass: [0, 14, 5, 12, 3, 6, 8, 10, 11, 2],
        hook: [6, 0, 10, 8, 4, 14, 12, 2],
      },
    },
    {
      name: 'boogie', subgenre: 'Boogie', mode: 'natural', swing: 0.14, mix: { volume: 0.78 },
      groove: {
        kick: [0, 8, 4, 12, 14],
        snare: [4, 12, 15, 9, 7, 14, 13],
        hats: [6, 2, 10, 14, 11, 13, 3, 5, 15, 0],
        bass: [0, 6, 14, 3, 10, 11, 13, 2, 5, 7],
        hook: [6, 0, 4, 12, 8, 10, 2],
      },
    },
    {
      name: 'cosmicDisco', subgenre: 'Cosmic disco', mode: 'natural', swing: 0.04, mix: { volume: 0.75 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [4, 12],
        hats: [6, 2, 10, 14, 13, 5, 15, 0, 3, 8],
        bass: [0, 6, 2, 10, 12, 14, 4, 5, 8, 9],
        hook: [0, 4, 6, 10, 2, 12, 8, 1, 3, 5],
      },
    },
  ],
  boss: {
    name: 'italoDisco', subgenre: 'Italo disco', mode: 'natural', swing: 0, mix: { volume: 0.65 },
    groove: {
      kick: [0, 4, 8, 12],
      snare: [12, 4, 15, 14, 13, 8, 10],
      hats: [2, 6, 10, 14, 0, 3, 4, 7, 8, 11],
      bass: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      hook: [8, 0, 12, 6, 2, 4, 14, 10, 1, 3],
    },
  },
}
