import type { TrackSet } from '../trackSet'

export const techno: TrackSet = {
  id: 'techno',
  genre: 'Techno',
  key: 'E',
  tempo: { start: 146, end: 146, boss: 146 },
  enemyLevel: 0.8,
  travel: [
    {
      name: 'hypnoticTechno', subgenre: 'Hypnotic techno', mode: 'phrygian', swing: 0, mix: { volume: 0.62, hook: 0.95, pads: 0.6, echo: 1.8, reverb: 1.2 },
      groove: {
        kick: [0, 8, 4, 12, 14],
        snare: [4, 12, 15, 7],
        hats: [14, 2, 10, 6, 4, 8, 12, 0, 3, 9],
        bass: [0, 8, 4, 12, 3, 7, 11, 15, 1, 5],
        hook: [0, 4, 8, 10, 15, 3, 9, 2, 5, 13],
      },
    },
    {
      name: 'dubTechno', subgenre: 'Dub techno', mode: 'phrygian', swing: 0.06, mix: { volume: 0.64, hook: 0.95, pads: 0.75, echo: 2 },
      groove: {
        kick: [0, 4, 8, 12, 14],
        snare: [4, 12, 15],
        hats: [14, 6, 2, 10, 13, 15, 0, 12, 8, 4],
        bass: [0, 8, 4, 14, 12, 2, 10, 11, 13],
        hook: [0, 8, 12, 10, 2, 4, 6],
      },
    },
    {
      name: 'peakTechno', subgenre: 'Peak time techno', mode: 'phrygian', swing: 0, mix: { volume: 0.58, hook: 0.95, pads: 0.6 },
      groove: {
        kick: [0, 4, 8, 12, 15, 10],
        snare: [4, 12, 15, 14, 2, 7, 9],
        hats: [2, 6, 10, 14, 15, 13, 0, 8, 4, 12],
        bass: [0, 8, 4, 12, 2, 6, 10, 14, 3, 7],
        hook: [0, 12, 8, 4, 6, 2, 10, 14, 3, 7],
      },
    },
  ],
  boss: {
    name: 'hardTechno', subgenre: 'Hard techno', mode: 'phrygianDominant', swing: 0, mix: { volume: 0.55, hook: 1, pads: 0.6 },
    groove: {
      kick: [0, 4, 8, 12, 15, 6],
      snare: [4, 12, 15, 14, 2, 7, 9],
      hats: [2, 6, 10, 14, 15, 13, 0, 8, 4, 12],
      bass: [0, 8, 2, 6, 10, 14, 3, 11, 5, 13],
      hook: [0, 8, 4],
    },
  },
}
