import type { TrackSet } from '../trackSet'

export const taiko: TrackSet = {
  id: 'taiko',
  genre: 'Taiko',
  key: 'G',
  tempo: { start: 140, end: 146, boss: 150 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'matsuri', subgenre: 'Matsuri festival taiko', mode: 'dorian', swing: 0.3, mix: { volume: 0.74 },
      groove: {
        kick: [0, 8, 12, 4, 6, 14, 3, 10],
        snare: [0, 3, 7, 11, 15, 4, 8, 12, 2, 6],
        hats: [10, 6, 2, 0, 8, 15, 14, 4, 12, 3],
        bass: [0, 3, 8, 11, 14, 10, 2, 4, 6, 12],
        hook: [0, 8, 12, 6, 2, 14, 10, 4],
      },
    },
    {
      name: 'miyake', subgenre: 'Miyake taiko', mode: 'natural', swing: 0, mix: { volume: 0.7 },
      groove: {
        kick: [0, 8, 14, 6, 3, 11],
        snare: [2, 6, 10, 14, 15],
        hats: [10, 2, 6, 4, 8, 14, 0, 11, 12, 3],
        bass: [0, 3, 8, 11, 14, 5, 12, 1, 6, 9],
        hook: [0, 6, 12, 4, 10, 8, 2, 14],
      },
    },
    {
      name: 'yataiBayashi', subgenre: 'Yatai-bayashi', mode: 'phrygian', swing: 0.08, mix: { volume: 0.64 },
      groove: {
        kick: [0, 4, 8, 12, 2, 7, 10, 14, 15],
        snare: [0, 4, 8, 12, 2, 3, 6, 7, 10, 11],
        hats: [2, 6, 10, 14, 7, 15, 0, 3, 4, 8],
        bass: [0, 6, 8, 4, 14, 12, 2, 3, 5, 10],
        hook: [12, 6, 0, 14, 10, 4, 2, 8],
      },
    },
  ],
  boss: {
      name: 'kumiDaiko', subgenre: 'Kumi-daiko war drumming', mode: 'phrygian', swing: 0.06, mix: { volume: 0.6 },
      groove: {
        kick: [0, 12, 4, 8, 14, 10, 15, 2, 3, 6],
        snare: [3, 7, 11, 15, 0, 4, 8, 12, 14, 2],
        hats: [10, 6, 2, 8, 14, 0, 4, 12, 11, 3],
        bass: [3, 0, 6, 14, 10, 12, 1, 4, 7, 8],
        hook: [0, 12, 6, 4, 10, 8, 2, 14],
      },
    },
}
