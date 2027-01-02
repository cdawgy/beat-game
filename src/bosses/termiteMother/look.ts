import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const queen = '#f0e4d8'
const queenShade = '#c8b4cc'
const band = '#9c84b0'
const head = '#d89868'
const headDark = '#8c5c58'
const worker = '#a8786c'
const workerDark = '#604458'
const lamp = '#7adfff'
const violet = '#c0a0ff'
const jaw = '#f0c078'

const bearer = (side: number, z: number) => {
  const x = 2.35
  return [
    rock(0.55, worker, mirror(side, [x, 1.05, z - 0.45]), [0.9, 0.85, 1.15]),
    rock(0.36, workerDark, mirror(side, [x, 1.05, z + 0.15])),
    rock(0.46, worker, mirror(side, [x, 1.15, z + 0.65]), [1, 0.85, 1]),
    ...[-0.28, 0.28].flatMap((offset) => [
      limb(mirror(side, [x, 1, z + offset]), mirror(side, [x + 0.95, 1.15, z + offset * 2]), 0.11, 0.09, workerDark),
      limb(mirror(side, [x + 0.95, 1.15, z + offset * 2]), mirror(side, [x + 1.15, 0.05, z + offset * 2.6]), 0.09, 0.05, workerDark),
    ]),
    limb(mirror(side, [x - 0.15, 1.3, z]), mirror(side, [1.55, 2.3, z]), 0.14, 0.11, worker),
    orb(0.09, lamp, mirror(side, [x + 0.18, 1.35, z + 1.05]), [1, 1, 1], 3),
  ]
}

const termiteMother = () => [
  ...joint('litter', [
    block([3.6, 0.28, 6.4], headDark, [0, 2.28, -1.3]),
    ...bothSides((side) => [limb(mirror(side, [1.7, 2.35, -4.8]), mirror(side, [1.7, 2.35, 2.2]), 0.18, 0.18, jaw)]),
  ]),
  ...joint('bearers', bothSides((side) => [...bearer(side, -3.6), ...bearer(side, -1.2), ...bearer(side, 1.2)])),
  ...joint('abdomen', [[-4.7, 0.95], [-3.55, 1.45], [-2.2, 1.75], [-0.75, 1.65], [0.55, 1.3]].flatMap(([z, radius], index) => [
    rock(radius, index % 2 ? queenShade : queen, [0, 2.4 + radius * 0.75, z], [1.05, 0.9, 0.82]),
    part(arc(radius * 0.93, 0.11, Math.PI * 1.2, 10), band, { at: [0, 2.4 + radius * 0.75, z + radius * 0.62], turn: [0, 0, -Math.PI * 0.1] }),
    orb(0.16, lamp, [0, 2.4 + radius * 1.66, z], [1, 0.8, 1], 2.8),
  ])),
  limb([0, 3.4, 1.2], [0, 5.2, 2.2], 0.7, 0.45, queen),
  part(tube(0.75, 0.6, 0.35, 8), head, { at: [0, 4.3, 1.75], turn: [0.5, 0, 0] }),
  ...joint('head', [rock(0.95, head, [0, 5.85, 2.35], [1.1, 0.9, 0.95])]),
  ...bothSides((side) => [
    ...joint('head', [
      orb(0.22, violet, mirror(side, [0.52, 6.15, 3.1]), [1, 1, 1], 3.4),
      limb(mirror(side, [0.5, 6.5, 2.5]), mirror(side, [1.6, 7.6, 2.9]), 0.09, 0.07, headDark),
      orb(0.15, lamp, mirror(side, [1.65, 7.66, 2.93]), [1, 1, 1], 2.8),
    ]),
    ...joint(sided('jaw', side), [
      limb(mirror(side, [0.45, 5.45, 3]), mirror(side, [1.2, 5.2, 3.8]), 0.22, 0.16, jaw),
      spike(mirror(side, [1.2, 5.2, 3.8]), mirror(side, [0.2, 5.05, 4.55]), 0.2, jaw),
    ]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [0.7, 4.5, 1.9]), mirror(side, [2, 4.2, 2.6]), 0.2, 0.14, head),
      limb(mirror(side, [2, 4.2, 2.6]), mirror(side, [2.5, 5.2, 3.2]), 0.14, 0.09, headDark),
      spike(mirror(side, [2.5, 5.2, 3.2]), mirror(side, [2.65, 5.85, 3.5]), 0.14, jaw),
    ]),
    ...joint(sided('wing', side), [
      sheet([mirror(side, [0.8, 4.5, 0.9]), mirror(side, [1.8, 6.4, 0.6]), mirror(side, [3.1, 6.3, -0.8]), mirror(side, [3.5, 5, -1.9]), mirror(side, [1.9, 4.4, -1])], violet),
      limb(mirror(side, [0.8, 4.5, 0.9]), mirror(side, [3.1, 6.3, -0.8]), 0.07, 0.04, band),
    ]),
  ]),
  ...joint('head', [-2, -1, 0, 1, 2].map((step) => part(cone(0.2, 1.3 - Math.abs(step) * 0.25, 5), jaw, { at: [step * 0.45, 7 - Math.abs(step) * 0.15, 1.9], turn: [-0.3, 0, -step * 0.3], glow: 1.5 }))),
  ...joint('abdomen', ([[0, 2.55, -5.75], [-0.7, 3, -5.3], [0.7, 3, -5.3]] as Triple[]).map((at) => orb(0.32, queenShade, at))),
]

export const look: Creature = { build: termiteMother, gait: { style: 'lumber', height: 0.25 }, burst: { colour: violet, glow: 2 }, rig }
