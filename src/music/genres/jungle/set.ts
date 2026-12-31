import type { TrackSet } from '../trackSet'

export const jungle: TrackSet = {
  id: 'jungle',
  genre: 'Jungle',
  key: 'C',
  tempo: { start: 160, end: 165, boss: 168 },
  enemyLevel: 0.45,
  travel: [
    {
      name: 'atmospheric', subgenre: 'Atmospheric jungle', mode: 'dorian', swing: 0.06, mix: { volume: 0.7 },
      groove: {
        kick: [0, 2, 10, 11, 3, 8, 6, 14],
        snare: [4, 12, 14, 9, 7, 15, 10, 13],
        hats: [0, 14, 8, 4, 12, 2, 6, 10, 11, 1],
        bass: [0, 8, 12, 4, 2, 14, 11, 15],
        hook: [6, 12, 0, 4, 8, 2, 10, 14],
      },
    },
    {
      name: 'ragga', subgenre: 'Ragga jungle', mode: 'natural', swing: 0.08, mix: { volume: 0.61 },
      groove: {
        kick: [0, 10, 2, 7, 3, 9, 8, 6],
        snare: [12, 4, 15, 14, 6, 9, 7, 10],
        hats: [0, 8, 4, 2, 7, 10, 14, 1, 5, 13],
        bass: [0, 8, 14, 10, 6, 11, 2, 3, 5, 13],
        hook: [6, 10, 0, 4, 8, 12, 2, 14],
      },
    },
    {
      name: 'darkcore', subgenre: 'Darkcore', mode: 'harmonic', swing: 0.04, mix: { volume: 0.65 },
      groove: {
        kick: [0, 3, 10, 15, 2, 9, 8, 6],
        snare: [12, 4, 14, 15, 6, 7, 9, 10],
        hats: [0, 8, 4, 2, 6, 10, 12, 15, 7, 1],
        bass: [0, 8, 10, 4, 12, 6, 2, 14],
        hook: [0, 8, 6, 12, 4, 2, 10, 14],
      },
    },
  ],
  boss: {
    name: 'amen', subgenre: 'Amen jungle', mode: 'phrygian', swing: 0.04, mix: { volume: 0.61 },
    groove: {
      kick: [2, 0, 10, 8, 11, 3, 6, 14],
      snare: [4, 12, 10, 11, 15, 8, 14, 7, 6, 9],
      hats: [0, 14, 12, 8, 6, 4, 2, 10, 7, 13],
      bass: [0, 8, 12, 10, 2, 6, 3, 13],
      hook: [0, 8, 4, 6, 14, 12, 2, 10],
    },
  },
}
