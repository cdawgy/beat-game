import type { TrackSet } from '../trackSet'

export const industrial: TrackSet = {
  id: 'industrial',
  genre: 'Industrial',
  key: 'E',
  tempo: { start: 138, end: 142, boss: 144 },
  enemyLevel: 0.7,
  travel: [
    { name: 'factoryFloor', subgenre: 'Classic industrial', mode: 'phrygian', swing: 0.06, mix: { volume: 0.68 }, groove: { kick: [0, 8, 6, 14, 3, 10, 13, 15, 4, 12], snare: [4, 12, 14, 15, 7, 13, 8, 10], hats: [6, 10, 2, 14, 13, 15, 0, 3, 9, 7], bass: [0, 6, 8, 14, 3, 10, 1, 4, 12, 2], hook: [0, 6, 8, 1, 3, 4, 9, 11, 12] } },
    { name: 'ironMarch', subgenre: 'Martial industrial', mode: 'natural', swing: 0, mix: { volume: 0.72 }, groove: { kick: [0, 8, 6, 14, 4, 12], snare: [4, 12, 14, 15, 11, 7, 13, 10, 2, 3], hats: [6, 14, 0, 4, 8, 12, 2, 3, 7, 10], bass: [0, 8, 12, 6, 14, 2, 3, 11, 4, 7], hook: [0, 4, 2, 7, 12, 8, 3, 14] } },
    { name: 'slagTechno', subgenre: 'Industrial techno', mode: 'phrygian', swing: 0.08, mix: { volume: 0.64 }, groove: { kick: [0, 4, 8, 12, 14, 15, 2, 6, 10, 13], snare: [4, 12, 15, 8, 10, 13, 14], hats: [10, 2, 7, 15, 6, 14, 13, 1, 4, 5], bass: [3, 6, 11, 14, 2, 7, 10, 13, 15, 0], hook: [0, 10, 12, 2, 3, 5, 6, 7, 14] } },
  ],
  boss: { name: 'thePress', subgenre: 'Power noise', mode: 'phrygian', swing: 0, mix: { volume: 0.56 }, groove: { kick: [0, 3, 6, 8, 11, 14, 15, 9, 5, 13], snare: [4, 12, 14, 15, 7, 9, 11, 13, 5, 6], hats: [2, 6, 10, 14, 0, 1, 4, 7, 13, 9], bass: [0, 3, 14, 6, 8, 9, 11, 13, 1, 5], hook: [0, 3, 6, 8, 11, 14] } },
}
