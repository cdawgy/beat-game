import type { TrackSet } from '../trackSet'

export const happyHardcore: TrackSet = {
  id: 'happyHardcore',
  genre: 'Happy hardcore',
  key: 'F sharp',
  tempo: { start: 168, end: 172, boss: 174 },
  enemyLevel: 0.5,
  travel: [
    {
      name: 'pianoHardcore', subgenre: 'Piano hardcore', key: 'D', mode: 'major', swing: 0, mix: { volume: 0.52, pads: 0.7 },
      groove: {
        kick: [0, 8, 4, 12, 15, 10],
        snare: [4, 12, 9, 15, 2, 7, 14, 13, 10],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 3, 7],
        bass: [2, 6, 10, 14],
        hook: [0, 8, 4, 12, 6],
      },
    },
    {
      name: 'breakbeatHardcore', subgenre: 'Breakbeat hardcore', mode: 'natural', swing: 0.04, mix: { volume: 0.66 },
      groove: {
        kick: [0, 10, 2, 7, 11, 8, 4, 12],
        snare: [4, 12, 14, 6, 9, 15, 10, 8, 13, 3],
        hats: [0, 8, 4, 12, 2, 6, 10, 7, 14, 3],
        bass: [0, 2, 6, 10, 14, 13, 8, 4, 3, 11],
        hook: [0, 4, 8, 12, 10, 6, 2, 14],
      },
    },
    {
      name: 'trancecore', subgenre: 'Trancecore', mode: 'natural', swing: 0, mix: { volume: 0.47 },
      groove: {
        kick: [0, 8, 4, 12, 10, 6, 2, 14],
        snare: [12, 4, 14, 8, 10, 15, 13, 7],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 15, 1],
        bass: [2, 6, 10, 14, 0, 8, 4, 12],
        hook: [0, 8, 4, 12, 2, 6, 10, 14, 1, 3],
      },
    },
  ],
  boss: {
    name: 'freeform', subgenre: 'Freeform hardcore', mode: 'harmonic', swing: 0, mix: { volume: 0.49 },
    groove: {
      kick: [0, 8, 4, 12, 14, 6, 10, 3, 11, 7],
      snare: [12, 4, 14, 15, 8, 10, 6, 2, 13, 1],
      hats: [2, 6, 10, 14, 15, 0, 13, 8, 4, 12],
      bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
      hook: [0, 4, 1, 5, 8, 2, 6, 12, 3, 7],
    },
  },
}
