import type { Hero } from './hero'

export const brunna: Hero = {
  id: 'brunna',
  name: 'Brunna',
  epithet: 'The Runesmith',
  description: 'She cut the runes of the first bar, and was walled up for refusing to cut the last.',
  bonus: { name: 'Well Made', effect: 'Power-ups last half as long again.' },
  health: 135,
  pace: 0.9,
  startsWith: 'runeMines',
  hoverSeconds: null,
  powerShare: 1.5,
}
