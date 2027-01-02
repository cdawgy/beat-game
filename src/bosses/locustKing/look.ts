import type { Creature } from '../../scene/creatures/creature'
import { arc, bothSides, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { joint, sided } from '../../scene/creatures/rig/rig'
import { rig } from './motion'
import { block, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'

const shell = '#c8a050'
const shellDark = '#94703a'
const shellPale = '#ecd088'
const wing = '#d0c894'
const reed = '#a89468'
const reedDark = '#584636'
const cattail = '#5a3430'
const gold = '#ffe07a'
const aqua = '#5fe8d8'
const hollow = '#2c2018'

const locust = ([x, y, z]: Triple, turn: number, size: number, colour: string) => [
  part(cone(size * 0.42, size * 1.7, 4), colour, { at: [x, y, z], turn: [Math.PI / 2 - 0.3, turn, 0] }),
  sheet([[x, y + size * 0.3, z], [x + size * 1.1, y + size * 0.55, z - size * 0.5], [x + size * 0.3, y + size * 0.15, z - size * 0.9]], wing),
  sheet([[x, y + size * 0.3, z], [x - size * 1.1, y + size * 0.55, z - size * 0.5], [x - size * 0.3, y + size * 0.15, z - size * 0.9]], wing),
]

const throne = () => [
  part(tube(2.2, 2.5, 0.6, 9), hollow, { at: [0, 0.3, -0.6] }),
  block([3, 1.3, 2.2], hollow, [0, 1.2, -0.9]),
  ...[0.75, 1.55].map((y) => block([3.15, 0.14, 2.3], reedDark, [0, y, -0.9])),
  ...[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].flatMap((step) => {
    const foot: Triple = [step * 0.33, 1.5, -1.8]
    const top: Triple = [step * 0.82, 7.9 - step * step * 0.13, -2.3]
    const tall = 0.45 + Math.abs(step % 3) * 0.28
    return [
      limb(foot, top, 0.13, 0.09, step % 2 ? reed : reedDark),
      limb(top, [top[0] * 1.05, top[1] + tall, top[2] - 0.03], 0.19, 0.17, cattail),
      spike([top[0] * 1.05, top[1] + tall, top[2] - 0.03], [top[0] * 1.08, top[1] + tall + 0.45, top[2] - 0.05], 0.05, reed),
      sheet([foot, [top[0] * 0.6 + 0.35, top[1] * 0.75, -2.15], [top[0] * 1.25, top[1] * 0.86, -2.2], [top[0] * 0.6 - 0.1, top[1] * 0.62, -2.15]], step % 2 ? reedDark : reed),
    ]
  }),
  ...bothSides((side) => [
    limb(mirror(side, [3.1, 0, 0.4]), mirror(side, [3.2, 2.5, 0.4]), 0.3, 0.26, reedDark),
    orb(0.36, gold, mirror(side, [3.25, 2.7, 0.3]), [1, 1, 1], 1.8),
    limb(mirror(side, [3.2, 2.4, 0.4]), mirror(side, [1.5, 2.2, -1.5]), 0.18, 0.18, reedDark),
  ]),
]

const segment = (side: number, name: string, from: Triple, to: Triple, start: number, end: number, colour: string, clinging: number) => [
  ...joint(name, [limb(mirror(side, from), mirror(side, to), start, end, colour, 1, 6), orb(end * 1.15, shellDark, mirror(side, to))]),
  ...joint('clinging', Array.from({ length: clinging }, (_, index) => {
    const along = (index + 0.5) / clinging
    const at = from.map((value, axis) => value + (to[axis] - value) * along) as Triple
    return locust(mirror(side, [at[0], at[1] + start * 0.75, at[2] + start * 0.45]), side * (index + 1) * 0.9, start * 0.8, index % 2 ? shell : shellPale)
  }).flat()),
]

const locustKing = () => [
  ...joint('throne', throne()),
  ...bothSides((side) => [
    ...segment(side, sided('leg', side), [0.6, 2.3, -0.5], [1.25, 2.45, 1.3], 0.55, 0.42, shell, 3),
    ...segment(side, sided('leg', side), [1.25, 2.45, 1.3], [1.4, 0.35, 1.75], 0.4, 0.24, shellPale, 2),
    ...joint(sided('leg', side), [block([0.75, 0.28, 1.1], shellDark, mirror(side, [1.42, 0.2, 2.05]))]),
    ...joint(sided('arm', side), [orb(0.72, shellPale, mirror(side, [1.85, 5.25, -0.4]), [1.2, 0.85, 1])]),
    ...segment(side, sided('arm', side), [2, 5.2, -0.4], [3.45, 3.9, 0], 0.46, 0.34, shell, 3),
    ...segment(side, sided('arm', side), [3.45, 3.9, 0], [3.2, 3.05, 1.35], 0.34, 0.22, shellPale, 1),
    ...joint(sided('arm', side), [-0.28, 0, 0.28].map((spread) => spike(mirror(side, [3.2, 3.05, 1.4]), mirror(side, [3.2 + spread, 2.55, 2.1]), 0.13, shellPale))),
    ...joint('clinging', locust(mirror(side, [1.9, 5.85, -0.3]), side * 1.6, 0.55, shellPale)),
  ]),
  part(tube(1.75, 0.72, 2.7, 7), shell, { at: [0, 4.15, -0.6], stretch: [1, 1, 0.62] }),
  part(tube(0.9, 0.95, 0.6, 7), shellDark, { at: [0, 2.6, -0.55], stretch: [1, 1, 0.75] }),
  ...joint('clinging', [3.3, 3.8, 4.9, 5.35].flatMap((y, row) => [-1, 0, 1].flatMap((column) => locust([column * (0.5 + row * 0.1) + (row % 2) * 0.2, y, 0.45 + (row > 1 ? 0.12 : -0.1)], column + row, 0.34, (column + row) % 2 ? shellDark : shellPale)))),
  orb(0.5, aqua, [0, 4.1, 0.25], [1, 1.2, 0.6], 2),
  ...joint('head', [
    rock(0.9, shell, [0, 6.2, -0.35], [0.95, 1.05, 0.9]),
    ...bothSides((side) => [
      orb(0.36, hollow, mirror(side, [0.45, 6.35, 0.3]), [1, 1.25, 0.8]),
      orb(0.2, aqua, mirror(side, [0.48, 6.38, 0.55]), [1, 1.3, 1], 3.2),
      limb(mirror(side, [0.3, 7, -0.1]), mirror(side, [1.4, 8.4, 0.5]), 0.09, 0.07, shellDark),
      limb(mirror(side, [1.4, 8.4, 0.5]), mirror(side, [2.5, 8.2, 1.2]), 0.07, 0.04, shellDark),
      spike(mirror(side, [0.2, 5.65, 0.35]), mirror(side, [0.32, 5.05, 0.7]), 0.19, shellPale),
    ]),
  ]),
  ...joint('crown', [
    part(arc(0.72, 0.13, Math.PI * 2, 10), gold, { at: [0, 6.95, -0.35], turn: [Math.PI / 2, 0, 0], glow: 1.8 }),
    ...[0, 1, 2, 3, 4, 5, 6].map((index) => {
      const angle = (index / 7) * Math.PI * 2
      return spike([Math.sin(angle) * 0.72, 7, -0.35 + Math.cos(angle) * 0.72], [Math.sin(angle) * 0.95, 7.7, -0.35 + Math.cos(angle) * 0.95], 0.15, gold, 1.8)
    }),
  ]),
  ...joint('clinging', ([[-3.2, 4.8, 0.4], [3.4, 5.6, -0.2], [-2.6, 6.6, -0.6], [2.7, 2, 1.8], [-3, 1.8, 1.5], [1.7, 7.2, 0.6]] as Triple[]).flatMap((at, index) => locust(at, index * 1.1, 0.4, shellPale))),
]

export const look: Creature = { build: locustKing, gait: { style: 'hover', height: 0.15 }, burst: { colour: gold, glow: 2 }, rig }
