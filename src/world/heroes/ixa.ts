import type { Hero } from './hero'

export const ixa: Hero = {
  id: 'ixa',
  name: 'Ixa',
  epithet: 'The Hawk of the Heights',
  description: "She hunted the King's messengers until he caught her in mid-leap.",
  bonus: { name: 'Opening Note', effect: 'The first hit on an enemy that is still unhurt does double damage.' },
  health: 85,
  pace: 1.12,
  startsWith: 'ravenFlock',
  hoverSeconds: null,
  openingNote: 2,
}
