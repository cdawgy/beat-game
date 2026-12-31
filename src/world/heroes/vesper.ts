import type { Hero } from './hero'

export const vesper: Hero = {
  id: 'vesper',
  name: 'Vesper',
  epithet: 'The Unbound',
  description: 'A wraith the Lich kept in chains. Quick and frail, with a lantern for the souls of the slain.',
  bonus: { name: 'Weightless', effect: 'Floats over water without slowing. Deep water holds her for 3 seconds, then it hurts.' },
  health: 70,
  pace: 1.15,
  startsWith: 'soulLantern',
  hoverSeconds: 3,
}
