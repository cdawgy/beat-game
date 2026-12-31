import type { TrackSet } from '../trackSet'

export const dancehall: TrackSet = {
  id: 'dancehall',
  genre: 'Dancehall',
  key: 'F sharp',
  tempo: { start: 108, end: 112, boss: 116 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'rubADub', subgenre: 'Rub-a-dub', mode: 'phrygian', swing: 0.12, mix: { volume: 0.85 },
      groove: {
        kick: [0, 3, 8, 11],
        snare: [6, 14, 15, 12],
        hats: [2, 10, 14, 0, 4, 6, 8, 12, 15, 13],
        bass: [8, 0, 3, 6, 10, 2, 11, 12, 13, 14],
        hook: [12, 8, 6, 14, 10, 0, 4, 2],
      },
    },
    {
      name: 'ragga', subgenre: 'Ragga', mode: 'phrygian', swing: 0.04, mix: { volume: 0.8 },
      groove: {
        kick: [0, 3, 8, 11, 6, 14],
        snare: [6, 14, 15, 13, 10],
        hats: [0, 3, 6, 14, 8, 10, 11, 12, 15, 1],
        bass: [0, 6, 8, 14, 3, 11, 10, 12, 1, 2],
        hook: [0, 4, 6, 10, 8, 2, 12, 14],
      },
    },
    {
      name: 'bashment', subgenre: 'Bashment', mode: 'phrygian', swing: 0.06, mix: { volume: 0.75 },
      groove: {
        kick: [0, 3, 8, 11, 14, 6, 15],
        snare: [6, 14, 13],
        hats: [14, 2, 10, 15, 6, 13, 3, 7, 11, 0],
        bass: [0, 6, 8, 3, 11, 14, 1, 2, 9, 10],
        hook: [12, 0, 8, 6, 2, 4, 10],
      },
    },
  ],
  boss: {
    name: 'trapDancehall', subgenre: 'Trap dancehall', mode: 'phrygian', swing: 0.02, mix: { volume: 0.7 },
    groove: {
        kick: [0, 3, 8, 11, 14, 6, 15],
        snare: [6, 14, 15, 13, 12],
        hats: [0, 2, 4, 8, 12, 14, 6, 10, 1, 5],
        bass: [0, 8, 3, 6, 12, 2, 5, 10, 11, 14],
        hook: [8, 4, 12, 0, 6, 14, 10],
      },
  },
}
