import type { Passive } from '../../world/arsenalTypes'

export const mirrorRune: Passive = {
  name: 'Mirror Rune', rune: 'ᛗ', colour: '#d9b3ff',
  introduction: 'Every weapon gets an extra on more of its attacks.',
  maxLevel: 5,
  powers: { mirroring: 1 },
}
