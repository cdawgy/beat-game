import type { TrackSet } from '../trackSet'

export const seaShanty: TrackSet = {
  id: 'seaShanty',
  genre: 'Sea shanty',
  key: 'G',
  tempo: { start: 122, end: 128, boss: 132 },
  enemyLevel: 0.72,
  travel: [
    {
      name: 'capstanSong', subgenre: 'Capstan song', mode: 'natural', swing: 0.2, mix: { volume: 0.86 },
      groove: {
        kick: [0, 2, 8, 10, 7],
        snare: [4, 12, 14, 10, 13, 15, 6, 8],
        hats: [6, 14, 0, 4, 8, 12, 13, 2, 10, 5],
        bass: [0, 8, 12, 4, 14, 6, 2, 10, 3, 11],
        hook: [0, 8, 4, 6, 12, 2, 10],
      },
    },
    {
      name: 'halyardHaul', subgenre: 'Halyard haul', mode: 'dorian', swing: 0.28, mix: { volume: 0.88 },
      groove: {
        kick: [0, 12, 11, 6, 3, 8],
        snare: [8, 14, 12, 15, 4, 10, 13],
        hats: [5, 13, 2, 10, 15, 14, 0, 4, 7, 8],
        bass: [0, 6, 8, 12, 3, 4],
        hook: [0, 8, 12, 2, 4, 6, 10, 14],
      },
    },
    {
      name: 'forecastleJig', subgenre: 'Forecastle jig', mode: 'natural', swing: 0.33, mix: { volume: 0.86 },
      groove: {
        kick: [0, 8, 10, 3, 2, 9, 13, 11, 7],
        snare: [4, 12, 14, 6, 15, 7, 13, 8],
        hats: [3, 7, 11, 15, 12, 0, 4, 8, 13, 1],
        bass: [0, 8, 4, 12, 15, 7, 3, 11],
        hook: [0, 4, 8, 3, 12, 11, 7, 5, 6, 10],
      },
    },
  ],
  boss: {
    name: 'stampAndGo', subgenre: 'Stamp and go', mode: 'harmonic', swing: 0.18, mix: { volume: 0.7 },
    groove: {
      kick: [0, 2, 8, 10, 1, 11],
      snare: [4, 12, 14, 7, 15, 13, 6, 8, 10, 9],
      hats: [2, 6, 10, 14, 8, 15, 13, 0, 3, 4],
      bass: [0, 4, 8, 12, 2, 10, 14, 6, 7, 3],
      hook: [0, 8, 4, 12, 10, 6, 2, 14],
    },
  },
}
