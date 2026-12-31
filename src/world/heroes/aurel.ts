import type { Hero } from './hero'

export const aurel: Hero = {
  id: 'aurel',
  name: 'Aurel',
  epithet: 'Child of Dawn',
  description: 'A small child of gold who slept in the dark beside the cold fires, waiting for someone to come without a light.',
  bonus: { name: 'First Light', effect: 'Once in each run she rises again with half health, beside anything a Phoenix Feather does.' },
  health: 65,
  pace: 1.08,
  startsWith: 'sunLance',
  hoverSeconds: null,
  firstLight: 0.5,
}
