import type { TrackSet } from '../trackSet'

export const ska: TrackSet = {
  id: 'ska',
  genre: 'Ska',
  key: 'D',
  tempo: { start: 160, end: 166, boss: 170 },
  enemyLevel: 0.69,
  travel: [
    {
      name: 'firstWave', subgenre: 'First-wave ska', mode: 'harmonic', swing: 0.3, mix: { volume: 0.85, pads: 0.65 },
      groove: {
        kick: [0, 8, 14, 4, 12],
        snare: [4, 12, 15, 14, 13],
        hats: [2, 6, 10, 14, 15, 0, 4, 8, 12, 3],
        bass: [0, 4, 8, 12],
        hook: [0, 8, 12, 4, 6, 14, 2, 10],
      },
    },
    {
      name: 'skaJazz', subgenre: 'Ska jazz', mode: 'harmonic', swing: 0.34, mix: { volume: 0.85, pads: 0.65 },
      groove: {
        kick: [0, 8, 6, 11, 14],
        snare: [4, 12, 15, 14, 7, 10, 2, 9, 13, 6],
        hats: [4, 12, 14, 6, 0, 8, 7, 15, 10, 2],
        bass: [0, 8, 12, 4, 6],
        hook: [8, 6, 4, 0, 12, 14, 2, 10],
      },
    },
    {
      name: 'twoTone', subgenre: 'Two-tone', mode: 'harmonic', swing: 0.08, mix: { volume: 0.75, pads: 0.65 },
      groove: {
        kick: [0, 8, 10, 6, 2],
        snare: [4, 12, 14, 15, 13],
        hats: [2, 6, 10, 14, 15, 0, 3, 4, 7, 8],
        bass: [0, 6, 3, 8, 11, 13, 14, 5, 1, 9],
        hook: [4, 0, 8, 12, 6, 10, 2],
      },
    },
  ],
  boss: {
    name: 'skacore', subgenre: 'Skacore', mode: 'harmonic', swing: 0, mix: { volume: 0.65, pads: 0.65 },
    groove: {
        kick: [0, 8, 10, 4, 12, 2, 14],
        snare: [12, 14, 4, 6, 15, 2, 10, 13, 7, 3],
        hats: [14, 0, 2, 4, 6, 8, 10, 12, 15, 1],
        bass: [0, 4, 6, 8, 12, 14, 1, 2, 3, 9],
        hook: [4, 0, 10, 14, 6, 8, 2, 12],
      },
  },
}
