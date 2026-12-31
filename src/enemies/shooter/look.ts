import type { Creature } from '../../scene/creatures/creature'
import { blue, goblinBody, goblinSkin, gold, ivory } from '../../scene/creatures/models/goblinBody'
import { cone, part } from '../../scene/creatures/parts'
import { block, limb, orb, rock } from '../../scene/creatures/shapes'

const slinger = () => [
  ...goblinBody('#355f9e'),
  part(cone(0.52, 0.85, 6), blue, { at: [0, 1.95, -0.12], turn: [-0.4, 0, 0] }),
  orb(0.12, gold, [0, 2.3, -0.4], [1, 1, 1], 1.4),
  limb([0.4, 1, 0], [0.75, 1.9, -0.1], 0.11, 0.1, goblinSkin),
  limb([0.75, 1.9, -0.1], [1.25, 2.35, 0.1], 0.035, 0.035, ivory),
  limb([1.25, 2.35, 0.1], [0.65, 2.75, 0.45], 0.035, 0.035, ivory),
  rock(0.26, '#c9d2e0', [0.65, 2.75, 0.45], [1, 1, 1], 1.3),
  rock(0.34, '#a8702f', [-0.55, 0.75, -0.15]),
  block([0.12, 1.1, 0.12], '#d9a65a', [-0.18, 0.98, 0.34], [0, 0, 0.75]),
  rock(0.13, '#c9d2e0', [-0.6, 1.08, -0.1]),
]

export const look: Creature = { build: slinger, gait: { style: 'hop', height: 0.35 }, burst: { colour: '#8ad7ff', glow: 0.7 } }
