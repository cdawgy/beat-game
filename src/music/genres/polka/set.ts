import type { TrackSet } from '../trackSet'

export const polka: TrackSet = {
  id: 'polka',
  genre: 'Polka',
  key: 'G',
  tempo: { start: 122, end: 128, boss: 132 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'dutchmanPolka', subgenre: 'Dutchman polka', mode: 'natural', swing: 0.08, mix: { volume: 0.86 },
      groove: {
        kick: [0, 4, 12, 8, 15],
        snare: [2, 6, 14, 10, 15, 13, 8, 9, 7, 11],
        hats: [2, 10, 14, 6, 15, 0, 4, 8, 12, 7],
        bass: [0, 8, 12, 4],
        hook: [8, 0, 4, 12, 6, 2, 10, 14],
      },
    },
    {
      name: 'chicagoPolka', subgenre: 'Chicago push polka', mode: 'dorian', swing: 0.14, mix: { volume: 0.8 },
      groove: {
        kick: [0, 4, 12, 8, 7, 10, 11, 3, 6, 14],
        snare: [10, 2, 6, 14, 13, 15, 9, 1, 5, 3],
        hats: [14, 2, 6, 10, 15, 11, 12, 0, 3, 4],
        bass: [0, 12, 4, 8, 2, 6, 10, 14],
        hook: [0, 12, 6, 8, 4, 10, 14, 2],
      },
    },
    {
      name: 'fairgroundPolka', subgenre: 'Fairground polka', mode: 'harmonic', swing: 0.18, mix: { volume: 0.84 },
      groove: {
        kick: [0, 8, 4, 12, 6, 3, 11, 14],
        snare: [14, 2, 10, 6, 12, 15, 4, 7, 9, 11],
        hats: [6, 0, 8, 12, 14, 3, 4, 15, 2, 7],
        bass: [0, 8, 12, 4, 6, 2, 3, 10, 11, 14],
        hook: [0, 12, 8, 4, 6, 10, 2, 14],
      },
    },
  ],
  boss: {
    name: 'schnellPolka', subgenre: 'Schnell polka', mode: 'harmonic', swing: 0.04, mix: { volume: 0.7 },
    groove: {
      kick: [0, 4, 8, 12, 3, 11, 14, 6],
      snare: [10, 2, 6, 14, 15, 11, 3, 7, 13, 8],
      hats: [14, 2, 6, 10, 15, 12, 0, 4, 8, 7],
      bass: [0, 4, 12, 8, 10, 2, 6, 14],
      hook: [8, 4, 0, 12, 6, 2, 10, 14],
    },
  },
}
