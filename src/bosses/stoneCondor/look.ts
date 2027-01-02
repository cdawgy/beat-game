import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, part, tube, type Triple } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'

const stone = '#80789a'
const stoneDark = '#524c6c'
const stonePale = '#9c96ae'
const cliff = '#4a4460'
const amber = '#ffb84d'
const mint = '#7df0d0'
const moss = '#7c9c4c'
const beak = '#a87c38'

const slabs = (side: number, indices: number[]) =>
  indices.flatMap((index) => {
    const x = 2 + index * 1.3
    const z = -0.5 + index * index * 0.14
    const top = 7.5 + index * 0.55 - index * index * 0.12
    const height = 4.8 - index * 0.35
    const turn: Triple = [0, side * (-0.22 - index * 0.09), side * -0.04 * index]
    return [
      block([1.34, height, 0.85], index % 2 ? stoneDark : stone, mirror(side, [x, top - height / 2, z]), turn),
      block([1.4, 0.4, 0.95], stonePale, mirror(side, [x, top + 0.1, z]), turn),
      block([0.9, height * 0.55, 0.15], cliff, mirror(side, [x + 0.08, top - height * 0.42, z + 0.46]), turn),
      block([0.16, height * 0.42, 0.12], index % 2 ? mint : amber, mirror(side, [x + 0.1, top - height * 0.42, z + 0.55]), turn, 1.2),
      spike(mirror(side, [x + 0.05, top - height + 0.2, z]), mirror(side, [x + 0.25, top - height - 1.1 - index * 0.25, z + 0.15]), 0.55, index % 2 ? stone : stoneDark),
    ]
  })

const wing = (side: number) => [...joint(sided('wing', side), slabs(side, [0, 1])), ...joint(sided('wingTip', side), slabs(side, [2, 3]))]

const stoneCondor = () => [
  ...bothSides((side) => [
    ...joint('legs', [
      limb(mirror(side, [0.8, 3.3, 0.1]), mirror(side, [0.95, 1.85, 0.6]), 0.42, 0.28, beak),
      ...[-0.45, 0, 0.45].map((spread) => spike(mirror(side, [0.95, 1.95, 0.6]), mirror(side, [0.95 + spread, 1.4, 1.75]), 0.22, beak)),
    ]),
    ...wing(side),
    rock(0.3, cliff, mirror(side, [0.95, 1, 1.15])),
    rock(0.2, stoneDark, mirror(side, [1.25, 0.45, 0.8])),
    rock(0.16, moss, mirror(side, [0.75, 0.3, 1.3])),
    rock(0.85, stone, mirror(side, [1.35, 5.8, -0.2]), [1, 1.15, 1]),
    spike(mirror(side, [0.5, 3.6, 0.2]), mirror(side, [0.7, 2.5, 0.5]), 0.5, stoneDark),
  ]),
  part(tube(1.5, 0.95, 3.2, 7), stone, { at: [0, 4.55, -0.25], stretch: [1, 1, 0.95] }),
  rock(1.25, stonePale, [0, 5.1, 0.55], [0.95, 1.2, 0.65]),
  ...[[0, 4.6], [-0.55, 3.9], [0.55, 3.9], [0, 3.3]].map(([x, y]) => block([0.55, 0.55, 0.2], stoneDark, [x, y, 1.15 - (4.6 - y) * 0.16], [0.1, 0, Math.PI / 4])),
  orb(0.34, mint, [0, 5.35, 1.45], [1, 1.25, 0.6], 2.4),
  ...joint('tail', [-2, -1, 0, 1, 2].map((step) => block([0.75, 2.6, 0.3], step % 2 ? stoneDark : stone, [step * 0.62, 2.6 + Math.abs(step) * 0.14, -1.9 - (2 - Math.abs(step)) * 0.12], [0.55, 0, step * 0.16]))),
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((index) => {
    const angle = (index / 9) * Math.PI * 2
    return rock(0.46, stonePale, [Math.sin(angle) * 1.02, 6.3, -0.1 + Math.cos(angle) * 0.92])
  }),
  ...joint('neck', [
    limb([0, 6.1, -0.15], [0, 7.9, 0.15], 0.62, 0.45, stoneDark, 1, 6),
    part(arc(0.62, 0.1, Math.PI * 2, 9), amber, { at: [0, 7.25, 0.02], turn: [Math.PI / 2 + 0.15, 0, 0], glow: 1.7 }),
  ]),
  ...joint('head', [
    rock(0.85, stone, [0, 8.45, 0.35], [0.92, 0.9, 1.08]),
    block([0.66, 0.6, 1.15], beak, [0, 8.25, 1.55], [0.12, 0, 0]),
    spike([0, 8.45, 2.05], [0, 7.3, 2.5], 0.33, beak),
    block([0.5, 0.2, 0.9], cliff, [0, 7.86, 1.45], [0.22, 0, 0]),
    ...bothSides((side) => [
      block([0.3, 0.2, 0.16], '#fff0b0', mirror(side, [0.52, 8.62, 1.12]), [0, side * 0.5, side * 0.3], 3.4),
      block([0.55, 0.18, 0.3], cliff, mirror(side, [0.52, 8.85, 1.08]), [0, side * 0.5, side * 0.3]),
    ]),
    ...[0, 1, 2, 3].map((index) => block([0.3, 0.85 - index * 0.12, 0.4], index % 2 ? amber : stonePale, [0, 9.35 - index * 0.2, 0.8 - index * 0.45], [-0.3 - index * 0.15, 0, 0], index % 2 ? 1.5 : 1)),
  ]),
  sheet([[0, 3.4, -1.3], [-1.6, 1.4, -2.9], [0, 1.9, -2.7], [1.6, 1.4, -2.9], [0, 3.4, -1.3]], cliff),
]

export const look: Creature = { build: stoneCondor, gait: { style: 'hover', height: 0.3 }, wings: { root: 1.8, floor: 2.6, strength: 0.14 }, scale: 0.98, burst: { colour: amber, glow: 1.8 }, rig }
