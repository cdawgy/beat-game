import type { Creature } from '../../scene/creatures/creature'
import { arc, cone, part, tube } from '../../scene/creatures/parts'
import { joint } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, orb, ringOf, spike } from '../../scene/creatures/shapes'

const iron = '#a0a8c0'
const ironDark = '#4c5266'
const brass = '#d0ac60'
const white = '#f4f8ff'
const molten = '#ffc040'

const heart = 4.6

const piston = (angle: number, index: number) => {
  const at = (reach: number, depth = -0.3): [number, number, number] => [Math.sin(angle) * reach, heart + Math.cos(angle) * reach, depth]
  return joint(`piston${index}`, [
    limb(at(1.9), at(3.6), 0.52, 0.52, ironDark, 1, 7),
    limb(at(3.5), at(4.5), 0.27, 0.27, white, 1.1, 7),
    block([1.35, 0.6, 1.2], iron, at(4.6), [0, 0, -angle]),
  ])
}

const engine = () => [
  part(tube(2.4, 2.4, 0.8, 16), ironDark, { at: [0, heart, -0.4], turn: [Math.PI / 2, 0, 0] }),
  ...joint('rim', ringOf(12, (angle) => block([0.75, 0.75, 0.7], brass, [Math.sin(angle) * 2.6, heart + Math.cos(angle) * 2.6, -0.4], [0, 0, -angle]))),
  ...joint('core', [
    part(arc(1.7, 0.24, Math.PI * 2, 16), iron, { at: [0, heart, 0.15] }),
    orb(1.15, molten, [0, heart, 0.2], [1, 1, 0.7], 2.8),
    part(arc(1.18, 0.13, Math.PI * 2, 12), white, { at: [0, heart, 0.7], glow: 1.8 }),
  ]),
  ...ringOf(6, piston).flat(),
  ...joint('eyes', [
    block([0.5, 0.3, 0.2], white, [-0.45, heart + 0.25, 1.05], [0, 0, -0.35], 3.4),
    block([0.5, 0.3, 0.2], white, [0.45, heart + 0.25, 1.05], [0, 0, 0.35], 3.4),
    block([0.8, 0.18, 0.15], ironDark, [0, heart - 0.4, 1.02]),
  ]),
  ...joint('crown', [
    part(cone(0.7, 1.5, 6), white, { at: [0, heart + 5.4, -0.3], glow: 1.4 }),
    ...[-1, 1].map((side) => spike([side * 1.5, heart + 2.6, -0.3], [side * 3, heart + 4.6, -0.3], 0.4, white, 1.3)),
  ]),
  ...joint('stand', [limb([0, heart - 2.6, -0.4], [0, 0.6, -0.4], 0.6, 0.9, iron, 1, 8), part(tube(1.5, 2, 0.7, 10), ironDark, { at: [0, 0.35, -0.4] })]),
]

export const look: Creature = { build: engine, gait: { style: 'hover', height: 0.3, elevation: 0.1 }, burst: { colour: '#fff0c0', glow: 2 }, rig }
