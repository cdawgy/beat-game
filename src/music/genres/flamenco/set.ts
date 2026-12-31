import type { TrackSet } from '../trackSet'

export const flamenco: TrackSet = {
  id: 'flamenco',
  genre: 'Flamenco',
  key: 'E',
  tempo: { start: 126, end: 132, boss: 136 },
  enemyLevel: 0.7,
  travel: [
    { name: 'rumbaFlamenca', subgenre: 'Rumba flamenca', mode: 'phrygian', swing: 0.08, mix: { volume: 0.82 }, groove: { kick: [0, 4, 8, 12, 14, 15, 3, 6], snare: [11, 3, 14, 6, 15, 12, 1, 9, 5, 13], hats: [2, 6, 10, 14, 15, 7, 11, 12, 13, 0], bass: [14, 0, 6, 3, 8, 11, 12, 13], hook: [0, 6, 7, 11, 2, 4, 8, 1, 9, 3] } },
    { name: 'tangosFlamencos', subgenre: 'Tangos flamencos', mode: 'phrygian', swing: 0.14, mix: { volume: 0.82 }, groove: { kick: [0, 8, 6, 14, 11, 3], snare: [12, 4, 8, 15, 14, 11, 6, 2, 13, 7], hats: [2, 10, 15, 7, 6, 14, 11, 12, 0, 8], bass: [6, 0, 10, 12, 14, 3, 11, 4, 2, 8], hook: [6, 10, 12, 11, 8, 4, 7, 0, 3, 5] } },
    { name: 'buleriaBreaks', subgenre: 'Bulerías breaks', mode: 'phrygian', swing: 0.1, mix: { volume: 0.76 }, groove: { kick: [0, 6, 14, 11, 8, 3, 5, 13], snare: [14, 4, 11, 8, 0, 9, 6, 12, 13, 15], hats: [0, 4, 8, 11, 14, 2, 6, 10, 13, 7], bass: [14, 0, 4, 8, 11, 6, 3, 7, 1, 2], hook: [4, 8, 0, 6, 11, 1, 3, 5, 12, 10] } },
  ],
  boss: { name: 'soleaStomp', subgenre: 'Soleá stomp', mode: 'phrygian', swing: 0.04, mix: { volume: 0.68 }, groove: { kick: [0, 4, 8, 14, 11, 12, 7, 15, 3, 6], snare: [14, 10, 7, 11, 12, 4, 3, 15, 9, 13], hats: [6, 12, 2, 14, 9, 11, 0, 4, 8, 3], bass: [0, 8, 11, 3, 6, 14, 2, 4, 10, 13], hook: [0, 6, 3, 8, 12, 10, 11, 14, 7, 2] } },
}
