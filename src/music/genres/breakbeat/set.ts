import type { TrackSet } from '../trackSet'

export const breakbeat: TrackSet = {
  id: 'breakbeat',
  genre: 'Breakbeat',
  key: 'D',
  tempo: { start: 132, end: 132, boss: 132 },
  enemyLevel: 0.8,
  travel: [
    {
      name: 'progressiveBreaks', subgenre: 'Progressive breaks', mode: 'dorian', swing: 0.1, mix: { volume: 0.66, hook: 0.95, pads: 0.6 },
      groove: {
        kick: [0, 10, 3, 13, 7, 14, 15],
        snare: [12, 4, 15, 7, 9, 14, 2, 11, 6],
        hats: [4, 12, 0, 8, 2, 6, 10, 14, 3, 7],
        bass: [0, 12, 10, 14, 3, 6, 7, 2, 9],
        hook: [0, 12, 14, 10, 2, 7, 5, 8],
      },
    },
    {
      name: 'nuSkool', subgenre: 'Nu skool breaks', mode: 'natural', swing: 0.06, mix: { volume: 0.62, hook: 0.9, pads: 0.6 },
      groove: {
        kick: [0, 10, 3, 6, 14, 9, 7],
        snare: [4, 12, 15, 14, 9, 11, 10, 2, 7],
        hats: [14, 2, 10, 6, 0, 8, 4, 12, 3, 11],
        bass: [14, 8, 12, 0, 2, 4, 10, 13],
        hook: [0, 10, 6, 4, 12, 2, 8, 14],
      },
    },
    {
      name: 'bigBeat', subgenre: 'Big beat', mode: 'dorian', swing: 0.1, mix: { volume: 0.6, hook: 0.9, pads: 0.6 },
      groove: {
        kick: [0, 2, 10, 9, 13, 6, 14, 7],
        snare: [4, 12, 15, 14, 7, 9],
        hats: [0, 8, 4, 12, 6, 14, 2, 10, 7, 15],
        bass: [0, 6, 8, 3, 12, 10, 11, 14, 2, 9],
        hook: [0, 4, 6, 10, 14, 8, 12],
      },
    },
  ],
  boss: {
    name: 'acidBreaks', subgenre: 'Acid breaks', mode: 'harmonic', swing: 0.06, mix: { volume: 0.58, hook: 0.95, pads: 0.6 },
    groove: {
      kick: [0, 10, 6, 7, 13, 3, 4, 14, 15],
      snare: [4, 12, 15, 9, 14, 7, 11, 10, 13, 2],
      hats: [14, 2, 6, 10, 8, 0, 4, 12, 15, 5],
      bass: [0, 8, 2, 10, 14, 3, 7, 11, 5, 13],
      hook: [0, 8, 4, 12, 14, 2, 6, 10],
    },
  },
}
