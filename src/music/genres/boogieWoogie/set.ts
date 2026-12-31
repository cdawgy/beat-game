import type { TrackSet } from '../trackSet'

export const boogieWoogie: TrackSet = {
  id: 'boogieWoogie',
  genre: 'Boogie-woogie',
  key: 'G',
  tempo: { start: 142, end: 148, boss: 152 },
  enemyLevel: 0.7,
  travel: [
    { name: 'barrelhouse', subgenre: 'Barrelhouse', mode: 'dorian', swing: 0.33, mix: { volume: 0.85 }, groove: { kick: [0, 8, 4, 12, 11, 14], snare: [12, 4, 14, 15, 7, 9, 13], hats: [0, 4, 8, 12, 2, 6, 10, 14], bass: [0, 4, 8, 12], hook: [8, 0, 12, 4] } },
    { name: 'honkyTonk', subgenre: 'Honky-tonk boogie', mode: 'dorian', swing: 0.33, mix: { volume: 0.85 }, groove: { kick: [0, 8, 6, 11], snare: [12, 4, 14, 7, 15, 13, 6, 8], hats: [0, 4, 8, 12, 2, 6, 10, 14], bass: [0, 8, 12, 4], hook: [8, 12, 0, 4, 11] } },
    { name: 'jumpBlues', subgenre: 'Jump blues', mode: 'dorian', swing: 0.33, mix: { volume: 0.8 }, groove: { kick: [0, 8, 4, 12, 14], snare: [12, 4, 15, 14, 11, 9, 10, 13], hats: [4, 12, 0, 8], bass: [0, 8, 12, 4], hook: [4, 0, 12, 8] } },
  ],
  boss: { name: 'locomotive', subgenre: 'Locomotive boogie', mode: 'dorian', swing: 0.33, mix: { volume: 0.7 }, groove: { kick: [0, 4, 8, 12, 11], snare: [12, 14, 4, 6, 1, 9, 15, 3, 11, 13], hats: [0, 8, 4, 12], bass: [0, 4, 8, 12], hook: [0, 12, 4, 8] } },
}
