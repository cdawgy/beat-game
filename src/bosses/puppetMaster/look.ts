import type { Creature } from '../../scene/creatures/creature'
import { bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, spike } from '../../scene/creatures/shapes'

const coat = '#8a3f8c'
const coatDark = '#562460'
const mustard = '#e8b62c'
const cream = '#f6e6c0'
const wood = '#c8904c'
const thread = '#fff6d8'

const puppet = (x: number) => [
  ...joint(sided('puppet', x), [
    block([0.42, 0.55, 0.3], mustard, [x, 1.95, 2.35]),
    orb(0.28, wood, [x, 2.45, 2.35], [1, 1, 1], 1.15),
    part(cone(0.24, 0.45, 4), coat, { at: [x, 2.85, 2.35] }),
    limb([x - 0.12, 1.7, 2.35], [x - 0.3, 1.15, 2.5], 0.09, 0.07, wood),
    limb([x + 0.12, 1.7, 2.35], [x + 0.3, 1.15, 2.5], 0.09, 0.07, wood),
  ]),
  ...joint(sided('thread', x), [limb([x, 2.7, 2.35], [x * 1.6, 5.2, 1.9], 0.025, 0.025, thread, 2)]),
]

const puppetMaster = () => [
  ...joint('stage', [
    block([4.2, 1, 1.8], coatDark, [0, 0.5, 1.5]),
    block([4.4, 0.2, 2], mustard, [0, 1.08, 1.5]),
    ...[-1.6, -0.8, 0, 0.8, 1.6].map((x) => spike([x, 0.95, 2.45], [x, 0.3, 2.45], 0.34, x % 1.6 === 0 ? mustard : cream)),
  ]),
  part(cone(1.45, 3.6, 8), coat, { at: [0, 2.4, -0.4] }),
  part(tube(0.5, 0.85, 1.4, 8), coatDark, { at: [0, 4.2, -0.4] }),
  band(0.72, 0.16, cream, [0, 4.85, -0.4], 1.1),
  ...joint('head', [
    orb(0.62, cream, [0, 5.45, -0.3], [0.9, 1.15, 0.9]),
    block([0.7, 0.09, 0.12], coatDark, [0, 5.2, 0.28]),
    spike([0, 5.5, 0.2], [0, 5.3, 0.85], 0.13, wood),
    part(tube(1.05, 1.05, 0.14, 9), coatDark, { at: [0, 5.95, -0.35] }),
    part(tube(0.55, 0.65, 1.4, 9), coat, { at: [0, 6.7, -0.35] }),
    band(0.64, 0.11, mustard, [0, 6.2, -0.35], 1.5),
  ]),
  ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.75, 4.75, Math.cos(angle) * 0.75 - 0.4], [Math.sin(angle) * 1.25, 4.35, Math.cos(angle) * 1.25 - 0.4], 0.17, mustard, 1.2)),
  ...bothSides((side) => [
    ...joint('head', [block([0.18, 0.12, 0.1], mustard, mirror(side, [0.25, 5.55, 0.26]), [0, 0, side * -0.3], 3.2)]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [0.55, 4.5, -0.3]), mirror(side, [2.3, 5.1, 0]), 0.25, 0.18, coat),
      limb(mirror(side, [2.3, 5.1, 0]), mirror(side, [2, 5.55, 1.5]), 0.18, 0.12, coatDark),
    ]),
    ...joint(sided('hand', side), [
      orb(0.34, cream, mirror(side, [2, 5.55, 1.7]), [1.1, 0.6, 1]),
      ...[-0.3, 0, 0.3].map((spread) => limb(mirror(side, [2 + spread, 5.55, 1.9]), mirror(side, [2 + spread * 1.9, 4.7, 2.3]), 0.09, 0.035, cream)),
      block([1.3, 0.12, 0.14], wood, mirror(side, [2, 5.2, 1.9])),
    ]),
  ]),
  ...puppet(-1.15),
  ...puppet(1.15),
]

export const look: Creature = { build: puppetMaster, gait: { style: 'hover', height: 0.2, elevation: 0.05 }, scale: 1.15, burst: { colour: '#ffdc6a', glow: 1.6 }, rig }
