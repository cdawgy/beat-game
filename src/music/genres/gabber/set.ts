import type { TrackSet } from '../trackSet'

export const gabber: TrackSet = {
  id: 'gabber',
  genre: 'Gabber',
  key: 'F sharp',
  tempo: { start: 172, end: 180, boss: 184 },
  enemyLevel: 0.66,
  travel: [
    {
      name: 'rotterdamGabber', subgenre: 'Rotterdam gabber', mode: 'phrygian', swing: 0, mix: { volume: 0.57, pads: 0.7 },
      groove: {
        kick: [0, 8, 4, 12, 14, 15, 2, 13, 7, 10],
        snare: [4, 12, 15, 6, 14, 5, 7, 13],
        hats: [2, 6, 10, 14, 15, 0, 3, 4, 7, 8],
        bass: [0, 4, 8, 12, 14, 10],
        hook: [0, 6, 12, 8, 2, 10, 4, 14],
      },
    },
    {
      name: 'breakGabber', subgenre: 'Breakbeat hardcore gabber', mode: 'natural', swing: 0.04, mix: { volume: 0.58, pads: 0.7 },
      groove: {
        kick: [0, 4, 8, 12, 3, 6, 10, 14, 15, 2],
        snare: [4, 12, 14, 15, 9, 7, 11, 6, 13, 1],
        hats: [2, 6, 10, 14, 15, 0, 4, 8, 12, 9],
        bass: [0, 12, 8, 6, 4, 14, 2],
        hook: [0, 6, 4, 14, 12, 8, 2, 10],
      },
    },
    {
      name: 'doomcore', subgenre: 'Doomcore', mode: 'harmonic', swing: 0, mix: { volume: 0.57, pads: 0.7 },
      groove: {
        kick: [0, 8, 12, 4, 6, 15, 3, 14, 10, 13],
        snare: [8, 14, 15, 10, 12, 13],
        hats: [14, 2, 6, 10, 4, 12, 13, 11],
        bass: [0, 12, 4, 6, 8, 14],
        hook: [0, 8, 12, 4, 2, 6, 10, 14],
      },
    },
  ],
  boss: {
    name: 'terrorcore', subgenre: 'Terrorcore', mode: 'phrygian', swing: 0, mix: { volume: 0.55, pads: 0.65 },
    groove: {
      kick: [0, 8, 4, 12, 14, 15, 7, 13, 2, 3],
      snare: [4, 12, 15, 0, 1, 2, 3, 5, 6, 7],
      hats: [2, 6, 10, 14, 15, 13, 0, 3, 4, 7],
      bass: [0, 4, 8, 12, 2, 14, 10, 6],
      hook: [0, 6, 8, 12, 4, 2, 10, 14],
    },
  },
}
