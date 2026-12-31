import type { TrackSet } from '../trackSet'

export const witchHouse: TrackSet = {
  id: 'witchHouse',
  genre: 'Witch house',
  key: 'D',
  tempo: { start: 104, end: 110, boss: 112 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'graveDrag', subgenre: 'Drag', mode: 'natural', swing: 0.14, mix: { volume: 0.74 },
      groove: {
        kick: [0, 6, 13, 10, 3, 7, 12, 2],
        snare: [8, 15, 13, 12, 14, 10],
        hats: [14, 15, 6, 2, 10, 12, 13, 0, 1, 3],
        bass: [0, 12, 6, 10],
        hook: [0, 8, 4, 12, 10, 6],
      },
    },
    {
      name: 'hauntedTrap', subgenre: 'Haunted trap', mode: 'harmonic', swing: 0.08, mix: { volume: 0.76 },
      groove: {
        kick: [0, 10, 7, 3, 6, 9, 11, 14, 13],
        snare: [8, 14, 11, 12, 15, 10, 13],
        hats: [2, 14, 12, 6, 10, 4, 8, 0, 15, 13],
        bass: [0, 10, 3, 12, 13, 7],
        hook: [0, 12, 4, 6, 8, 2],
      },
    },
    {
      name: 'ritualDrone', subgenre: 'Ritual drone', mode: 'phrygian', swing: 0.1, mix: { volume: 0.68 },
      groove: {
        kick: [0, 8, 6, 14],
        snare: [8, 14, 10],
        hats: [15, 14, 4, 12, 6, 11, 7, 0, 3, 8],
        bass: [0, 8, 6, 4, 12, 3, 11, 14],
        hook: [0, 8, 12, 6, 4],
      },
    },
  ],
  boss: {
      name: 'screwedCathedral', subgenre: 'Chopped and screwed', mode: 'phrygian', swing: 0.12, mix: { volume: 0.6 },
      groove: {
        kick: [0, 6, 14, 10, 13, 1, 3, 7, 11, 12],
        snare: [8, 14, 15, 13, 2, 6, 12, 4, 10],
        hats: [14, 2, 15, 10, 6, 9, 12, 13, 7, 4],
        bass: [0, 6, 12, 10, 3, 2, 13, 14],
        hook: [0, 8, 12, 4, 6, 14, 10, 2],
      },
    },
}
