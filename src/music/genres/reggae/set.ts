import type { TrackSet } from '../trackSet'

export const reggae: TrackSet = {
  id: 'reggae',
  genre: 'Reggae',
  key: 'G',
  tempo: { start: 126, end: 130, boss: 132 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'loversRock', subgenre: 'Lovers rock', mode: 'natural', swing: 0.22, mix: { volume: 0.9 },
      groove: {
        kick: [8, 14],
        snare: [8, 14],
        hats: [2, 6, 10, 14, 0, 4, 8, 12, 15, 3],
        bass: [8, 4, 0, 6, 2, 12, 3, 11, 10, 14],
        hook: [0, 8, 4, 6, 12, 2, 10, 14],
      },
    },
    {
      name: 'rootsOneDrop', subgenre: 'Roots one drop', mode: 'natural', swing: 0.3, mix: { volume: 0.85 },
      groove: {
        kick: [8],
        snare: [8, 14, 15, 13, 12],
        hats: [15, 7, 0, 2, 3, 4, 6, 8, 10, 11],
        bass: [0, 6, 8, 10, 12, 2, 14, 1, 3, 4],
        hook: [0, 4, 10, 6, 8, 12, 14],
      },
    },
    {
      name: 'nyabinghi', subgenre: 'Nyabinghi', mode: 'natural', swing: 0.14, mix: { volume: 0.85 },
      groove: {
        kick: [8, 0, 6],
        snare: [8],
        hats: [14, 15, 2, 6, 10, 4, 12, 0, 8, 1],
        bass: [4, 8, 12, 0, 3, 10, 11],
        hook: [0, 8, 4, 12, 6, 10],
      },
    },
  ],
  boss: {
    name: 'rockers', subgenre: 'Rockers', mode: 'natural', swing: 0.18, mix: { volume: 0.75 },
    groove: {
        kick: [0, 8, 6, 14],
        snare: [8, 14, 15, 12, 11, 13, 4, 10, 6],
        hats: [2, 6, 10, 14, 15, 4, 7, 12, 0, 1],
        bass: [0, 2, 8, 10, 12, 14, 4, 6, 5, 1],
        hook: [0, 8, 4, 12, 6, 10, 14],
      },
  },
}
