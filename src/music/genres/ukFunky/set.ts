import type { TrackSet } from '../trackSet'

export const ukFunky: TrackSet = {
  id: 'ukFunky',
  genre: 'UK funky',
  key: 'C',
  tempo: { start: 126, end: 130, boss: 131 },
  enemyLevel: 0.7,
  travel: [
    {
      name: 'soulfulFunky', subgenre: 'Soulful funky', mode: 'harmonic', swing: 0.1, mix: { volume: 0.82 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [3, 6, 12, 14, 9, 15, 11],
        hats: [15, 6, 13, 2, 10, 14, 5, 3, 9, 11],
        bass: [6, 0, 12, 3, 11, 13, 1, 8, 14, 2],
        hook: [6, 0, 10, 4, 12, 8, 14],
      },
    },
    {
      name: 'tribalFunky', subgenre: 'Tribal funky', mode: 'harmonic', swing: 0.06, mix: { volume: 0.72 },
      groove: {
        kick: [0, 4, 8, 12, 15],
        snare: [3, 6, 12, 9, 15, 10, 14],
        hats: [14, 15, 0, 3, 12, 4, 7, 8, 11, 6],
        bass: [0, 3, 6, 14, 8, 11, 12, 1, 9, 10],
        hook: [0, 8, 4, 12, 2, 10, 6],
      },
    },
    {
      name: 'logBassFunky', subgenre: 'Log-bass funky', mode: 'harmonic', swing: 0.12, mix: { volume: 0.7 },
      groove: {
        kick: [0, 4, 8, 12, 10],
        snare: [3, 6, 12, 15, 9, 14, 10, 13, 11],
        hats: [14, 15, 5, 2, 10, 1, 6, 9, 13, 7],
        bass: [0, 2, 8, 11, 13, 3, 5, 6, 7, 10],
        hook: [4, 10, 6, 2, 0, 8, 12],
      },
    },
  ],
  boss: {
    name: 'darkFunky', subgenre: 'Dark funky', mode: 'harmonic', swing: 0.08, mix: { volume: 0.6 },
    groove: {
      kick: [0, 4, 8, 12, 14],
      snare: [3, 6, 12, 14, 15, 9, 10, 11, 13],
      hats: [2, 10, 6, 14, 13, 5, 0, 3, 8, 11],
      bass: [0, 6, 3, 12, 14, 8, 11, 1, 4, 9],
      hook: [8, 0, 4, 12, 6, 10, 14],
    },
  },
}
