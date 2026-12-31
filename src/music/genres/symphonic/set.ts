import type { TrackSet } from '../trackSet'

export const symphonic: TrackSet = {
  id: 'symphonic',
  genre: 'Symphonic',
  key: 'C',
  tempo: { start: 156, end: 170, boss: 174 },
  enemyLevel: 0.66,
  travel: [
    {
      name: 'symphonicTrance', subgenre: 'Symphonic trance', mode: 'natural', swing: 0, mix: { volume: 0.66 },
      groove: {
        kick: [0, 4, 8, 12, 14, 10],
        snare: [12, 4, 15, 14, 13, 9, 8, 10, 11],
        hats: [2, 6, 10, 14, 13, 15, 0, 1, 3, 4],
        bass: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13],
        hook: [0, 6, 12, 4, 8, 10, 14],
      },
    },
    {
      name: 'orchestralBreaks', subgenre: 'Orchestral breakbeat', mode: 'harmonic', swing: 0, mix: { volume: 0.66 },
      groove: {
        kick: [0, 2, 10, 8, 6, 11, 14, 9],
        snare: [4, 12, 15, 7, 14, 13, 9, 11, 1, 10],
        hats: [14, 2, 6, 10, 0, 15, 4, 8, 12, 13],
        bass: [0, 6, 12, 8, 3, 10, 14, 2],
        hook: [0, 12, 6, 8],
      },
    },
    {
      name: 'cinematicTechno', subgenre: 'Cinematic techno', mode: 'dorian', swing: 0, mix: { volume: 0.66 },
      groove: {
        kick: [0, 4, 8, 12, 14, 6, 15],
        snare: [12, 4, 14, 15, 7, 13, 8, 10],
        hats: [2, 6, 10, 14, 13, 15, 9, 0, 3, 4],
        bass: [0, 2, 4, 6, 9, 12, 14, 1, 5, 8],
        hook: [0, 6, 8, 2, 4, 12, 10],
      },
    },
  ],
  boss: {
      name: 'dawnAnthem', subgenre: 'Symphonic uplifting anthem', mode: 'dorian', swing: 0, mix: { volume: 0.58 },
      groove: {
        kick: [0, 4, 8, 12, 14, 11, 2, 6],
        snare: [12, 4, 15, 14, 13, 7, 9, 8, 10, 11],
        hats: [2, 6, 10, 14, 13, 15, 0, 1, 3, 4],
        bass: [1, 2, 3, 5, 6, 7, 9, 10, 11, 13],
        hook: [0, 12, 6, 8, 3, 4, 10],
      },
    },
}
