import type { Hero } from './hero'

export const corrin: Hero = {
  id: 'corrin',
  name: 'Corrin',
  epithet: 'The Deep Diver',
  description: 'He went down to look for the bells and stayed down. Big, slow and hard to sink.',
  bonus: { name: 'Sea Legs', effect: 'Water never slows him, and standing in the shallows heals 1 health each second, unless the tide is stinging him.' },
  health: 125,
  pace: 0.92,
  startsWith: 'tidalHorn',
  hoverSeconds: null,
  seaLegs: { healPerSecond: 1 },
}
