import type { Passive } from '../../world/arsenalTypes'

export const windrunnerQuiver: Passive = {
  name: 'Windrunner Quiver', rune: 'ᚱ', colour: '#7cc8ff',
  introduction: 'Every weapon attacks one more time each bar.',
  maxLevel: 5,
  powers: { attacksPerBar: 1 },
}
