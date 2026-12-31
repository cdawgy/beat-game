import type { TrackSet } from '../trackSet'

export const acid: TrackSet = {
  id: 'acid',
  genre: 'Acid',
  key: 'C',
  tempo: { start: 144, end: 148, boss: 150 },
  enemyLevel: 0.66,
  travel: [
    {
      name: 'chicagoAcid', subgenre: 'Chicago acid house', mode: 'natural', swing: 0.1, mix: { volume: 0.72 },
      groove: {
        kick: [0, 4, 8, 12, 13],
        snare: [4, 12, 15, 14, 13, 8, 10],
        hats: [6, 10, 2, 14, 13, 0, 1, 3, 4, 5],
        bass: [0, 12, 3, 4, 7, 6, 10, 13, 15, 8],
        hook: [6, 10, 0, 8, 12, 3, 7, 2, 1, 14],
      },
    },
    {
      name: 'hypnoticAcid', subgenre: 'Hypnotic acid', mode: 'phrygian', swing: 0.04, mix: { volume: 0.74 },
      groove: {
        kick: [0, 4, 8, 12, 14],
        snare: [4, 12, 15],
        hats: [14, 2, 10, 6, 13, 5, 15, 0, 1, 3],
        bass: [2, 8, 14, 0, 6, 3, 5, 9, 11, 13],
        hook: [8, 12, 2, 15, 0, 4, 10, 11, 5, 3],
      },
    },
    {
      name: 'acidTrance', subgenre: 'Acid trance', mode: 'harmonic', swing: 0, mix: { volume: 0.62 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [12, 4, 15, 14, 13, 7, 8, 10, 6],
        hats: [2, 6, 10, 14, 12, 15, 0, 1, 3, 4],
        bass: [2, 3, 6, 7, 10, 11, 14, 15, 1, 5],
        hook: [0, 8, 6, 10, 13, 3, 2, 5, 11, 14],
      },
    },
  ],
  boss: {
    name: 'acidTechno', subgenre: 'Acid techno', mode: 'phrygian', swing: 0, mix: { volume: 0.56 },
    groove: {
      kick: [0, 4, 8, 12, 10, 13, 14, 15],
      snare: [12, 4, 15, 14, 10, 2, 6, 7, 8, 11],
      hats: [10, 14, 2, 6, 13, 5, 12, 3, 0, 1],
      bass: [0, 8, 12, 3, 11, 15, 2, 5, 6, 10],
      hook: [0, 12, 6, 4, 8, 3, 7, 1, 2, 9],
    },
  },
}
