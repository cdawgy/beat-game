import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const cabinet = '#5b4a94'
const cabinetTwo = '#2f8c98'
const cabinetThree = '#c88a2c'
const face = '#201e30'
const iron = '#a4a8c8'
const ironDark = '#7a78a4'
const zinc = '#b4bcd4'
const pink = '#ff5fc4'
const lime = '#c8ff4a'

const cone = (x: number, y: number, z: number, radius: number, colour: string) => [
  part(tube(radius, radius * 0.55, 0.28, 10), ironDark, { at: [x, y, z], turn: [Math.PI / 2, 0, 0] }),
  part(arc(radius, 0.1, Math.PI * 2, 12), colour, { at: [x, y, z + 0.16], glow: 2 }),
  part(tube(radius * 0.3, radius * 0.45, 0.2, 8), zinc, { at: [x, y, z + 0.2], turn: [Math.PI / 2, 0, 0] }),
]

const speakerBox = (y: number, width: number, height: number, depth: number, turn: number, paint: string) => [
  block([width, height, depth], paint, [0, y, 0], [0, turn, 0]),
  block([width - 0.3, height - 0.3, 0.1], face, [0, y, depth / 2 + 0.02]),
  block([width + 0.14, 0.14, depth + 0.14], zinc, [0, y + height / 2, 0], [0, turn, 0]),
  ...bothSides((side) => [0, 1, 2].map((rib) => block([0.1, height - 0.2, 0.18], zinc, [side * (width / 2), y, -0.5 + rib * 0.5], [0, turn, 0]))),
]

const legs = (side: number) =>
  [-1, 1].flatMap((end) =>
    joint(sided(end > 0 ? 'legFront' : 'legBack', side), [
      limb([side * 1.4, 3, end * 0.8], [side * 3.1, 3.9, end * 1.9], 0.34, 0.28, iron),
      limb([side * 3.1, 3.9, end * 1.9], [side * 3.5, 0.3, end * 2.3], 0.28, 0.2, ironDark),
      rock(0.45, zinc, [side * 3.1, 3.9, end * 1.9]),
      block([0.9, 0.3, 1], iron, [side * 3.5, 0.15, end * 2.35]),
      spike([side * 3.5, 0.2, end * 2.6], [side * 3.7, 0.05, end * 3.2], 0.2, zinc),
    ]),
  )

const walkingStack = () => [
  ...bothSides(legs),
  block([3.4, 0.4, 2.4], ironDark, [0, 2.9, 0]),
  ...joint('boxBottom', [...speakerBox(4.1, 3.6, 2, 2.3, 0, cabinet), ...cone(-0.85, 4.1, 1.22, 0.68, pink), ...cone(0.85, 4.1, 1.22, 0.68, pink)]),
  ...joint('boxMiddle', [...speakerBox(6.05, 3, 1.75, 2, 0.12, cabinetTwo), ...cone(0, 6.05, 1.08, 0.66, lime), ...bothSides((side) => cone(side * 1.15, 6.05, 1.05, 0.22, pink))]),
  ...joint('boxTop', [
    ...speakerBox(7.65, 2.3, 1.35, 1.7, -0.14, cabinetThree),
    ...bothSides((side) => [block([0.6, 0.22, 0.1], lime, mirror(side, [0.55, 7.8, 0.92]), [0, 0, side * 0.3], 3.2)]),
    block([1.2, 0.14, 0.1], pink, [0, 7.3, 0.92], [0, 0, 0], 2.4),
    ...bothSides((side) => [
      limb(mirror(side, [1.4, 7, -0.7]), mirror(side, [2.3, 9.4, -1]), 0.08, 0.06, iron),
      orb(0.28, lime, mirror(side, [2.3, 9.55, -1]), [1, 1, 1], 2.4),
    ]),
  ]),
  ...joint('horn', [
    part(tube(0.8, 0.2, 1.5, 9), zinc, { at: [0, 9, 0.55], turn: [1.3, 0, 0] }),
    part(arc(0.8, 0.1, Math.PI * 2, 12), lime, { at: [0, 9.2, 1.27], turn: [-0.27, 0, 0], glow: 2.2 }),
    limb([0, 8.3, 0], [0, 9, 0], 0.18, 0.18, ironDark),
  ]),
  ...ringOf(11, (angle, index) => orb(0.16, [pink, lime, '#ffd24a'][index % 3], [Math.sin(angle) * 2.3, 5.15 - Math.abs(Math.sin(angle * 2)) * 0.45, Math.cos(angle) * 1.75], [1, 1.3, 1], 2.4)),
]

export const look: Creature = { build: walkingStack, gait: { style: 'stomp', height: 0.35 }, burst: { colour: pink, glow: 2 }, rig }
