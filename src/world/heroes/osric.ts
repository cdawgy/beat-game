import type { Hero } from './hero'

export const osric: Hero = {
  id: 'osric',
  name: 'Osric',
  epithet: 'The Song Keeper',
  description: 'He wrote down every song before the Collector came, and hid in the caves with the only copy.',
  bonus: { name: 'Well Read', effect: 'Every level gives him four cards to choose from, not three.' },
  health: 85,
  pace: 0.94,
  startsWith: 'boneFlute',
  hoverSeconds: null,
  cards: 4,
}
