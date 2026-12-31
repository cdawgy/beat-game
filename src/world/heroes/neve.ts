import type { Hero } from './hero'

export const neve: Hero = {
  id: 'neve',
  name: 'Neve',
  epithet: 'The Quiet Winter',
  description: 'The Wind\'s lost daughter. She did not melt: she walked away from a grief colder than any winter.',
  bonus: { name: 'Cold Comfort', effect: 'When an enemy hurts her, everything near freezes for a bar. It comes back after 8 bars.' },
  health: 105,
  pace: 1,
  startsWith: 'frostOrb',
  hoverSeconds: null,
  coldComfort: { reach: 7, bars: 1, restBars: 8 },
}
