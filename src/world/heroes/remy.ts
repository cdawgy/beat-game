import type { Hero } from './hero'

export const remy: Hero = {
  id: 'remy',
  name: 'Remy',
  epithet: 'The Stand-In',
  description: 'He was told to wait in the wings and never go on. He does not think, he dares.',
  bonus: { name: 'Close Shave', effect: 'When a called attack lands close beside him and misses, he does half as much damage again for one bar.' },
  health: 75,
  pace: 1.08,
  startsWith: 'shadowTwin',
  hoverSeconds: null,
  closeShave: { reach: 2, bars: 1, damageGain: 1.5 },
}
