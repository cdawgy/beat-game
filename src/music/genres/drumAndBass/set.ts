import type { TrackSet } from '../trackSet'

export const drumAndBass: TrackSet = {
  id: 'drumAndBass',
  genre: 'Drum and bass',
  key: 'F',
  tempo: { start: 174, end: 176, boss: 178 },
  enemyLevel: 0.52,
  travel: [
    {
      name: 'liquid', subgenre: 'Liquid', mode: 'dorian', swing: 0.04, mix: { volume: 0.67 },
      groove: {
        kick: [0, 10, 14, 8, 6, 2, 3, 11],
        snare: [4, 12, 14, 15, 7, 9, 3, 10],
        hats: [0, 14, 8, 4, 12, 2, 6, 10, 11, 1],
        bass: [0, 10, 8, 12, 6, 14, 5, 2],
        hook: [0, 12, 8, 4, 6, 10, 14, 2],
      },
    },
    {
      name: 'jumpUp', subgenre: 'Jump-up', mode: 'natural', swing: 0.04, mix: { volume: 0.56 },
      groove: {
        kick: [0, 10, 7, 2, 8, 6, 14, 3],
        snare: [4, 12, 15, 14, 13, 7, 10, 9],
        hats: [0, 8, 4, 12, 2, 6, 10, 14, 15, 1],
        bass: [0, 8, 12, 3, 6, 10, 4, 11],
        hook: [0, 6, 8, 12, 2, 10, 4, 14],
      },
    },
    {
      name: 'techstep', subgenre: 'Techstep', mode: 'phrygian', swing: 0, mix: { volume: 0.58 },
      groove: {
        kick: [0, 10, 3, 15, 8, 6, 2, 14],
        snare: [4, 12, 15, 14, 7, 10, 9, 6],
        hats: [0, 8, 4, 12, 2, 6, 10, 14, 15, 1],
        bass: [0, 4, 8, 10, 12, 2, 6, 14],
        hook: [6, 12, 0, 2, 14, 10, 8, 4],
      },
    },
  ],
  boss: {
    name: 'neurofunk', subgenre: 'Neurofunk', mode: 'phrygian', swing: 0, mix: { volume: 0.55 },
    groove: {
      kick: [0, 10, 3, 15, 8, 2, 6, 14],
      snare: [4, 12, 15, 14, 6, 13, 7, 9],
      hats: [2, 6, 10, 14, 0, 15, 8, 12, 4, 9],
      bass: [0, 8, 11, 13, 6, 3, 5, 14, 2, 10],
      hook: [0, 6, 12, 4, 10, 8, 14, 2],
    },
  },
}
