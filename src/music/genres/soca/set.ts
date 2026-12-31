import type { TrackSet } from '../trackSet'

export const soca: TrackSet = {
  id: 'soca',
  genre: 'Soca',
  key: 'C',
  tempo: { start: 146, end: 152, boss: 156 },
  enemyLevel: 0.69,
  travel: [
    {
      name: 'calypso', subgenre: 'Calypso', mode: 'natural', swing: 0.1, mix: { volume: 0.85 },
      groove: {
        kick: [0, 4, 8, 12],
        snare: [3, 6, 14, 11, 15],
        hats: [6, 10, 2, 14, 0, 3, 12, 1, 4, 5],
        bass: [0, 6, 8, 12, 2, 3, 4, 10, 11, 14],
        hook: [0, 12, 4, 2, 6, 8, 10, 14],
      },
    },
    {
      name: 'groovySoca', subgenre: 'Groovy soca', mode: 'natural', swing: 0.04, mix: { volume: 0.75 },
      groove: {
        kick: [0, 4, 8, 12, 15],
        snare: [3, 6, 14, 11, 12, 4, 13, 15],
        hats: [2, 6, 10, 14, 7, 15, 0, 3, 4, 8],
        bass: [6, 0, 3, 8, 11, 14, 12, 4, 10, 13],
        hook: [6, 0, 12, 8, 14, 2, 10],
      },
    },
    {
      name: 'chutneySoca', subgenre: 'Chutney soca', mode: 'natural', swing: 0.08, mix: { volume: 0.75 },
      groove: {
        kick: [0, 4, 8, 12, 10],
        snare: [14, 3, 6, 11, 15],
        hats: [15, 2, 6, 10, 14, 0, 4, 8, 12, 3],
        bass: [3, 6, 11, 14, 0, 8, 2, 10, 1, 4],
        hook: [4, 6, 0, 8, 2, 12, 10, 14],
      },
    },
  ],
  boss: {
    name: 'powerSoca', subgenre: 'Power soca', mode: 'natural', swing: 0, mix: { volume: 0.65 },
    groove: {
        kick: [0, 4, 8, 12, 14, 15],
        snare: [14, 3, 6, 11, 2, 10, 13, 15, 12, 9],
        hats: [2, 10, 14, 6, 13, 5, 8, 15, 0, 3],
        bass: [14, 0, 6, 10, 2, 5, 8, 13, 12, 3],
        hook: [8, 12, 4, 0, 2, 14, 6, 10],
      },
  },
}
