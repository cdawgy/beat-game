import type { Creature } from '../../scene/creatures/creature'
import { arc, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, limb, mirror, orb, ringOf, sheet, spike } from '../../scene/creatures/shapes'

const shell = '#ffd0e8'
const shellDeep = '#ff78b8'
const shellShade = '#b84a98'
const throat = '#3a1c58'
const song = '#60fff0'
const pearl = '#fffdf0'

const mouth = (at: [number, number, number], turn: number, size: number) => {
  const [x, y, z] = at
  const face = (forward: number): [number, number, number] => [x + Math.sin(turn) * forward, y, z + Math.cos(turn) * forward]
  return [
    part(arc(size, size * 0.26, Math.PI * 2, 10), shellDeep, { at: face(0), turn: [0, turn, 0], stretch: [1, 1.2, 1] }),
    part(tube(size * 0.9, size * 0.9, 0.12, 9), throat, { at: face(-0.05), turn: [Math.PI / 2, turn, 0] }),
    orb(size * 0.45, song, face(0.05), [1, 1.2, 0.5], 2.6),
    ...[-1, 1].map((side) => orb(size * 0.2, song, [face(0)[0] + Math.cos(turn) * side * size * 0.55, y + size * 1.65, face(0)[2] - Math.sin(turn) * side * size * 0.55], [1, 1, 1], 3.4)),
  ]
}

const shellChoir = () => [
  part(tube(2, 2.5, 0.8, 10), shellShade, { at: [0, 0.4, 0] }),
  ...joint('whorlLow', [part(tube(1.55, 2.05, 1.8, 10), shell, { at: [0, 1.7, 0] }), band(1.75, 0.2, shellDeep, [0, 2.6, 0])]),
  ...joint('whorlMiddle', [
    part(tube(1.15, 1.6, 1.8, 10), shell, { at: [0, 3.5, 0] }),
    band(1.28, 0.18, shellDeep, [0, 4.4, 0]),
    ...ringOf(7, (angle) => spike([Math.sin(angle + 0.45) * 1.3, 4.5, Math.cos(angle + 0.45) * 1.3], [Math.sin(angle + 0.45) * 2.5, 5.5, Math.cos(angle + 0.45) * 2.5], 0.28, shellDeep)),
  ]),
  ...joint('whorlHigh', [part(tube(0.75, 1.2, 1.6, 10), shell, { at: [0, 5.2, 0] }), band(0.85, 0.15, shellDeep, [0, 6, 0]), block([0.14, 1.6, 0.14], song, [0, 5.3, 1.05], [-0.25, 0, 0], 2)]),
  ...joint('spire', [part(cone(0.85, 2, 10), shellDeep, { at: [0, 7, 0] }), orb(0.34, pearl, [0, 8.2, 0], [1, 1, 1], 2.4)]),
  ...joint('mouthFront', mouth([0, 3.55, 1.5], 0, 0.72)),
  ...joint('mouthRight', mouth([1.55, 1.9, 0.95], 1.02, 0.66)),
  ...joint('mouthLeft', mouth([-1.55, 1.9, 0.95], -1.02, 0.66)),
  ...[-1, 1].flatMap((side) => [
    ...joint(sided('fan', side), [
      sheet([mirror(side, [1.1, 3.2, -0.6]), mirror(side, [3.4, 6.2, -1.2]), mirror(side, [3.9, 4.6, -1.2]), mirror(side, [3.5, 3.1, -1.1]), mirror(side, [2, 2, -0.9])], shellShade, 1.2),
      ...[[3.4, 6.2], [3.9, 4.6], [3.5, 3.1]].map(([x, y]) => limb(mirror(side, [1.1, 3.1, -0.65]), mirror(side, [x, y, -1.2]), 0.16, 0.08, shell)),
    ]),
    orb(0.28, pearl, mirror(side, [2.3, 0.45, 1.5]), [1, 1, 1], 1.7),
  ]),
  orb(0.4, pearl, [0, 0.95, 2.4], [1, 1, 1], 1.7),
]

export const look: Creature = { build: shellChoir, gait: { style: 'hover', height: 0.2 }, scale: 0.95, burst: { colour: '#ffb0e0', glow: 1.7 }, rig }
