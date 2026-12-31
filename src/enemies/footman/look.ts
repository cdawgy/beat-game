import type { Creature } from '../../scene/creatures/creature'
import { goblinBody, gold, ivory, wood } from '../../scene/creatures/models/goblinBody'
import { band, limb, rock, spike } from '../../scene/creatures/shapes'

const goblin = () => [
  ...goblinBody(),
  band(0.42, 0.06, gold, [0, 0.68, 0]),
  limb([0.66, 0.55, 0.25], [1, 1.45, 0.65], 0.09, 0.12, wood),
  rock(0.32, '#8a5a2b', [1.04, 1.58, 0.7], [1, 1.25, 1]),
  spike([1.15, 1.7, 0.75], [1.45, 1.95, 0.85], 0.08, ivory),
  spike([1, 1.75, 0.65], [0.95, 2.15, 0.6], 0.08, ivory),
]

export const look: Creature = { build: goblin, gait: { style: 'hop', height: 0.95 }, burst: { colour: '#ffb45a', glow: 0.6 } }
