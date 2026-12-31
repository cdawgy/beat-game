import type { TrackSet } from '../trackSet'

export const synthwave: TrackSet = {
  id: 'synthwave',
  genre: 'Synthwave',
  key: 'F',
  tempo: { start: 110, end: 116, boss: 118 },
  enemyLevel: 0.7,
  travel: [
    { name: 'dreamwave', subgenre: 'Dreamwave', mode: 'natural', swing: 0, mix: { volume: 0.75 }, groove: { kick: [0, 8, 11], snare: [4, 12, 15], hats: [0, 4, 8, 12, 14, 2, 6, 10], bass: [2, 4, 6, 10, 12, 14], hook: [0, 8, 12, 6, 4, 10, 14] } },
    { name: 'outrun', subgenre: 'Outrun', mode: 'natural', swing: 0, mix: { volume: 0.7 }, groove: { kick: [0, 8, 14, 6, 10], snare: [4, 12, 15, 14], hats: [2, 6, 10, 14, 0, 4, 8, 12, 15], bass: [0, 2, 4, 6, 8, 10, 12, 14], hook: [0, 4, 8, 2, 12, 14, 10, 6] } },
    { name: 'spacewave', subgenre: 'Spacewave', mode: 'natural', swing: 0, mix: { volume: 0.75 }, groove: { kick: [0, 8, 10, 13], snare: [4, 12, 8], hats: [2, 6, 10, 14, 13, 3, 7, 11, 15], bass: [6, 14, 4, 12, 2, 3, 7, 10, 11, 15], hook: [0, 6, 4, 8, 12] } },
  ],
  boss: { name: 'darksynth', subgenre: 'Darksynth', mode: 'natural', swing: 0, mix: { volume: 0.62 }, groove: { kick: [0, 8, 3, 6, 11, 13, 14, 15], snare: [4, 12, 14, 15], hats: [6, 14, 0, 2, 4, 7, 8, 10, 12, 11], bass: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12], hook: [0, 8, 12, 4, 6] } },
}
