import type { TrackSet } from '../trackSet'

export const tripHop: TrackSet = {
  id: 'tripHop',
  genre: 'Trip hop',
  key: 'D',
  tempo: { start: 100, end: 104, boss: 106 },
  enemyLevel: 0.72,
  travel: [
    {
      name: 'dustyBreak', subgenre: 'Dusty break', mode: 'natural', swing: 0.22, mix: { volume: 0.9 },
      groove: {
        kick: [0, 10, 11, 2, 3, 8],
        snare: [4, 12, 15, 7, 14, 6, 8, 9, 13, 10],
        hats: [2, 10, 6, 12, 14, 15, 4, 7, 0, 8],
        bass: [0, 8, 3, 11, 12, 7, 10, 6, 4, 13],
        hook: [0, 10, 6, 2, 3, 5, 8, 7, 13, 4],
      },
    },
    {
      name: 'dubTripHop', subgenre: 'Dub trip hop', mode: 'dorian', swing: 0.26, mix: { volume: 0.88 },
      groove: {
        kick: [0, 12, 14, 3],
        snare: [8, 6, 14, 11, 12, 15, 10, 13],
        hats: [2, 6, 10, 14, 8, 5, 15, 0, 1, 3],
        bass: [0, 12, 10, 2, 8, 4, 6, 3, 11, 14],
        hook: [4, 8, 0, 6, 14, 10, 12, 2],
      },
    },
    {
      name: 'noirTripHop', subgenre: 'Cinematic noir', mode: 'harmonic', swing: 0.14, mix: { volume: 0.86 },
      groove: {
        kick: [0, 2, 3, 6, 13],
        snare: [8, 13, 15, 14, 10, 6, 2, 5, 3, 4],
        hats: [6, 14, 10, 2, 4, 12, 7, 0, 8, 13],
        bass: [12, 0, 4, 8, 6, 10, 11, 14],
        hook: [8, 0, 4, 6, 2, 12, 3, 14, 10],
      },
    },
  ],
  boss: {
    name: 'darkTripHop', subgenre: 'Dark Bristol', mode: 'phrygian', swing: 0.18, mix: { volume: 0.7 },
    groove: {
      kick: [0, 2, 14, 10, 9, 11, 8, 15, 13],
      snare: [4, 12, 8, 15, 7, 10, 13, 14, 6],
      hats: [2, 10, 6, 14, 7, 12, 0, 3, 4, 8],
      bass: [0, 6, 3, 14, 8, 11, 5, 2, 10, 13],
      hook: [8, 0, 4, 12, 3, 6, 10, 14],
    },
  },
}
