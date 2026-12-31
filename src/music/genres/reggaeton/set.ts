import type { TrackSet } from '../trackSet'

export const reggaeton: TrackSet = {
  id: 'reggaeton',
  genre: 'Reggaeton',
  key: 'F sharp',
  tempo: { start: 110, end: 116, boss: 120 },
  enemyLevel: 0.7,
  travel: [
    { name: 'oldSchoolPerreo', subgenre: 'Old-school perreo', mode: 'phrygian', swing: 0.04, mix: { volume: 0.8 }, groove: { kick: [0, 4, 8, 12, 14], snare: [14, 3, 6, 11, 15, 9, 13, 1, 5], hats: [14, 2, 10, 0, 4, 6, 8, 12, 15, 13], bass: [0, 12, 14, 10], hook: [4, 6, 8, 12, 0, 2, 10, 14] } },
    { name: 'romantico', subgenre: 'Romantic reggaeton', mode: 'phrygian', swing: 0.08, mix: { volume: 0.9 }, groove: { kick: [0, 4, 8, 12, 15], snare: [3, 11, 14, 6, 15], hats: [14, 2, 6, 10, 4, 12, 0, 1, 3, 5], bass: [0, 8, 6, 3, 12, 14, 11, 4], hook: [4, 0, 6, 8, 12, 10, 2, 14] } },
    { name: 'neoperreo', subgenre: 'Neoperreo', mode: 'phrygian', swing: 0.02, mix: { volume: 0.75 }, groove: { kick: [0, 4, 8, 12, 13, 6], snare: [14, 11, 3, 6, 15, 12, 13, 9, 1], hats: [14, 2, 10, 0, 3, 6, 8, 11, 12, 15], bass: [3, 5, 13, 14, 0, 2, 6, 10, 11, 1], hook: [0, 2, 14, 4, 8, 10, 12, 6] } },
  ],
  boss: { name: 'dembow', subgenre: 'Dominican dembow', mode: 'phrygian', swing: 0.02, mix: { volume: 0.65 }, groove: { kick: [0, 4, 8, 12, 2, 6, 10, 13, 14, 15], snare: [14, 3, 6, 11, 12, 4, 8, 10, 13, 15], hats: [0, 2, 4, 6, 8, 10, 12, 14, 15, 3], bass: [0, 8, 11, 3, 13, 14, 1, 5, 6, 7], hook: [6, 12, 0, 4, 10, 14, 2, 8] } },
}
