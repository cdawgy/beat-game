import type { TrackSet } from '../trackSet'

export const hiNrg: TrackSet = {
  id: 'hiNrg',
  genre: 'Hi-NRG',
  key: 'A',
  tempo: { start: 130, end: 134, boss: 136 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'sanFranciscoNrg', subgenre: 'San Francisco Hi-NRG', mode: 'dorian', swing: 0, mix: { volume: 0.68, pads: 0.75 },
      groove: {
        kick: [0, 4, 8, 12, 10],
        snare: [4, 12, 15, 14, 7, 8, 10, 11, 13],
        hats: [2, 6, 10, 14, 15, 13, 7, 12, 0, 1],
        bass: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12],
        hook: [12, 0, 8, 4, 6, 2, 14, 10],
      },
    },
    {
      name: 'londonNrg', subgenre: 'London Hi-NRG', mode: 'natural', swing: 0.04, mix: { volume: 0.72 },
      groove: {
        kick: [0, 4, 8, 12, 3, 6],
        snare: [4, 12, 14, 7, 9, 13, 15, 8, 10, 11],
        hats: [6, 14, 2, 10, 15, 7, 11, 0, 1, 3],
        bass: [0, 2, 4, 6, 8, 10, 12, 14, 1, 5],
        hook: [0, 12, 4, 6, 8, 10, 14, 2],
      },
    },
    {
      name: 'italoNrg', subgenre: 'Italo energy', mode: 'natural', swing: 0, mix: { volume: 0.7, pads: 0.75 },
      groove: {
        kick: [0, 4, 8, 12, 15, 3, 6],
        snare: [4, 12, 15, 14, 13, 7, 8, 10, 9, 11],
        hats: [2, 6, 10, 14, 15, 0, 3, 4, 7, 8],
        bass: [0, 3, 5, 8, 11, 13, 15, 1, 2, 6],
        hook: [0, 4, 8, 12, 2, 6, 1, 3, 5, 7],
      },
    },
  ],
  boss: {
    name: 'hardNrg', subgenre: 'Hard NRG', mode: 'harmonic', swing: 0, mix: { volume: 0.6, pads: 0.7 },
    groove: {
      kick: [0, 4, 8, 12, 14, 15, 2, 6],
      snare: [4, 12, 15, 14, 7, 13, 8, 10, 11, 9],
      hats: [2, 6, 10, 14, 0, 4, 8, 12, 13, 15],
      bass: [2, 3, 6, 7, 10, 11, 13, 14, 15, 1],
      hook: [0, 8, 12, 4, 10, 2, 6, 14],
    },
  },
}
