import type { Creature } from '../../scene/creatures/creature'
import { cone, part, tube } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { band, block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../../scene/creatures/shapes'

const shell = '#ffb088'
const shellDeep = '#d8704a'
const stone = '#c8d0e0'
const stoneDark = '#8a94b0'
const roof = '#4a8a98'
const lamp = '#ffe0a0'
const gold = '#ffd050'

const turretWindows = (height: number, radius: number) => ringOf(4, (angle) => block([0.3, 0.5, 0.14], lamp, [Math.sin(angle) * radius, height, Math.cos(angle) * radius - 0.9], [0, angle, 0], 2.4))

const hermitKing = () => [
  ...joint('tower', [
    part(tube(1.35, 1.75, 1.8, 8), stone, { at: [0, 2.8, -0.9] }),
    part(tube(1.45, 1.45, 0.3, 8), stoneDark, { at: [0, 3.8, -0.9] }),
    ...ringOf(6, (angle) => block([0.4, 0.45, 0.4], stone, [Math.sin(angle) * 1.3, 4.15, Math.cos(angle) * 1.3 - 0.9])),
    sheet([[-1.2, 3.6, 0.35], [-0.6, 3.6, 0.45], [-0.8, 1.9, 1.05], [-1.35, 2.3, 0.75]], '#4fc08a'),
  ]),
  ...joint('towerTop', [
    part(tube(1, 1.2, 1.5, 8), stone, { at: [0, 4.7, -0.9] }),
    part(cone(1.35, 1.7, 8), roof, { at: [0, 6.3, -0.9] }),
    ...turretWindows(4.7, 1.12),
    part(tube(0.45, 0.55, 1.7, 7), stoneDark, { at: [1.35, 4.2, -1.5] }),
    part(cone(0.65, 0.9, 7), roof, { at: [1.35, 5.45, -1.5] }),
    band(0.55, 0.12, gold, [0, 7.1, -0.9], 1.4),
    ...ringOf(5, (angle) => spike([Math.sin(angle) * 0.55, 7.1, Math.cos(angle) * 0.55 - 0.9], [Math.sin(angle) * 0.8, 7.85, Math.cos(angle) * 0.8 - 0.9], 0.16, gold, 1.5)),
  ]),
  orb(1.5, shell, [0, 1.55, 0.6], [1.35, 0.65, 1]),
  orb(0.9, shellDeep, [0, 1.3, 1.45], [1.3, 0.6, 0.7]),
  ...joint('eyes', [
    ...[-0.55, 0.55].flatMap((x) => [limb([x, 1.9, 1.7], [x * 1.25, 2.7, 2], 0.14, 0.12, shell), orb(0.3, '#fff0d8', [x * 1.25, 2.85, 2.02])]),
    ...eyes('#60ffe8', 0.69, 2.86, 2.3, 0.22, 3.4),
  ]),
  ...[-1, 1].flatMap((side) => [
    ...joint(sided('claw', side), [
      limb(mirror(side, [1.5, 1.5, 1]), mirror(side, [2.9, 2.1, 1.6]), 0.42, 0.36, shellDeep),
      rock(0.95, shell, mirror(side, [3.1, 2.1, 2.3]), [0.85, 0.75, 1.1]),
      spike(mirror(side, [3.1, 2.4, 2.8]), mirror(side, [2.7, 2.35, 4.2]), 0.45, shell),
      spike(mirror(side, [3.1, 1.75, 2.8]), mirror(side, [2.75, 1.7, 3.9]), 0.32, shellDeep),
    ]),
    ...joint('legs', [
      ...[-0.2, 0.55, 1.3].map((z, index) => limb(mirror(side, [1.6, 1.4, z]), mirror(side, [2.8 + index * 0.1, 1.9, z - 0.5 + index * 0.3]), 0.24, 0.18, shell)),
      ...[-0.2, 0.55, 1.3].map((z, index) => spike(mirror(side, [2.8 + index * 0.1, 1.9, z - 0.5 + index * 0.3]), mirror(side, [3.3 + index * 0.15, 0, z - 0.6 + index * 0.45]), 0.22, shellDeep)),
    ]),
  ]),
]

export const look: Creature = { build: hermitKing, gait: { style: 'lumber', height: 0.35 }, scale: 0.95, burst: { colour: '#ffc2a0', glow: 1.6 }, rig }
