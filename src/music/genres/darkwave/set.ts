import type { TrackSet } from '../trackSet'

export const darkwave: TrackSet = {
  id: 'darkwave',
  genre: 'Darkwave',
  key: 'A',
  tempo: { start: 122, end: 126, boss: 128 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'coldwave', subgenre: 'Coldwave', mode: 'natural', swing: 0, mix: { volume: 0.76 },
      groove: {
        kick: [0, 8, 10, 6, 14, 2],
        snare: [4, 12, 14, 15, 13],
        hats: [2, 6, 10, 14, 15, 0, 4, 8, 12, 1],
        bass: [0, 2, 4, 6, 8, 10, 12, 14],
        hook: [0, 12, 4, 6, 8, 14],
      },
    },
    {
      name: 'gothWave', subgenre: 'Gothic rock darkwave', mode: 'dorian', swing: 0.04, mix: { volume: 0.72 },
      groove: {
        kick: [0, 8, 2, 6, 7, 9, 10, 14, 11],
        snare: [12, 4, 15, 14, 13, 7, 9],
        hats: [0, 2, 6, 10, 12, 14, 4, 8, 15, 7],
        bass: [0, 3, 6, 8, 14, 11, 2, 10, 4, 5],
        hook: [0, 6, 8, 3, 12, 14, 10],
      },
    },
    {
      name: 'minimalWave', subgenre: 'Minimal wave', mode: 'phrygian', swing: 0, mix: { volume: 0.74 },
      groove: {
        kick: [0, 8, 4, 12, 10, 15],
        snare: [4, 12, 14, 13, 15],
        hats: [6, 10, 2, 14, 15, 12, 0, 4, 8, 13],
        bass: [0, 2, 6, 8, 10, 14, 3, 5, 11, 13],
        hook: [0, 6, 12, 2, 10, 14, 4, 8],
      },
    },
  ],
  boss: {
      name: 'nightWave', subgenre: 'Electro-darkwave', mode: 'harmonic', swing: 0, mix: { volume: 0.62 },
      groove: {
        kick: [0, 8, 4, 12, 6, 14, 15, 10],
        snare: [4, 12, 15, 14, 13, 7, 9, 6, 10],
        hats: [2, 6, 10, 14, 13, 9, 15, 0, 1, 3],
        bass: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12],
        hook: [0, 12, 8, 6, 14, 2, 10],
      },
    },
}
