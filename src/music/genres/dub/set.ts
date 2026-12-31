import type { TrackSet } from '../trackSet'

export const dub: TrackSet = {
  id: 'dub',
  genre: 'Dub',
  key: 'A',
  tempo: { start: 134, end: 138, boss: 140 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'rootsDub', subgenre: 'Roots dub', mode: 'dorian', swing: 0.14, mix: { volume: 0.9, echo: 1.3, reverb: 1.3 },
      groove: {
        kick: [8, 0, 6, 15],
        snare: [8, 14, 4, 12, 15],
        hats: [2, 6, 10, 14, 0, 3, 5, 8, 11, 13],
        bass: [0, 8, 4, 12, 10, 2, 3, 6, 11, 14],
        hook: [12, 6, 10, 0, 4],
      },
    },
    {
      name: 'farEastDub', subgenre: 'Far East dub', mode: 'dorian', swing: 0.08, mix: { volume: 0.85, echo: 1.2, reverb: 1.3 },
      groove: {
        kick: [0, 8, 5, 3, 11, 13, 14],
        snare: [8, 14],
        hats: [10, 14, 2, 6, 15, 0, 11, 3, 13, 8],
        bass: [0, 8, 6, 3, 11, 14, 2, 4, 12, 5],
        hook: [0, 6, 8, 12, 4, 14, 10, 2],
      },
    },
    {
      name: 'digitalDub', subgenre: 'Digital dub', mode: 'dorian', swing: 0.04, mix: { volume: 0.8 },
      groove: {
        kick: [0, 8, 10, 6],
        snare: [4, 12, 14, 15],
        hats: [2, 14, 10, 6, 15, 9, 0, 3, 4, 8],
        bass: [0, 2, 8, 10, 12, 14, 4, 6, 9, 13],
        hook: [6, 10, 4, 8, 0, 14, 12, 2],
      },
    },
  ],
  boss: {
    name: 'steppersDub', subgenre: 'Steppers dub', mode: 'dorian', swing: 0.06, mix: { volume: 0.7, echo: 1.2 },
    groove: {
        kick: [0, 4, 8, 12, 14],
        snare: [8, 14, 13, 15, 12],
        hats: [2, 6, 10, 14, 15, 0, 1, 3, 4, 5],
        bass: [0, 8, 6, 14, 4, 12, 3, 2, 10, 11],
        hook: [12, 0, 8, 10, 14, 6, 4],
      },
  },
}
