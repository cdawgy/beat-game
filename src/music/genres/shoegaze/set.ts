import type { TrackSet } from '../trackSet'

export const shoegaze: TrackSet = {
  id: 'shoegaze',
  genre: 'Shoegaze',
  key: 'E',
  tempo: { start: 128, end: 132, boss: 134 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'dreamPop', subgenre: 'Dream pop', mode: 'dorian', swing: 0.08, mix: { volume: 0.82 },
      groove: {
        kick: [0, 8, 10, 6, 14],
        snare: [4, 12, 14, 15, 6, 13],
        hats: [2, 6, 10, 14, 0, 4, 8, 12, 15, 3],
        bass: [0, 6, 8, 14, 12, 3, 11, 2, 4, 10],
        hook: [0, 4, 8, 12, 10, 14],
      },
    },
    {
      name: 'noisePop', subgenre: 'Noise pop', mode: 'natural', swing: 0, mix: { volume: 0.68 },
      groove: {
        kick: [0, 8, 10, 14, 2, 6],
        snare: [4, 12, 7, 9, 13, 14, 15, 8, 10, 0],
        hats: [0, 2, 4, 6, 8, 10, 12, 14, 15, 1],
        bass: [0, 6, 8, 14, 2, 3, 4, 10, 11, 12],
        hook: [0, 12, 8, 4, 6, 2, 14, 3],
      },
    },
    {
      name: 'nuGaze', subgenre: 'Nu gaze', mode: 'dorian', swing: 0.14, mix: { volume: 0.68 },
      groove: {
        kick: [0, 10, 2, 7, 3, 9, 6, 14, 13],
        snare: [4, 12, 15, 14, 9, 7, 6, 13, 11],
        hats: [2, 6, 10, 14, 0, 4, 8, 12, 15, 7],
        bass: [0, 12, 8, 5, 6, 2, 3, 7, 9, 10],
        hook: [0, 6, 12, 10, 14, 8, 2, 4],
      },
    },
  ],
  boss: {
      name: 'blackgaze', subgenre: 'Blackgaze', mode: 'natural', swing: 0, mix: { volume: 0.57 },
      groove: {
        kick: [0, 8, 6, 14, 10, 15, 2, 3, 7, 11],
        snare: [4, 12, 14, 15, 13, 0, 2, 3, 6, 7],
        hats: [14, 2, 6, 10, 0, 4, 8, 12, 15],
        bass: [0, 8, 6, 14, 3, 11, 12, 2, 4, 10],
        hook: [0, 8, 12, 4, 6, 10, 14],
      },
    },
}
