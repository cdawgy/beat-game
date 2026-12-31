import type { Hero } from './hero'

export const oda: Hero = {
  id: 'oda',
  name: 'Oda',
  epithet: 'The Seed Keeper',
  description: 'She walked ahead of the hunger for forty years, and picked up one seed of everything it was about to eat.',
  bonus: { name: 'Ripening', effect: 'A gem that lies on the ground for 4 bars is worth half as much again.' },
  health: 125,
  pace: 0.95,
  startsWith: 'graspingRoots',
  hoverSeconds: null,
  ripening: { bars: 4, gain: 0.5 },
}
