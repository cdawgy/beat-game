import type { TrackSet } from '../trackSet'

export const funk: TrackSet = {
  id: 'funk',
  genre: 'Funk',
  key: 'E',
  tempo: { start: 108, end: 114, boss: 116 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'deepFunk', subgenre: 'Deep funk', mode: 'dorian', swing: 0.18, mix: { volume: 0.85 },
      groove: {
        kick: [0, 6, 10, 14],
        snare: [4, 12, 15, 7, 9, 14, 13, 2, 3, 11],
        hats: [7, 14, 2, 10, 15, 0, 4, 6, 8, 12],
        bass: [10, 0, 3, 4, 7, 12, 14, 1, 6, 2],
        hook: [0, 8, 6, 2, 10, 12, 4, 14],
      },
    },
    {
      name: 'synthFunk', subgenre: 'Synth funk', mode: 'dorian', swing: 0.12, mix: { volume: 0.75 },
      groove: {
        kick: [0, 6, 10, 3, 8, 11, 15, 14],
        snare: [4, 12, 9, 7, 15, 3],
        hats: [6, 14, 13, 2, 10, 7, 0, 1, 3, 4],
        bass: [6, 14, 0, 1, 3, 11, 8, 12, 4, 9],
        hook: [6, 4, 12, 2, 10, 0, 8, 14],
      },
    },
    {
      name: 'goGo', subgenre: 'Go-go', mode: 'dorian', swing: 0.3, mix: { volume: 0.75 },
      groove: {
        kick: [0, 6, 10, 14, 3, 11, 15],
        snare: [4, 12, 15, 7, 9, 14, 13, 2],
        hats: [0, 3, 8, 12, 6, 11, 4, 7, 15, 14],
        bass: [0, 4, 6, 11, 8, 10, 12, 13, 14, 1],
        hook: [4, 0, 12, 6, 8, 10, 2, 14],
      },
    },
  ],
  boss: {
    name: 'pFunk', subgenre: 'P-funk', mode: 'dorian', swing: 0.14, mix: { volume: 0.65 },
    groove: {
      kick: [0, 6, 10, 3, 14],
      snare: [4, 12, 15, 7, 9, 14, 11, 13, 3],
      hats: [2, 10, 6, 14, 0, 3, 4, 7, 8, 11],
      bass: [0, 7, 12, 10, 2, 6, 11, 14, 9, 3],
      hook: [0, 12, 8, 4, 10, 6, 2, 14],
    },
  },
}
