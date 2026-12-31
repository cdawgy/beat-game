import type { TrackSet } from '../trackSet'

export const breakcore: TrackSet = {
  id: 'breakcore',
  genre: 'Breakcore',
  key: 'A',
  tempo: { start: 168, end: 174, boss: 178 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'baroquecore', subgenre: 'Baroque breakcore', mode: 'harmonic', swing: 0, mix: { volume: 0.62 },
      groove: {
        kick: [2, 0, 10, 11, 4, 6],
        snare: [4, 12, 15, 8, 9, 6, 11, 7, 13, 14],
        hats: [14, 0, 2, 4, 6, 8, 10, 12, 13, 7],
        bass: [0, 6, 8, 4, 10, 12, 14, 1, 2, 3],
        hook: [0, 8, 4, 12, 6, 14, 1, 2, 3, 5],
      },
    },
    {
      name: 'atmosphericBreaks', subgenre: 'Atmospheric breakcore', mode: 'natural', swing: 0.04, mix: { volume: 0.66 },
      groove: {
        kick: [0, 2, 10, 6, 7, 12, 11],
        snare: [4, 12, 14, 15, 13, 7, 8, 5, 9, 10],
        hats: [14, 0, 2, 4, 6, 8, 10, 12, 11, 3],
        bass: [0, 12, 4, 8, 3, 6, 9, 14],
        hook: [8, 4, 0, 2, 12, 6, 14, 10, 15, 3],
      },
    },
    {
      name: 'raggacore', subgenre: 'Raggacore', mode: 'phrygian', swing: 0.08, mix: { volume: 0.6 },
      groove: {
        kick: [0, 3, 9, 10, 15, 4, 7, 8, 14, 2],
        snare: [12, 6, 14, 15, 13, 10, 8, 11, 0, 2],
        hats: [6, 10, 14, 15, 2, 13, 4, 11, 0, 3],
        bass: [0, 14, 6, 12, 3, 11, 8, 1, 2, 4],
        hook: [0, 8, 12, 14, 6, 4, 10, 15, 3, 9],
      },
    },
  ],
  boss: {
    name: 'mashcore', subgenre: 'Mashcore', mode: 'harmonic', swing: 0, mix: { volume: 0.55 },
    groove: {
      kick: [10, 0, 2, 11, 8, 9, 3, 1, 4, 6],
      snare: [4, 12, 15, 5, 7, 6, 13, 14, 0, 9],
      hats: [0, 4, 8, 12, 14, 7, 11, 15, 10, 2],
      bass: [0, 6, 9, 8, 11, 14, 5, 1, 4, 12],
      hook: [8, 0, 4, 14, 12, 10, 11, 2, 6, 3],
    },
  },
}
