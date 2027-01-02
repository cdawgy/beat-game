import type { Creature } from '../../scene/creatures/creature'
import { bothSides, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

const stone = '#8b86a8'
const stoneLight = '#c8c8de'
const stoneDark = '#4c4668'
const lilac = '#c9a0ff'
const silver = '#f2f4ff'
const heather = '#b05ce0'
const throat = '#2a1244'

const chorusStone = () => [
  part(tube(1.0, 1.35, 3.4, 6), stone, { at: [0, 1.9, 0] }),
  ...joint('cap', [
    part(tube(0.55, 1.0, 1.4, 6), stoneLight, { at: [0, 4.3, 0] }),
    rock(0.55, stone, [0.1, 5.1, 0], [1, 0.8, 1]),
    block([1.6, 0.25, 0.4], stoneDark, [0, 4.0, 0.72], [0.1, 0, 0]),
    ...bothSides((side) => [spike(mirror(side, [0.6, 4.6, -0.1]), mirror(side, [1.35, 5.6, -0.3]), 0.22, stoneLight)]),
    spike([0, 5.3, 0], [0.15, 6.3, -0.15], 0.3, silver, 1.2),
    band(0.85, 0.08, silver, [0, 4.55, 0], 1.6),
  ]),
  ...joint('foot', [
    rock(1.1, stoneDark, [0, 0.35, 0], [1.4, 0.45, 1.3]),
    ...bothSides((side) => [rock(0.5, stoneDark, mirror(side, [1.25, 0.75, 0.3]), [0.9, 1.3, 0.9])]),
    band(1.22, 0.09, lilac, [0, 1.0, 0], 1.6),
    ...ringOf(7, (angle) => spike([Math.sin(angle) * 1.45, 0.5, Math.cos(angle) * 1.4], [Math.sin(angle) * 1.8, 1.4, Math.cos(angle) * 1.75], 0.14, heather, 1.5)),
  ]),
  ...joint('mouth', [
    orb(0.62, throat, [0, 2.3, 1.02], [1, 1.25, 0.45]),
    part(tube(0.34, 0.34, 0.1, 8), lilac, { at: [0, 2.3, 1.32], turn: [Math.PI / 2, 0, 0], glow: 2.6 }),
    block([1.5, 0.28, 0.35], stoneLight, [0, 3.15, 1.05], [0.2, 0, 0]),
    block([1.2, 0.26, 0.35], stoneLight, [0, 1.42, 1.15], [-0.2, 0, 0]),
  ]),
  ...bothSides((side) => [
    block([0.42, 0.14, 0.12], silver, mirror(side, [0.36, 3.65, 0.88]), [0, 0, side * 0.3], 3.2),
    block([0.14, 0.7, 0.12], lilac, mirror(side, [0.85, 2.3, 0.92]), [0, side * 0.6, side * 0.2], 1.8),
    ...joint(sided('arm', side), [
      limb(mirror(side, [1.0, 2.9, 0]), mirror(side, [1.75, 2.1, 0.4]), 0.28, 0.18, stone),
      rock(0.3, stoneLight, mirror(side, [1.8, 2.0, 0.45])),
    ]),
  ]),
  ...ringOf(3, (angle) => orb(0.17, silver, [Math.sin(angle) * 1.6, 5.2 + Math.cos(angle * 2) * 0.3, Math.cos(angle) * 1.6], [1, 1, 1], 2.4)),
]

export const look: Creature = { build: chorusStone, gait: { style: 'stomp', height: 0.45 }, burst: { colour: '#d8c0ff', glow: 1.8 }, rig }
