import type { TrackSet } from '../trackSet'

export const eurodance: TrackSet = {
  id: 'eurodance',
  genre: 'Eurodance',
  key: 'D',
  tempo: { start: 138, end: 142, boss: 144 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'euroHouse', subgenre: 'Euro house', mode: 'natural', swing: 0, mix: { volume: 0.66, pads: 0.75 },
      groove: {
        kick: [0, 8, 4, 12],
        snare: [12, 4, 14, 15, 7, 13, 8, 10, 9, 11],
        hats: [2, 6, 10, 14, 15, 13, 1, 11, 12, 0],
        bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
        hook: [0, 8, 4, 6, 12, 2, 10, 14],
      },
    },
    {
      name: 'hipEuro', subgenre: 'Hip house eurodance', mode: 'dorian', swing: 0.14, mix: { volume: 0.7, pads: 0.75 },
      groove: {
        kick: [0, 8, 4, 12, 6, 11, 15, 10, 2, 3],
        snare: [4, 12, 15, 9, 10, 14, 7, 6, 13, 8],
        hats: [2, 10, 14, 6, 5, 15, 12, 7, 1, 9],
        bass: [6, 14, 10, 15, 12, 1, 2, 3, 9, 7],
        hook: [0, 12, 10, 6, 8, 4, 2],
      },
    },
    {
      name: 'euroReggae', subgenre: 'Euro reggae', mode: 'natural', swing: 0.1, mix: { volume: 0.76, pads: 0.75 },
      groove: {
        kick: [0, 8, 4, 12],
        snare: [4, 12],
        hats: [2, 10, 14, 6, 15, 0, 3, 4, 7, 8],
        bass: [6, 14, 2, 3, 8, 10, 11, 0, 4, 7],
        hook: [0, 6, 10, 14, 12, 2, 4, 8],
      },
    },
  ],
  boss: {
    name: 'euroNrg', subgenre: 'Euro NRG', mode: 'harmonic', swing: 0, mix: { volume: 0.6, pads: 0.7 },
    groove: {
      kick: [0, 4, 8, 12, 14, 15, 10, 13],
      snare: [4, 12, 15, 7, 14, 6, 8, 10, 13, 9],
      hats: [2, 6, 10, 14, 0, 4, 8, 12, 15, 7],
      bass: [2, 3, 6, 7, 10, 11, 14, 15, 1, 5],
      hook: [0, 12, 8, 4, 2, 6, 10, 14],
    },
  },
}
