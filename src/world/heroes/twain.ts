import type { Hero } from './hero'

export const twain: Hero = {
  id: 'twain',
  name: 'Twain',
  epithet: 'The Unfinished',
  description: 'Half a hero in polished silver, the other half only drawn in light. The valley was still repeating them when you found them.',
  bonus: { name: 'Second Self', effect: 'Every fourth attack of each weapon happens twice.' },
  health: 90,
  pace: 1,
  startsWith: 'moonGlaive',
  hoverSeconds: null,
  secondSelf: { every: 4 },
}
