import type { TrackSet } from '../trackSet'

export const electroclash: TrackSet = {
  id: 'electroclash',
  genre: 'Electroclash',
  key: 'C',
  tempo: { start: 126, end: 130, boss: 132 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'newWave', subgenre: 'New wave electro', mode: 'natural', swing: 0, mix: { volume: 0.74 },
      groove: {
        kick: [0, 8, 10, 2, 11, 15],
        snare: [4, 12, 15, 13, 14, 6, 10],
        hats: [2, 14, 6, 15, 12, 0, 4, 8, 10, 9],
        bass: [0, 2, 6, 8, 10, 14, 4, 5, 12, 1],
        hook: [0, 12, 6, 8, 10, 2, 4, 15, 3, 9],
      },
    },
    {
      name: 'italoClash', subgenre: 'Italo clash', mode: 'dorian', swing: 0, mix: { volume: 0.72 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [12, 4, 15, 14, 13, 10, 8, 11],
        hats: [6, 14, 2, 10, 15, 0, 8, 3, 11, 4],
        bass: [0, 4, 6, 10, 12, 14, 2, 8, 13, 15],
        hook: [0, 6, 4, 10, 12, 8, 14, 3, 9, 15],
      },
    },
    {
      name: 'synthPunk', subgenre: 'Synth-punk', mode: 'phrygian', swing: 0, mix: { volume: 0.62 },
      groove: {
        kick: [0, 10, 8, 2, 3, 6, 7],
        snare: [4, 12, 14, 15, 13, 8, 9, 10, 11, 0],
        hats: [0, 4, 8, 12, 14, 10, 2, 6, 15],
        bass: [0, 4, 6, 12, 14, 2, 8, 9, 10, 1],
        hook: [0, 4, 12, 6, 8, 10, 2, 14],
      },
    },
  ],
  boss: {
    name: 'bodyMusic', subgenre: 'EBM clash', mode: 'harmonic', swing: 0, mix: { volume: 0.6 },
    groove: {
      kick: [0, 8, 14, 10, 2, 3, 7, 11, 15, 4],
      snare: [4, 12, 14, 13, 15, 8, 10, 11],
      hats: [14, 15, 0, 2, 3, 7, 8, 11, 6, 10],
      bass: [0, 2, 6, 8, 10, 14, 3, 4, 5, 11],
      hook: [4, 0, 6, 12, 8, 10, 7, 3, 15, 14],
    },
  },
}
