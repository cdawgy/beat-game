import type { Hero } from './hero'

export const wanderer: Hero = {
  id: 'wanderer',
  name: 'The Wanderer',
  epithet: 'Hammer of the road',
  description: 'Walks the road by night and answers every beat with a hammer.',
  bonus: { name: 'Sturdy', effect: 'Full health to start with, and room for mistakes.' },
  health: 100,
  pace: 1,
  startsWith: 'runicHammer',
  hoverSeconds: null,
}
