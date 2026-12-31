import type { TrackSet } from '../trackSet'

export const house: TrackSet = {
  id: 'house',
  genre: 'House',
  key: 'A',
  tempo: { start: 118, end: 124, boss: 126 },
  enemyLevel: 0.85,
  travel: [
    {
      name: 'organicHouse', subgenre: 'Organic house', mode: 'dorian', swing: 0.16, mix: { volume: 0.76, drums: 0.84, sub: 0.76, hook: 0.98, pads: 0.68 },
      groove: {
        kick: [0, 8, 4, 12, 15, 2, 3],
        snare: [12, 4, 14, 6, 15, 7, 10, 2, 9, 5],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 13, 5],
        bass: [0, 8, 12, 6, 14, 3, 10, 2, 13, 5],
        hook: [0, 4, 8, 14, 10, 2, 6, 12, 11, 5],
      },
    },
    {
      name: 'loFiHouse', subgenre: 'Lo-fi house', mode: 'natural', swing: 0.22, mix: { volume: 0.77, drums: 0.88, hook: 1, pads: 0.7 },
      groove: {
        kick: [0, 8, 4, 12, 14, 10, 3, 7, 15],
        snare: [12, 4, 9, 15, 10, 6, 14, 1, 2, 7],
        hats: [2, 6, 10, 14, 12, 7, 5, 8, 15, 0],
        bass: [0, 8, 6, 14, 5, 12, 10, 11, 2, 15],
        hook: [0, 12, 8, 4, 14, 2, 6, 10, 5, 13],
      },
    },
    {
      name: 'progressiveHouse', subgenre: 'Progressive house', mode: 'natural', swing: 0.06, mix: { volume: 0.62, hook: 0.9, pads: 0.7 },
      groove: {
        kick: [0, 8, 4, 12, 15, 6, 2, 14, 9, 5],
        snare: [12, 4, 14, 15, 10, 7, 9],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 5, 11],
        bass: [6, 10, 14, 12, 2, 3, 0, 4, 7, 11],
        hook: [0, 12, 6, 10, 4, 2, 14, 8],
      },
    },
  ],
  boss: {
    name: 'tribalHouse', subgenre: 'Tribal house', mode: 'harmonic', swing: 0.1, mix: { volume: 0.69, tops: 1.2, hook: 1.1, pads: 0.7 },
    groove: {
      kick: [0, 8, 4, 12, 10, 15, 14, 6, 3, 2],
      snare: [12, 4, 15, 14, 7, 11, 9, 13, 2, 1],
      hats: [6, 14, 2, 10, 8, 15, 5, 0, 4, 12],
      bass: [0, 8, 6, 14, 3, 10, 12, 11, 2, 7],
      hook: [0, 8, 4, 12, 14, 6, 10, 2],
    },
  },
}
