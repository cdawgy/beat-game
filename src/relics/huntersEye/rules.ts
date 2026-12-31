import { achieve } from '../../profile/deedKinds'
import type { Passive } from '../../world/arsenalTypes'

export const huntersEye: Passive = {
  name: "Hunter's Eye", rune: 'ᛉ', colour: '#ffcf5c',
  introduction: 'Critical hits come more often and hit 20% harder.',
  maxLevel: 5,
  powers: { criticalChance: 0.02, criticalStrength: 0.4 },
  deed: achieve('grandRing', 'Slay 8 creatures with one ring.'),
}
