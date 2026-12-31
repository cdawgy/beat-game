import type { TrackSet } from '../trackSet'

export const dubstep: TrackSet = {
  id: 'dubstep',
  genre: 'Dubstep',
  key: 'E',
  tempo: { start: 138, end: 140, boss: 142 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'deep', subgenre: 'Deep dubstep', mode: 'phrygian', swing: 0.1, mix: { volume: 0.61 },
      groove: {
        kick: [0, 14, 6, 3, 8, 10, 2, 11],
        snare: [8, 12, 4, 15, 7, 14, 10, 9],
        hats: [2, 10, 14, 5, 12, 6, 7, 13, 15, 0],
        bass: [0, 12, 3, 8, 10, 14, 6, 2],
        hook: [8, 10, 12, 0, 4, 2, 6, 14],
      },
    },
    {
      name: 'melodic', subgenre: 'Melodic dubstep', mode: 'natural', swing: 0.06, mix: { volume: 0.51 },
      groove: {
        kick: [0, 6, 13, 3, 8, 10, 2, 14],
        snare: [8, 14, 15, 4, 12, 7, 10, 9],
        hats: [4, 12, 0, 8, 2, 6, 14, 10, 11, 15],
        bass: [0, 8, 12, 4, 10, 6, 14, 2],
        hook: [0, 12, 8, 6, 4, 14, 10, 2],
      },
    },
    {
      name: 'riddim', subgenre: 'Riddim', mode: 'phrygian', swing: 0, mix: { volume: 0.52 },
      groove: {
        kick: [0, 6, 3, 12, 14, 11, 8, 10],
        snare: [8, 12, 14, 4, 15, 7, 10, 9],
        hats: [0, 8, 4, 12, 2, 10, 14, 6, 3, 7],
        bass: [0, 10, 6, 3, 13, 4, 12, 2],
        hook: [0, 8, 14, 12, 10, 4, 6, 2],
      },
    },
  ],
  boss: {
    name: 'brostep', subgenre: 'Brostep', mode: 'harmonic', swing: 0, mix: { volume: 0.59 },
    groove: {
      kick: [0, 14, 6, 3, 13, 2, 8, 10],
      snare: [8, 14, 15, 12, 10, 4, 7, 9],
      hats: [0, 12, 8, 4, 6, 14, 10, 2, 11, 15],
      bass: [0, 6, 10, 12, 3, 13, 2, 8, 4],
      hook: [0, 8, 12, 6, 2, 4, 14, 10],
    },
  },
}
