import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const copper = '#e08a50'
const copperDark = '#96502e'
const anvil = '#6a7694'
const anvilTop = '#a4b4d4'
const blue = '#40c0ff'
const apron = '#4a2c24'
const beard = '#e8f6ff'

const starSmith = () => [
  block([1.6, 0.7, 1.2], anvil, [0, 2.5, 0]),
  ...joint('anvil', [
    block([3.2, 1.1, 1.6], anvil, [0, 3.5, 0.1]),
    block([3.5, 0.28, 1.8], anvilTop, [0, 4.18, 0.1]),
    part(cone(0.55, 1.5, 6), anvilTop, { at: [-2.45, 3.9, 0.1], turn: [0, 0, Math.PI / 2] }),
    orb(0.46, blue, [0, 3.5, 0.95], [1, 1, 0.6], 3),
    ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.5, 3.5 + Math.cos(angle) * 0.5, 1], [Math.sin(angle) * 1.1, 3.5 + Math.cos(angle) * 1.1, 1], 0.13, blue, 2.4)),
  ]),
  ...joint('head', [
    orb(0.62, copper, [0, 4.85, 0.25]),
    block([1, 0.34, 0.5], copperDark, [0, 5.15, 0.55]),
    part(tube(0.45, 0.68, 0.5, 8), apron, { at: [0, 5.45, 0.2] }),
    band(0.52, 0.09, copper, [0, 5.3, 0.2], 1.3),
  ]),
  ...joint('beard', [part(cone(0.7, 1.4, 6), beard, { at: [0, 4.15, 0.9], turn: [Math.PI, 0, 0], glow: 1.1 })]),
  block([1.5, 1.5, 0.18], apron, [0, 1.6, 0.68]),
  block([2, 0.28, 1.35], copperDark, [0, 2.15, 0]),
  ...bothSides((side) => [
    ...joint('head', [block([0.24, 0.14, 0.1], blue, mirror(side, [0.24, 4.95, 0.84]), [0, 0, side * 0.3], 3.4)]),
    ...joint('legs', [
      limb(mirror(side, [0.6, 2.2, 0]), mirror(side, [0.85, 0.35, 0.1]), 0.45, 0.34, anvil),
      block([0.9, 0.45, 1.15], copperDark, mirror(side, [0.9, 0.22, 0.25])),
    ]),
    rock(0.72, copper, mirror(side, [1.95, 4.05, 0])),
    spike(mirror(side, [2, 4.5, -0.2]), mirror(side, [2.55, 5.45, -0.5]), 0.24, blue, 2),
  ]),
  ...joint('hammerArm', [
    limb([1.95, 3.8, 0], [2.8, 2.8, 0.6], 0.34, 0.3, copper),
    limb([2.8, 2.8, 0.6], [2.6, 2.3, 1.6], 0.3, 0.36, copperDark),
  ]),
  ...joint('hammer', [
    limb([2.6, 0.9, 1.75], [2.6, 5.2, 1.75], 0.16, 0.16, '#c8a070'),
    block([1.2, 1.2, 2], anvilTop, [2.6, 5.6, 1.75]),
    block([1.32, 1.32, 0.22], blue, [2.6, 5.6, 2.8], [0, 0, 0], 2.6),
  ]),
  ...joint('tongsArm', [
    limb([-1.95, 3.8, 0], [-2.5, 2.6, 0.7], 0.34, 0.28, copper),
    limb([-2.5, 2.6, 0.7], [-1.8, 2.2, 1.7], 0.28, 0.2, copperDark),
    limb([-1.8, 2.2, 1.7], [-0.6, 1.9, 2.3], 0.08, 0.06, anvilTop),
  ]),
  ...joint('star', [rock(0.34, blue, [-0.5, 1.9, 2.35], [1, 1, 1], 2.8)]),
]

export const look: Creature = { build: starSmith, gait: { style: 'stomp', height: 0.4 }, scale: 1.12, burst: { colour: '#80d8ff', glow: 1.8 }, rig }
