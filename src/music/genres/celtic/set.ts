import type { TrackSet } from '../trackSet'

export const celtic: TrackSet = {
  id: 'celtic',
  genre: 'Celtic',
  key: 'A',
  tempo: { start: 134, end: 140, boss: 144 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'sessionReel', subgenre: 'Session reel', mode: 'dorian', swing: 0.04, mix: { volume: 0.84 },
      groove: {
        kick: [0, 8, 2, 10],
        snare: [4, 12, 15, 7, 14],
        hats: [2, 6, 10, 14, 12, 15, 13, 0, 3, 4],
        bass: [0, 6, 8, 12, 2, 4, 10, 14],
        hook: [0, 8, 12, 4, 2, 6, 10, 14, 3, 5],
      },
    },
    {
      name: 'doubleJig', subgenre: 'Double jig', mode: 'natural', swing: 0.33, mix: { volume: 0.84 },
      groove: {
        kick: [0, 10, 8, 3, 2, 9, 13, 7, 11],
        snare: [4, 12, 14, 6, 15, 11, 7, 3],
        hats: [3, 7, 11, 15, 12, 0, 4, 8, 13],
        bass: [0, 4, 8, 12, 11, 15, 2, 3, 7, 10],
        hook: [0, 8, 12, 4, 7, 10, 9, 15, 1, 2],
      },
    },
    {
      name: 'hornpipe', subgenre: 'Hornpipe', mode: 'dorian', swing: 0.32, mix: { volume: 0.86 },
      groove: {
        kick: [0, 8, 10, 3, 2, 7, 11, 15, 4, 12],
        snare: [4, 12, 14, 6, 8, 10, 11],
        hats: [2, 6, 10, 14, 12, 13, 15, 0, 4, 7],
        bass: [0, 8, 6, 12, 14, 4, 2],
        hook: [0, 8, 4, 12, 2, 3, 7, 10, 11, 15],
      },
    },
  ],
  boss: {
    name: 'strathspey', subgenre: 'War strathspey', mode: 'natural', swing: 0.08, mix: { volume: 0.68 },
    groove: {
      kick: [0, 3, 8, 11],
      snare: [4, 12, 15, 7, 9, 8, 6, 10, 11, 13],
      hats: [2, 10, 14, 6, 15, 9, 5, 7, 13, 0],
      bass: [0, 4, 12, 8, 14, 3, 6, 7, 10, 11],
      hook: [0, 8, 12, 4, 1, 7, 11, 3, 5, 15],
    },
  },
}
