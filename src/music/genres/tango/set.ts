import type { TrackSet } from '../trackSet'

export const tango: TrackSet = {
  id: 'tango',
  genre: 'Tango',
  key: 'D',
  tempo: { start: 118, end: 124, boss: 126 },
  enemyLevel: 0.7,
  travel: [
    { name: 'electroTango', subgenre: 'Electrotango', mode: 'harmonic', swing: 0.06, mix: { volume: 0.86, hook: 0.95 }, groove: { kick: [0, 4, 8, 12, 14, 3, 6], snare: [12, 4, 10, 14, 15, 7, 8, 13], hats: [6, 14, 2, 10, 15, 12, 3, 4, 11, 0], bass: [0, 8, 12, 4, 1, 6, 13, 14, 15], hook: [0, 4, 3, 2, 6, 12, 14, 8, 13, 10] } },
    { name: 'milongaElectronica', subgenre: 'Electronic milonga', mode: 'harmonic', swing: 0.04, mix: { volume: 0.78 }, groove: { kick: [0, 4, 3, 6, 8, 11, 12, 14, 13], snare: [12, 4, 14, 15, 7, 10, 11, 9, 8, 1], hats: [6, 14, 2, 10, 4, 12, 11, 3, 0, 8], bass: [0, 3, 6, 8, 11, 14, 4, 12, 2, 10], hook: [8, 0, 6, 3, 2, 11, 1, 4, 5, 7] } },
    { name: 'nuevoTango', subgenre: 'Nuevo tango', mode: 'harmonic', swing: 0.1, mix: { volume: 0.82, hook: 0.95 }, groove: { kick: [0, 6, 3, 11, 14, 8, 10, 12], snare: [12, 4, 14, 15, 9, 10, 7, 11, 8, 6], hats: [6, 14, 3, 8, 2, 12, 0, 11, 4, 7], bass: [0, 6, 12, 3, 9, 14, 15], hook: [0, 6, 3, 12, 8, 14, 11, 9, 13, 15] } },
  ],
  boss: { name: 'tangoOrquesta', subgenre: 'Electro tango orquesta', mode: 'harmonic', swing: 0.02, mix: { volume: 0.7 }, groove: { kick: [0, 8, 4, 12, 3, 6, 11, 14], snare: [12, 4, 7, 15, 14, 11, 9, 8, 10, 13], hats: [2, 10, 14, 6, 13, 0, 8, 5, 7, 15], bass: [0, 8, 4, 14, 12, 6, 1, 2, 3, 9], hook: [8, 0, 3, 2, 10, 11, 5, 6, 14, 9] } },
}
