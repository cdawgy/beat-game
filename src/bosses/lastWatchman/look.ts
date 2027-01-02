import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const plate = '#8494ac'
const plateDark = '#4e5a74'
const stone = '#94827a'
const ice = '#d4eeff'
const rust = '#b4622c'
const wood = '#8a5c3c'

const lastWatchman = () => [
  part(tube(1.5, 1.05, 2.1, 7), plate, { at: [0, 3.4, 0] }),
  part(tube(1.15, 1.35, 0.7, 7), plateDark, { at: [0, 2.05, 0] }),
  ...joint('head', [
    orb(0.72, stone, [0, 5, 0.2]),
    part(tube(0.55, 0.85, 0.65, 7), plateDark, { at: [0, 5.5, 0.15] }),
    part(cone(0.5, 0.8, 7), plate, { at: [0, 6.2, 0.15] }),
    block([0.24, 0.13, 0.1], '#70e0ff', [-0.27, 5.05, 0.88], [0, 0, -0.2], 3.4),
    block([0.24, 0.13, 0.1], '#70e0ff', [0.27, 5.05, 0.88], [0, 0, 0.2], 3.4),
    ...ringOf(5, (_, index) => spike([(index - 2) * 0.22, 4.65, 0.75], [(index - 2) * 0.28, 3.7 + Math.abs(index - 2) * 0.22, 1.25], 0.17, ice, 1.2)),
  ]),
  ...joint('cloak', [sheet([[0, 4.4, -0.8], [-1.5, 4.4, -0.9], [-1.9, 0.4, -1.8], [-0.9, 1.1, -1.6], [0, 0.3, -1.9], [0.9, 1.1, -1.6], [1.9, 0.4, -1.8], [1.5, 4.4, -0.9]], rust)]),
  ...joint('drum', [
    part(tube(0.75, 0.75, 0.6, 9), rust, { at: [0, 2.9, 1.45], turn: [Math.PI / 2, 0, 0] }),
    part(tube(0.62, 0.62, 0.66, 9), '#e0c8a0', { at: [0, 2.9, 1.45], turn: [Math.PI / 2, 0, 0] }),
    part(arc(0.76, 0.09, Math.PI * 2, 10), '#3a2a24', { at: [0, 2.9, 1.78] }),
  ]),
  ...bothSides((side) => [
    ...joint(sided('arm', side), [rock(0.8, plate, mirror(side, [1.75, 4.45, 0]))]),
    ...joint('ice', [spike(mirror(side, [1.9, 4.9, -0.1]), mirror(side, [2.6, 6.1, -0.4]), 0.3, ice, 1.15)]),
    ...joint(sided('arm', side), [
      limb(mirror(side, [1.8, 4.2, 0]), mirror(side, [2.4, 3, 0.6]), 0.42, 0.36, plateDark),
      limb(mirror(side, [2.4, 3, 0.6]), mirror(side, [1.6, 3.2, 1.7]), 0.36, 0.3, plate),
      rock(0.45, stone, mirror(side, [1.45, 3.25, 1.85])),
    ]),
    ...joint(sided('stick', side), [
      limb(mirror(side, [1.45, 3.25, 1.85]), mirror(side, [0.55, 3, 2.05]), 0.11, 0.11, wood),
      orb(0.26, '#ece0c8', mirror(side, [0.45, 2.98, 2.07])),
    ]),
    ...joint(sided('leg', side), [
      limb(mirror(side, [0.7, 1.8, 0]), mirror(side, [1, 0.1, 0.25]), 0.55, 0.6, stone),
      block([1, 0.4, 1.3], plateDark, mirror(side, [1.05, 0.2, 0.4])),
      spike(mirror(side, [0.9, 1.3, 0.4]), mirror(side, [1.1, 0.5, 0.65]), 0.2, ice),
    ]),
  ]),
]

export const look: Creature = { build: lastWatchman, gait: { style: 'stomp', height: 0.5 }, scale: 1.05, burst: { colour: '#ffa050', glow: 1.6 }, rig }
