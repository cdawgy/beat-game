import type { TrackSet } from '../trackSet'

export const psytrance: TrackSet = {
  id: 'psytrance',
  genre: 'Psytrance',
  key: 'F sharp',
  tempo: { start: 150, end: 150, boss: 150 },
  enemyLevel: 0.8,
  travel: [
    {
      name: 'fullOn', subgenre: 'Full-on', mode: 'phrygianDominant', swing: 0, mix: { volume: 0.62, hook: 0.95, pads: 0.65, echo: 1.8, reverb: 1.3 },
      groove: {
        kick: [0, 8, 4, 12, 14],
        snare: [4, 12, 15, 14, 2, 7, 9],
        hats: [2, 6, 10, 14, 0, 8, 4, 12, 3, 7],
        bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
        hook: [0, 12, 8, 4, 6, 2, 10, 14, 3, 7],
      },
    },
    {
      name: 'progressivePsy', subgenre: 'Progressive psytrance', mode: 'phrygian', swing: 0, mix: { volume: 0.62, hook: 0.95, pads: 0.65, echo: 1.5 },
      groove: {
        kick: [0, 4, 8, 12, 14],
        snare: [4, 12, 14, 15, 2, 7, 9],
        hats: [14, 2, 6, 10, 8, 15, 13, 0, 4, 12],
        bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
        hook: [0, 8, 12, 4, 2, 6, 10, 14, 3, 7],
      },
    },
    {
      name: 'forestPsy', subgenre: 'Forest psytrance', mode: 'harmonic', swing: 0, mix: { volume: 0.6, hook: 0.95, pads: 0.6, echo: 1.4 },
      groove: {
        kick: [0, 4, 8, 12, 10, 15],
        snare: [4, 12, 15, 14, 7, 2, 9],
        hats: [2, 10, 15, 6, 14, 5, 0, 8, 4, 12],
        bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
        hook: [0, 8, 12, 4, 6, 2, 14, 10, 3, 7],
      },
    },
  ],
  boss: {
    name: 'hiTech', subgenre: 'Night psytrance', mode: 'phrygianDominant', swing: 0, mix: { volume: 0.55, hook: 0.95, pads: 0.6, echo: 1.5 },
    groove: {
      kick: [0, 4, 8, 12, 15, 10],
      snare: [4, 12, 14, 15, 10, 2, 7, 11, 9],
      hats: [2, 6, 10, 14, 15, 13, 0, 8, 4, 12],
      bass: [2, 6, 10, 14, 3, 7, 11, 15, 1, 5],
      hook: [0, 6, 12, 3, 4, 8, 10, 15, 9, 7],
    },
  },
}
