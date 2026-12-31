import type { TrackSet } from '../trackSet'

export const downtempo: TrackSet = {
  id: 'downtempo',
  genre: 'Downtempo',
  key: 'F',
  tempo: { start: 110, end: 114, boss: 116 },
  enemyLevel: 0.72,
  travel: [
    {
      name: 'organicDowntempo', subgenre: 'Organic downtempo', mode: 'dorian', swing: 0.14, mix: { volume: 0.88 },
      groove: {
        kick: [0, 10, 9, 15, 3],
        snare: [4, 12, 7, 14],
        hats: [14, 2, 10, 6, 5, 7, 12, 13, 0, 1],
        bass: [0, 6, 3, 8, 11, 14, 10, 12, 13, 4],
        hook: [0, 8, 2, 6, 4, 14, 12, 10],
      },
    },
    {
      name: 'bossaLounge', subgenre: 'Bossa lounge', mode: 'natural', swing: 0.06, mix: { volume: 0.9 },
      groove: {
        kick: [4, 12, 0, 3, 7, 8, 11, 15, 6, 10],
        snare: [8, 12, 15, 2, 9, 11, 14],
        hats: [2, 10, 6, 14, 5, 7, 13, 15, 0, 1],
        bass: [0, 8, 4, 12, 3, 11, 6, 14],
        hook: [12, 8, 6, 0, 2, 4],
      },
    },
    {
      name: 'brokenBeat', subgenre: 'Broken beat', mode: 'dorian', swing: 0.24, mix: { volume: 0.84 },
      groove: {
        kick: [0, 10, 7, 12, 2, 3],
        snare: [4, 14, 13, 9, 15, 6, 10, 11, 12],
        hats: [2, 6, 10, 14, 15, 7, 0, 1, 3, 5],
        bass: [0, 3, 6, 8, 10, 14, 7, 13, 1, 2],
        hook: [0, 6, 8, 12, 10, 14, 2, 4],
      },
    },
  ],
  boss: {
    name: 'tribalDowntempo', subgenre: 'Tribal downtempo', mode: 'phrygian', swing: 0.1, mix: { volume: 0.7 },
    groove: {
      kick: [0, 4, 8, 12, 7, 14],
      snare: [4, 12, 7, 14],
      hats: [10, 14, 6, 2, 15, 13, 5, 7, 3, 8],
      bass: [0, 12, 6, 2, 10, 7, 14, 8, 4, 5],
      hook: [0, 8, 6, 12, 4, 10, 14],
    },
  },
}
