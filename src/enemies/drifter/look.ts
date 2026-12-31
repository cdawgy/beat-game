import type { Creature } from '../../scene/creatures/creature'
import { bothSides } from '../../scene/creatures/parts'
import { eyes, limb, mirror, orb, sheet, spike } from '../../scene/creatures/shapes'

const feather = '#2c2a40'
const darkFeather = '#1c1a2a'
const wingFeather = '#454064'
const beak = '#c8a860'

const birdWing = (side: number) => [
  sheet([mirror(side, [0.22, 1, 0.1]), mirror(side, [0.9, 1.2, 0.3]), mirror(side, [1.8, 1.08, -0.3]), mirror(side, [1.25, 1.02, -0.35]), mirror(side, [1.25, 1, -0.7]), mirror(side, [0.75, 0.99, -0.5]), mirror(side, [0.25, 0.97, -0.4])], wingFeather),
  limb(mirror(side, [0.22, 1.02, 0.1]), mirror(side, [0.9, 1.23, 0.31]), 0.1, 0.07, feather),
  limb(mirror(side, [0.9, 1.23, 0.31]), mirror(side, [1.8, 1.1, -0.3]), 0.07, 0.02, feather),
]

const darkBird = () => [
  orb(0.34, feather, [0, 0.95, -0.05], [0.95, 0.95, 1.5]),
  orb(0.26, darkFeather, [0, 1.18, 0.45]),
  spike([0, 1.16, 0.62], [0, 1.05, 1.05], 0.1, beak),
  ...eyes('#fff0b0', 0.13, 1.26, 0.65, 0.1, 2.6),
  sheet([[0, 0.95, -0.4], [-0.36, 0.95, -1.1], [0, 0.95, -0.95], [0.36, 0.95, -1.1]], wingFeather),
  ...bothSides(birdWing),
]

export const look: Creature = { build: darkBird, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.3, floor: 0.6, strength: 1.1 }, burst: { colour: '#b0a8d8', glow: 0.8 } }
