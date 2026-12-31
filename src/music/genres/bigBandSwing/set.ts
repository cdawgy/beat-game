import type { TrackSet } from '../trackSet'

export const bigBandSwing: TrackSet = {
  id: 'bigBandSwing',
  genre: 'Swing',
  key: 'C',
  tempo: { start: 156, end: 162, boss: 166 },
  enemyLevel: 0.7,
  travel: [
    { name: 'riffSwing', subgenre: 'Riff swing', mode: 'natural', swing: 0, mix: { volume: 0.85 }, groove: { kick: [0, 4, 8, 12, 2, 7, 11, 15], snare: [12, 4, 14, 15, 7, 13, 3, 11, 9, 10], hats: [4, 12, 8, 0, 15], bass: [0, 4, 8, 12], hook: [0, 4, 12] } },
    { name: 'hotClub', subgenre: 'Manouche swing', mode: 'natural', swing: 0, mix: { volume: 0.85 }, groove: { kick: [0, 8, 4, 12, 11], snare: [4, 12, 15, 11, 7, 10, 3, 14, 8, 1], hats: [4, 12, 0, 8], bass: [0, 8, 12, 4], hook: [8, 4, 0, 12] } },
    { name: 'lindyHop', subgenre: 'Lindy hop', mode: 'natural', swing: 0, mix: { volume: 0.8 }, groove: { kick: [8, 0, 4, 12, 15], snare: [12, 4, 15, 11, 13, 14, 7, 6, 3], hats: [4, 12, 0, 8], bass: [0, 4, 8, 12], hook: [4, 8, 0, 12] } },
  ],
  boss: { name: 'stomp', subgenre: 'Big-band stomp', mode: 'natural', swing: 0, mix: { volume: 0.7 }, groove: { kick: [0, 8, 4, 12, 3, 7, 11, 15], snare: [12, 4, 15, 7, 11, 3, 14, 13], hats: [4, 12, 0, 8], bass: [0, 4, 8, 12], hook: [0, 12, 4, 8] } },
}
