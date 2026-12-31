import type { TrackSet } from '../trackSet'

export const minimal: TrackSet = {
  id: 'minimal',
  genre: 'Minimal',
  key: 'G',
  tempo: { start: 126, end: 128, boss: 130 },
  enemyLevel: 0.62,
  travel: [
    { name: 'clickHouse', subgenre: 'Microhouse', mode: 'dorian', swing: 0.18, mix: { volume: 0.95 }, groove: { kick: [0, 4, 8, 12, 15], snare: [12, 4, 15, 7, 14], hats: [10, 2, 5, 13, 14, 3, 6, 15, 1, 7], bass: [13, 10, 0, 6, 7, 1, 2, 3, 4, 9], hook: [10, 6, 1, 4, 13, 0, 2, 5, 8, 3] } },
    { name: 'berlinPulse', subgenre: 'Berlin minimal', mode: 'natural', swing: 0.06, mix: { volume: 0.9 }, groove: { kick: [0, 4, 8, 12, 14], snare: [4, 12, 15, 14], hats: [2, 6, 10, 14, 5, 11, 15, 0, 1, 3], bass: [7, 14, 1, 3, 10, 11, 15, 2, 6, 9], hook: [0, 10, 6, 2, 13, 1, 3, 4, 5, 7] } },
    { name: 'phaseMallets', subgenre: 'Phase minimal', mode: 'dorian', swing: 0.1, mix: { volume: 0.95 }, groove: { kick: [0, 6, 10, 3, 14, 8], snare: [4, 12, 15], hats: [6, 14, 0, 3, 8, 11, 2, 10, 1, 4], bass: [0, 3, 6, 8, 10, 12, 2, 5, 11, 13], hook: [4, 8, 0, 12, 2, 14, 10, 6, 11, 5] } },
  ],
  boss: { name: 'clockwork', subgenre: 'Minimal techno', mode: 'phrygian', swing: 0, mix: { volume: 0.72 }, groove: { kick: [0, 4, 8, 12, 14, 15], snare: [12, 4, 14, 15, 9, 7, 13, 8, 10, 11], hats: [1, 5, 9, 13, 14, 2, 6, 10, 0, 4], bass: [2, 10, 14, 6, 1, 4, 5, 7, 9, 12], hook: [0, 12, 3, 4, 6, 8, 9, 1, 2, 5] } },
}
