import type { TrackSet } from '../trackSet'

export const glitchHop: TrackSet = {
  id: 'glitchHop',
  genre: 'Glitch hop',
  key: 'D',
  tempo: { start: 104, end: 110, boss: 112 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'glitchFunk', subgenre: 'Glitch funk', mode: 'dorian', swing: 0.2, mix: { volume: 0.82 },
      groove: {
        kick: [0, 6, 3, 14, 2, 7, 11, 13, 5],
        snare: [8, 15, 14, 13, 10, 12, 11, 5],
        hats: [15, 10, 14, 3, 2, 0, 4, 6, 8, 7],
        bass: [0, 4, 10, 12, 6, 9, 7, 1, 2, 14],
        hook: [0, 8, 6, 12, 10, 2, 4, 14, 9, 11],
      },
    },
    {
      name: 'wonky', subgenre: 'Wonky', mode: 'natural', swing: 0.3, mix: { volume: 0.78 },
      groove: {
        kick: [0, 7, 13, 6, 2, 15, 14, 12, 3, 11],
        snare: [8, 15, 10, 14, 13, 11, 12],
        hats: [6, 0, 3, 4, 11, 14, 12, 15, 8, 13],
        bass: [8, 11, 3, 0, 12, 4, 5, 10, 14, 1],
        hook: [6, 8, 14, 12, 4, 10, 0, 2, 11, 9],
      },
    },
    {
      name: 'westCoast', subgenre: 'West coast glitch', mode: 'phrygian', swing: 0.16, mix: { volume: 0.72 },
      groove: {
        kick: [0, 6, 2, 13, 14, 15, 11, 3, 4],
        snare: [8, 10, 3, 7, 14, 15, 12, 11, 5, 13],
        hats: [14, 2, 11, 8, 0, 3, 4, 6, 10, 12],
        bass: [0, 6, 12, 10, 2, 4, 7, 8, 14, 13],
        hook: [8, 0, 6, 14, 10, 12, 2, 4, 3, 1],
      },
    },
  ],
  boss: {
    name: 'neurohop', subgenre: 'Neurohop', mode: 'phrygian', swing: 0.12, mix: { volume: 0.6 },
    groove: {
      kick: [0, 2, 14, 3, 6, 15, 13, 12, 1, 7],
      snare: [8, 10, 11, 13, 15, 14, 7, 12, 5],
      hats: [15, 14, 0, 8, 4, 7, 12, 2, 3, 6],
      bass: [0, 6, 8, 14, 10, 1, 3, 4, 5, 12],
      hook: [8, 4, 12, 0, 2, 14, 10, 6, 15, 7],
    },
  },
}
