import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'
import { rig } from './motion'

const smoke = '#5a7ad0'
const deep = '#3a4a98'
const pale = '#98b8f0'
const lamp = '#ffe890'
const brass = '#e8b048'

const leg = (side: number, z: number, hip: number) => [
  rock(0.85, smoke, mirror(side, [1.35, hip, z]), [0.8, 1.15, 1]),
  limb(mirror(side, [1.45, hip - 0.3, z]), mirror(side, [1.6, 0.5, z + 0.5]), 0.48, 0.32, smoke),
  rock(0.55, pale, mirror(side, [1.62, 0.35, z + 0.75]), [1, 0.65, 1.25]),
  ...[-0.22, 0.02, 0.26].map((x) => spike(mirror(side, [1.6 + x, 0.28, z + 1.25]), mirror(side, [1.62 + x, 0.05, z + 1.75]), 0.09, '#e8f4ff', 1.4)),
]

const puff = (at: [number, number, number], size: number) => [rock(size, deep, at), rock(size * 0.6, pale, [at[0] + size * 0.5, at[1] + size * 0.5, at[2] - size * 0.3])]

const smokeCat = () => [
  rock(1.55, smoke, [0, 2.7, 0.5], [1.05, 1, 1.05]),
  rock(1.4, deep, [0, 2.6, -1.8], [1, 0.95, 1.2]),
  limb([0, 2.7, 0.5], [0, 2.75, -1.6], 1.1, 1, deep),
  rock(0.9, pale, [0, 2.3, 1.45], [1, 1.1, 0.7]),
  limb([0, 3.2, 1.2], [0, 4.6, 1.75], 0.95, 0.75, smoke),
  ...joint('head', [
    rock(1.3, smoke, [0, 5.4, 1.85], [1.12, 0.95, 0.95]),
    rock(0.65, pale, [0, 4.95, 2.85], [1.15, 0.75, 0.9]),
    orb(0.22, '#202858', [0, 5.2, 3.5], [1.3, 0.8, 0.8]),
    block([0.9, 0.3, 0.25], '#141838', [0, 4.55, 3.2]),
  ]),
  ...bothSides((side) => [
    ...joint('head', [
      orb(0.4, lamp, mirror(side, [0.6, 5.65, 2.95]), [1.1, 0.85, 0.7], 3.2),
      block([0.1, 0.55, 0.1], '#202858', mirror(side, [0.6, 5.65, 3.26])),
      block([0.95, 0.24, 0.3], deep, mirror(side, [0.65, 6.08, 2.9]), [0, 0, side * 0.3]),
      spike(mirror(side, [0.75, 6.2, 1.7]), mirror(side, [1.55, 7.6, 1.5]), 0.55, smoke, 1, 4),
      spike(mirror(side, [0.85, 6.35, 1.85]), mirror(side, [1.38, 7.25, 1.72]), 0.25, '#b890f0', 1.4, 4),
      spike(mirror(side, [0.28, 4.5, 3.2]), mirror(side, [0.32, 3.9, 3.35]), 0.12, '#e8f4ff', 1.5),
      ...[0.1, -0.2].map((tilt) => limb(mirror(side, [0.45, 4.95, 3.25]), mirror(side, [2.1, 5 + tilt * 2, 3]), 0.035, 0.02, '#e8f4ff', 1.8)),
      spike(mirror(side, [1.1, 5.1, 1.7]), mirror(side, [2.3, 4.6, 1.3]), 0.45, smoke),
    ]),
    ...joint(sided('legFront', side), leg(side, 0.7, 2.2)),
    ...joint(sided('legBack', side), leg(side, -2, 2)),
  ]),
  ...joint('collar', [
    part(arc(1.02, 0.2, Math.PI * 2, 12), brass, { at: [0, 4.05, 1.55], turn: [Math.PI / 2 + 0.35, 0, 0], glow: 1.5 }),
    part(tube(0.3, 0.42, 0.55, 8), brass, { at: [0, 3.45, 2.5], glow: 1.7 }),
    orb(0.14, lamp, [0, 3.1, 2.55], [1, 1, 1], 2.8),
  ]),
  ...joint('tail', [
    limb([0, 2.8, -2.8], [1.2, 3.6, -3.8], 0.55, 0.45, smoke),
    limb([1.2, 3.6, -3.8], [2.4, 5.1, -3.3], 0.45, 0.38, smoke),
    limb([2.4, 5.1, -3.3], [2.5, 6.5, -2.2], 0.38, 0.3, deep),
  ]),
  ...joint('tailTip', [
    limb([2.5, 6.5, -2.2], [1.8, 7.1, -1.4], 0.3, 0.14, pale, 1.3),
    ...puff([1.7, 7.4, -0.9], 0.34),
  ]),
  ...ringOf(4, (angle, index) => joint(`puff${index}`, puff([Math.sin(angle + 0.5) * 2.3, 0.4 + (index % 2) * 0.4, -0.6 + Math.cos(angle + 0.5) * 2.4], 0.42))).flat(),
  ...[-2.1, -1.2, -0.3, 0.6].map((z, index) => spike([0, 3.7, z], [0, 4.5 + (index % 2) * 0.3, z - 0.55], 0.34, pale, 1.2)),
]

export const look: Creature = { build: smokeCat, gait: { style: 'gallop', height: 0.4 }, scale: 1.05, burst: { colour: pale, glow: 1.7 }, rig }
