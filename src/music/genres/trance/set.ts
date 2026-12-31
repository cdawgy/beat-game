import type { TrackSet } from '../trackSet'

export const trance: TrackSet = {
  id: 'trance',
  genre: 'Trance',
  key: 'A',
  tempo: { start: 138, end: 138, boss: 138 },
  enemyLevel: 0.8,
  travel: [
    {
      name: 'upliftingTrance', subgenre: 'Uplifting trance', mode: 'natural', swing: 0, mix: { volume: 0.62, hook: 0.9, pads: 0.6, echo: 1.5, reverb: 1.2 },
      groove: {
        kick: [0, 8, 4, 12, 15],
        snare: [4, 12, 15, 14, 7],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 15, 3],
        bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
        hook: [0, 12, 6, 14, 8, 4, 2, 10, 3, 7],
      },
    },
    {
      name: 'balearicTrance', subgenre: 'Balearic trance', mode: 'dorian', swing: 0.06, mix: { volume: 0.64, hook: 0.95, pads: 0.65, echo: 1.3 },
      groove: {
        kick: [0, 4, 8, 12, 14],
        snare: [4, 12, 15, 14, 2, 7, 9],
        hats: [2, 6, 10, 14, 15, 11, 0, 8, 4, 12],
        bass: [6, 10, 14, 2, 7, 13, 15, 0, 12, 3],
        hook: [0, 12, 8, 4, 6, 2, 10, 14],
      },
    },
    {
      name: 'progressiveTrance', subgenre: 'Progressive trance', mode: 'natural', swing: 0, mix: { volume: 0.6, hook: 0.9, pads: 0.6, echo: 1.4 },
      groove: {
        kick: [0, 8, 4, 12, 14],
        snare: [4, 12, 14, 15, 2, 7, 9],
        hats: [2, 6, 10, 14, 15, 13, 0, 8, 4, 12],
        bass: [2, 6, 10, 14, 1, 5, 9, 13, 3, 11],
        hook: [0, 12, 2, 14, 7, 5, 9, 10, 3, 4],
      },
    },
  ],
  boss: {
    name: 'techTrance', subgenre: 'Tech trance', mode: 'harmonic', swing: 0, mix: { volume: 0.56, hook: 0.95, pads: 0.6 },
    groove: {
      kick: [0, 4, 8, 12, 15, 10],
      snare: [4, 12, 14, 15, 10, 2, 6, 11, 9, 7],
      hats: [2, 6, 10, 14, 15, 13, 0, 8, 4, 12],
      bass: [2, 6, 10, 14, 3, 11, 5, 13, 7, 15],
      hook: [0, 12, 8, 6, 4, 2, 10, 14, 3, 7],
    },
  },
}
