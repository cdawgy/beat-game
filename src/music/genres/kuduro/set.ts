import type { TrackSet } from '../trackSet'

export const kuduro: TrackSet = {
  id: 'kuduro',
  genre: 'Kuduro',
  key: 'D',
  tempo: { start: 140, end: 146, boss: 150 },
  enemyLevel: 0.68,
  travel: [
    { name: 'classicKuduro', subgenre: 'Classic kuduro', mode: 'harmonic', swing: 0.04, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 15], snare: [11, 14, 3, 6, 12, 15, 4, 13, 10, 8], hats: [15, 0, 2, 4, 6, 8, 10, 12, 14, 3], bass: [6, 14, 3, 10, 0, 2, 11, 12, 8, 1], hook: [8, 4, 0, 12, 2, 10, 6, 14] } },
    { name: 'batida', subgenre: 'Batida', mode: 'harmonic', swing: 0.08, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 11, 15], snare: [3, 6, 11, 14, 9, 15], hats: [0, 3, 6, 8, 11, 14, 2, 4, 7, 10], bass: [0, 3, 8, 11, 14, 1, 6, 9, 2, 4], hook: [14, 8, 0, 10, 11, 12, 3, 6, 2, 5] } },
    { name: 'tarraxinha', subgenre: 'Tarraxinha', mode: 'harmonic', swing: 0.06, mix: { volume: 0.85 }, groove: { kick: [0, 8, 6, 13, 14, 11], snare: [6, 12, 14, 15, 4, 10], hats: [10, 14, 0, 4, 8, 12, 2, 6, 15], bass: [0, 6, 12, 14, 3, 4, 10, 13, 8], hook: [8, 0, 12, 4, 3, 10, 14] } },
  ],
  boss: { name: 'progressiveKuduro', subgenre: 'Progressive kuduro', mode: 'harmonic', swing: 0, mix: { volume: 0.65 }, groove: { kick: [0, 4, 8, 12, 14, 15, 7, 3, 6, 13], snare: [11, 14, 3, 6, 15, 10, 9, 13, 8, 12], hats: [3, 7, 11, 15, 14, 0, 2, 4, 6, 8], bass: [0, 8, 5, 6, 10, 13, 14, 1, 2, 3], hook: [0, 8, 6, 12, 10, 4, 2, 14] } },
}
