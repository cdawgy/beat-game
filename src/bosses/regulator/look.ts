import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, spike } from '../../scene/creatures/shapes'
import type { Triple } from '../../scene/creatures/parts'

const bone = '#f4eedc'
const steel = '#3e5058'
const steelLight = '#90a8b0'
const brass = '#d0a850'
const mint = '#60ffc0'

const faceAt = 5.4

const armTo = (row: string, side: number, shoulder: Triple, elbow: Triple, hand: Triple) => joint(`arm${row}${side < 0 ? 'Left' : 'Right'}`, [
  limb(mirror(side, shoulder), mirror(side, elbow), 0.17, 0.13, steelLight),
  orb(0.22, brass, mirror(side, elbow)),
  limb(mirror(side, elbow), mirror(side, hand), 0.13, 0.09, steel),
  spike(mirror(side, hand), mirror(side, [hand[0] * 1.3, hand[1] + (hand[1] - elbow[1]) * 0.4, hand[2] + 0.3]), 0.2, bone),
])

const clock = () => [
  part(tube(0.8, 1.3, 0.6, 9), steel, { at: [0, 0.6, 0] }),
  part(tube(0.34, 0.55, 3.4, 8), bone, { at: [0, 2.5, 0] }),
  ...[1.5, 2.6, 3.7].map((height) => part(arc(0.52, 0.09, Math.PI * 2, 8), brass, { at: [0, height, 0], turn: [Math.PI / 2, 0, 0] })),
  ...joint('face', [
    part(tube(1.65, 1.65, 0.55, 14), bone, { at: [0, faceAt, 0], turn: [Math.PI / 2, 0, 0] }),
    part(arc(1.7, 0.2, Math.PI * 2, 16), brass, { at: [0, faceAt, 0.28] }),
    ...ringOf(12, (angle) => block([0.12, 0.3, 0.08], steel, [Math.sin(angle) * 1.33, faceAt + Math.cos(angle) * 1.33, 0.32], [0, 0, -angle])),
    ...bothSides((side) => [block([0.34, 0.2, 0.14], mint, mirror(side, [0.55, faceAt - 0.55, 0.36]), [0, 0, side * 0.3], 3.2)]),
  ]),
  ...joint('hands', [
    block([0.14, 1.25, 0.1], steel, [0.02, faceAt + 0.55, 0.38]),
    block([0.95, 0.17, 0.1], steel, [0.45, faceAt, 0.4]),
    orb(0.26, mint, [0, faceAt, 0.45], [1, 1, 0.7], 3.4),
  ]),
  ...joint('bell', [part(cone(0.75, 1.1, 8), brass, { at: [0, faceAt + 2.25, 0] }), orb(0.28, mint, [0, faceAt + 2.95, 0], [1, 1.2, 1], 3)]),
  ...bothSides((side) => [
    ...armTo('Upper', side, [1.3, faceAt + 0.8, -0.15], [2.6, faceAt + 2, -0.1], [3.4, faceAt + 1.1, 0.5]),
    ...armTo('Middle', side, [1.55, faceAt, -0.2], [3.1, faceAt - 0.1, -0.2], [3.9, faceAt - 1.5, 0.6]),
    ...armTo('Lower', side, [0.5, 3.6, -0.1], [2.1, 2.7, -0.2], [2.4, 1.3, 0.9]),
    limb(mirror(side, [0.3, 0.9, 0]), mirror(side, [1.5, 0.12, 0.5]), 0.22, 0.12, steelLight),
  ]),
  ...joint('pendulum', [
    limb([0, faceAt - 1.5, -0.45], [0, 1.6, -1.35], 0.08, 0.08, steelLight),
    part(tube(0.7, 0.7, 0.2, 10), brass, { at: [0, 1.6, -1.35], turn: [Math.PI / 2, 0, 0] }),
  ]),
]

export const look: Creature = { build: clock, gait: { style: 'lumber', height: 0.12 }, scale: 1.05, burst: { colour: '#8fffd0', glow: 1.7 }, rig }
