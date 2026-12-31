import type { Hero } from './hero'

export const orin: Hero = {
  id: 'orin',
  name: 'Orin',
  epithet: 'The Deserter',
  description: 'A gilded guard who would not shut the night out. The Seraph broke his wing and buried him for it.',
  bonus: { name: 'Stand Fast', effect: 'Stand still for one bar and he takes half damage until he moves.' },
  health: 140,
  pace: 0.9,
  startsWith: 'thunderSpear',
  hoverSeconds: null,
  standFast: { bars: 1, damageShare: 0.5 },
}
