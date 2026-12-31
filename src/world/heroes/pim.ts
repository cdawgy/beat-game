import type { Hero } from './hero'

export const pim: Hero = {
  id: 'pim',
  name: 'Pim',
  epithet: 'The Last Jester',
  description: 'The only one at court who told the king no, and laughed about it. Small, bent and very hard to hit twice.',
  bonus: { name: "Fool's Luck", effect: 'Gold is worth half as much again, and critical hits come 8% more often.' },
  health: 90,
  pace: 1.05,
  startsWith: 'starfall',
  hoverSeconds: null,
  goldShare: 1.5,
  criticalChance: 0.08,
}
