import type { Hero } from './hero'

export const tansy: Hero = {
  id: 'tansy',
  name: 'Tansy',
  epithet: 'The Last Dance',
  description: 'The one guest who never stopped, because she feared what she would remember if she did.',
  bonus: { name: 'Never Still', effect: 'Each bar she keeps moving adds 4% damage, up to 32%. Standing still for a beat takes it all away.' },
  health: 90,
  pace: 1.08,
  startsWith: 'moonblade',
  hoverSeconds: null,
  neverStill: { damagePerBar: 0.04, mostBars: 8 },
}
