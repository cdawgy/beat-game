import type { Hero } from './hero'

export const ysolde: Hero = {
  id: 'ysolde',
  name: 'Ysolde',
  epithet: 'The Red Thirst',
  description: 'Swallowed with her whole court, and the only one still hungry. Slim, quick and not to be offered a potion.',
  bonus: { name: 'Thirst', effect: 'Every 14 kills heal her 3 health, but potions give her half.' },
  health: 75,
  pace: 1.1,
  startsWith: 'serpentWhip',
  hoverSeconds: null,
  thirst: { kills: 14, heals: 3, potionShare: 0.5 },
}
