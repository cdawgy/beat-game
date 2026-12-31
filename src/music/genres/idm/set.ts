import type { TrackSet } from '../trackSet'

export const idm: TrackSet = {
  id: 'idm',
  genre: 'IDM',
  key: 'F sharp',
  tempo: { start: 118, end: 124, boss: 128 },
  enemyLevel: 0.66,
  travel: [
    {
      name: 'braindance', subgenre: 'Braindance', mode: 'dorian', swing: 0.04, mix: { volume: 0.78 },
      groove: {
        kick: [0, 10, 2, 6, 8, 9, 3, 11, 14, 1],
        snare: [4, 12, 15, 14, 13, 5, 7, 10, 6, 8],
        hats: [8, 4, 0, 12, 10, 15, 14, 2, 1, 13],
        bass: [0, 8, 14, 5, 4, 1, 2, 6, 11, 13],
        hook: [0, 12, 6, 8, 14, 2, 10, 4, 15, 3],
      },
    },
    {
      name: 'clicksAndCuts', subgenre: 'Clicks and cuts', mode: 'natural', swing: 0.1, mix: { volume: 0.92 },
      groove: {
        kick: [0, 4, 2, 9, 11, 3],
        snare: [5, 7, 8, 13, 2, 1, 12, 15, 4, 14],
        hats: [6, 15, 12, 4, 2, 3, 9, 14, 1, 13],
        bass: [10, 2, 12, 0, 13, 8],
        hook: [2, 0, 12, 10, 8, 6, 14, 4, 5, 7],
      },
    },
    {
      name: 'ambientTechno', subgenre: 'Ambient techno', mode: 'natural', swing: 0, mix: { volume: 0.86 },
      groove: {
        kick: [0, 10, 8, 3, 2, 9, 1, 11, 7],
        snare: [6, 4, 12, 14, 13, 15, 8, 5, 11, 2],
        hats: [6, 2, 10, 14, 12, 13, 0, 4, 8, 11],
        bass: [14, 0, 10, 6, 3, 2, 8, 11, 15, 12],
        hook: [0, 6, 12, 10, 2, 14, 8, 4, 15, 3],
      },
    },
  ],
  boss: {
    name: 'drillAndBass', subgenre: 'Drill and bass', mode: 'phrygian', swing: 0, mix: { volume: 0.66 },
    groove: {
      kick: [0, 2, 10, 8, 3, 7, 9, 1, 4, 6],
      snare: [4, 12, 14, 15, 13, 10, 5, 7, 9, 6],
      hats: [0, 12, 8, 4, 10, 6, 2, 14, 3, 9],
      bass: [0, 6, 8, 14, 2, 11, 12, 5, 9, 3],
      hook: [0, 12, 8, 6, 4, 14, 1, 3, 9, 11],
    },
  },
}
