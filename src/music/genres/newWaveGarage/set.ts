import type { TrackSet } from '../trackSet'

export const newWaveGarage: TrackSet = {
  id: 'newWaveGarage',
  genre: 'New-wave garage',
  key: 'F',
  tempo: { start: 136, end: 140, boss: 142 },
  enemyLevel: 0.68,
  travel: [
    {
      name: 'rhythmAndGarage', subgenre: 'Rhythm and garage', mode: 'natural', swing: 0.26, mix: { volume: 0.85 },
      groove: {
        kick: [0, 7, 10, 11],
        snare: [12, 4, 15, 14, 3, 13, 9],
        hats: [6, 14, 4, 12, 2, 11, 9, 15, 0, 3],
        bass: [7, 0, 11, 14, 6, 13, 2, 12, 3, 5],
        hook: [12, 6, 4, 14, 2, 0, 8, 10],
      },
    },
    {
      name: 'darkSwing', subgenre: 'Dark swing', mode: 'natural', swing: 0.28, mix: { volume: 0.85 },
      groove: {
        kick: [0, 11],
        snare: [12],
        hats: [15, 2, 10, 6, 13, 1, 5, 9, 12, 7],
        bass: [0, 8, 11, 12, 14],
        hook: [6, 8, 0, 12],
      },
    },
    {
      name: 'latinGarage', subgenre: 'Latin garage', mode: 'natural', swing: 0.22, mix: { volume: 0.75 },
      groove: {
        kick: [0, 6, 11, 3, 10],
        snare: [4, 12, 15, 14, 9],
        hats: [6, 2, 10, 14, 5, 15, 13, 9, 12, 11],
        bass: [0, 6, 10, 13, 3, 14, 4, 8, 11, 12],
        hook: [2, 6, 8, 12, 10, 14, 4, 0],
      },
    },
  ],
  boss: {
    name: 'breakstep', subgenre: 'Breakstep', mode: 'natural', swing: 0.22, mix: { volume: 0.62 },
    groove: {
      kick: [0, 10],
      snare: [4, 12, 15, 14, 11, 6, 3, 9, 10, 7],
      hats: [2, 6, 10, 0, 3, 5, 8, 13, 15, 14],
      bass: [0, 8, 10, 12, 5, 14, 1, 2, 3, 4],
      hook: [2, 6, 4, 0, 8, 12, 14, 10],
    },
  },
}
