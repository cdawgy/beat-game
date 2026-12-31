import type { TrackSet } from '../trackSet'

export const midtempo: TrackSet = {
  id: 'midtempo',
  genre: 'Midtempo',
  key: 'E',
  tempo: { start: 104, end: 108, boss: 110 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'darkMidtempo', subgenre: 'Dark midtempo', mode: 'natural', swing: 0.06, mix: { volume: 0.68, pads: 0.75 },
      groove: {
        kick: [0, 8, 10, 3, 13, 14],
        snare: [4, 12, 15, 14, 6, 7, 9, 10, 13],
        hats: [2, 10, 6, 14, 12, 0, 4, 8, 7, 15],
        bass: [0, 14, 10, 1, 4, 6, 7, 11, 12, 13],
        hook: [6, 8, 0, 2, 10, 3, 12, 14, 4],
      },
    },
    {
      name: 'industrialMidtempo', subgenre: 'Industrial midtempo', mode: 'phrygian', swing: 0, mix: { volume: 0.66, pads: 0.75 },
      groove: {
        kick: [0, 4, 8, 12, 10, 15],
        snare: [12, 4, 14, 15, 7, 13, 8, 9, 11],
        hats: [14, 2, 6, 10, 13, 3, 7, 11, 15, 0],
        bass: [6, 2, 10, 14, 3, 7, 13, 0, 1, 9],
        hook: [0, 8, 4, 10, 2, 12, 6, 14],
      },
    },
    {
      name: 'glitchMidtempo', subgenre: 'Glitch midtempo', mode: 'dorian', swing: 0.16, mix: { volume: 0.66, pads: 0.75 },
      groove: {
        kick: [0, 10, 8, 3, 6, 13, 14, 2, 9],
        snare: [4, 12, 15, 14, 7, 6, 10, 9, 8, 13],
        hats: [14, 15, 9, 5, 12, 6, 7, 1, 2, 13],
        bass: [2, 0, 6, 7, 12, 10, 11, 15, 1, 4],
        hook: [4, 8, 12, 0, 2, 14, 10, 6],
      },
    },
  ],
  boss: {
    name: 'midtempoBass', subgenre: 'Midtempo bass', mode: 'phrygian', swing: 0.04, mix: { volume: 0.58, pads: 0.7 },
    groove: {
      kick: [0, 8, 14, 3, 11, 10, 4, 12, 15],
      snare: [4, 12, 14, 15, 9, 7, 8, 11, 13],
      hats: [14, 6, 2, 10, 15, 7, 13, 1, 5, 9],
      bass: [0, 10, 3, 8, 11, 13, 4, 2, 6, 5],
      hook: [8, 0, 6, 10, 4, 12, 2, 14, 3],
    },
  },
}
