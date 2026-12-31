import { arc, bothSides, part, tube, type Triple } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const mint = '#4affc4'
const gold = '#ffd84a'
const pink = '#ff84d0'
const violet = '#a070e0'
const plaster = '#e4e0d8'
const plasterShade = '#aca8b4'
const grey = '#a0a0b0'
const greyDark = '#64647a'
const dust = '#b8b0a0'
const wood = '#b08060'
const ink = '#262038'
const skin = '#c89878'

const plume = (from: Triple, to: Triple, width: number, hex: string, glow = 1.3) => {
  const mid = from.map((value, axis) => value + (to[axis] - value) * 0.55) as Triple
  return [
    sheet([from, [mid[0] - width, mid[1], mid[2]], to, [mid[0] + width, mid[1], mid[2]], from], hex, glow),
    limb(from, to, 0.03, 0.015, plaster),
  ]
}

const dustPlume = () => [
  rock(0.34, dust, [0, 0.4, 0]),
  rock(0.22, plasterShade, [0.28, 0.3, -0.18]),
  rock(0.18, dust, [-0.3, 0.55, -0.22]),
  rock(0.13, plasterShade, [-0.2, 0.22, -0.45]),
  rock(0.09, dust, [0.15, 0.2, -0.68]),
  ...eyes(ink, 0.13, 0.46, 0.3, 0.11, 1),
  ...plume([0, 0.66, -0.05], [0.05, 1.5, -0.4], 0.24, mint),
  ...plume([0.14, 0.6, -0.12], [0.5, 1.12, -0.45], 0.14, gold),
  ...plume([-0.14, 0.6, -0.12], [-0.45, 1.05, -0.45], 0.13, pink),
  ...bothSides((side) => [block([0.16, 0.08, 0.22], greyDark, mirror(side, [0.16, 0.06, 0.08]))]),
]

const greyDrummer = () => [
  ...bothSides((side) => [
    block([0.24, 0.65, 0.3], ink, mirror(side, [0.2, 0.33, 0])),
    block([0.28, 0.14, 0.42], greyDark, mirror(side, [0.2, 0.07, 0.07])),
    limb(mirror(side, [0.42, 1.6, 0]), mirror(side, [0.72, 1.28, 0.35]), 0.13, 0.11, grey),
    limb(mirror(side, [0.72, 1.28, 0.35]), mirror(side, [0.3, 1.5, 0.9]), 0.05, 0.04, wood),
    orb(0.11, gold, mirror(side, [0.28, 1.52, 0.93]), [1, 1, 1], 2),
    block([0.34, 0.14, 0.42], gold, mirror(side, [0.45, 1.76, 0]), [0, 0, -side * 0.25], 1.2),
  ]),
  part(tube(0.34, 0.3, 0.9, 7), grey, { at: [0, 1.22, -0.05] }),
  part(tube(0.52, 0.52, 0.55, 10), plaster, { at: [0, 1.08, 0.66] }),
  ...[0.82, 1.35].map((y) => part(tube(0.57, 0.57, 0.08, 10), violet, { at: [0, y, 0.66], glow: 1.3 })),
  part(tube(0.48, 0.48, 0.03, 10), dust, { at: [0, 1.4, 0.66] }),
  ...ringOf(5, (angle) => block([0.06, 0.46, 0.05], gold, [Math.sin(angle) * 0.54, 1.08, 0.66 + Math.cos(angle) * 0.54], [0, angle, 0.4], 1.3)),
  orb(0.29, skin, [0, 1.95, 0]),
  ...eyes(mint, 0.11, 1.97, 0.27, 0.09, 3),
  part(tube(0.26, 0.32, 0.5, 8), greyDark, { at: [0, 2.35, 0] }),
  part(tube(0.34, 0.34, 0.08, 8), gold, { at: [0, 2.16, 0], glow: 1.4 }),
  ...plume([0, 2.55, 0], [0, 3.1, -0.15], 0.16, mint),
]

const floatWheel = () => [
  part(arc(0.95, 0.17, Math.PI * 2, 10), wood, { at: [0, 1.12, 0.65], turn: [0, Math.PI / 2, 0] }),
  part(arc(1.1, 0.05, Math.PI * 2, 10), gold, { at: [0, 1.12, 0.65], turn: [0, Math.PI / 2, 0], glow: 1.5 }),
  ...ringOf(4, (angle, index) => block([0.14, 1.85, 0.13], index % 2 ? violet : mint, [0, 1.12, 0.65], [angle / 2 + 0.3, 0, 0], 1.2)),
  part(tube(0.28, 0.28, 0.9, 8), plaster, { at: [0, 1.12, 0.65], turn: [0, 0, Math.PI / 2] }),
  ...eyes(pink, 0.5, 1.2, 0.95, 0.22, 3.2),
  ...bothSides((side) => [
    limb(mirror(side, [0.5, 1.12, 0.65]), mirror(side, [0.55, 0.45, -1.1]), 0.12, 0.1, wood),
    spike(mirror(side, [0.45, 1.12, 0.65]), mirror(side, [0.95, 1.2, 0.75]), 0.18, gold, 1.4),
  ]),
  block([1.2, 0.14, 0.75], violet, [0, 0.55, -0.95], [0.2, 0.15, 0]),
  block([0.3, 0.1, 1], wood, [-0.35, 0.3, -1.65], [-0.1, -0.3, 0]),
  block([0.26, 0.1, 0.8], plasterShade, [0.35, 0.22, -1.7], [0.05, 0.45, 0]),
  ...plume([0, 0.65, -1], [0, 1.2, -2.3], 0.3, pink),
  ...plume([-0.4, 0.6, -0.9], [-0.95, 0.85, -1.9], 0.22, mint),
  ...plume([0.4, 0.6, -0.9], [0.95, 0.85, -1.9], 0.22, gold),
]

const quillDancer = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.1, 1, 0]), mirror(side, [0.16, 0.45, 0.15]), 0.07, 0.05, skin),
    limb(mirror(side, [0.16, 0.45, 0.15]), mirror(side, [0.14, 0.05, -0.05]), 0.05, 0.03, skin),
    ...[0.15, 0.55, 0.95].flatMap((angle, index) => plume(mirror(side, [0.2, 1.55, -0.15]), mirror(side, [0.2 + Math.cos(angle) * 1.6, 1.55 + Math.sin(angle) * 1.6, -0.4]), 0.22, [mint, gold, pink][index])),
    limb(mirror(side, [0.22, 1.6, 0.05]), mirror(side, [0.6, 1.25, 0.3]), 0.07, 0.04, skin),
    spike(mirror(side, [0.6, 1.25, 0.3]), mirror(side, [0.75, 1.3, 1]), 0.05, plaster, 1.8),
  ]),
  part(tube(0.18, 0.24, 0.6, 6), violet, { at: [0, 1.38, 0] }),
  part(tube(0.24, 0.55, 0.28, 9), pink, { at: [0, 1.03, 0], glow: 1.2 }),
  orb(0.23, skin, [0, 1.95, 0]),
  ...eyes('#fff6c0', 0.09, 1.96, 0.22, 0.08, 3),
  ...[-0.4, 0, 0.4].flatMap((x, index) => plume([x * 0.2, 2.1, 0], [x, 2.85 - Math.abs(x) * 0.5, -0.2], 0.11, index === 1 ? gold : mint, 1.5)),
]

const plasterGiant = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.5, 0]), mirror(side, [0.7, 0.2, 0.05]), 0.46, 0.38, plasterShade),
    block([0.78, 0.3, 1], violet, mirror(side, [0.72, 0.16, 0.2])),
    rock(0.55, violet, mirror(side, [1.3, 3.05, 0]), [1, 0.8, 1]),
    limb(mirror(side, [1.35, 2.95, 0]), mirror(side, [2.1, 2, 0.3]), 0.38, 0.3, plaster),
    limb(mirror(side, [2.1, 2, 0.3]), mirror(side, [2.05, 0.9, 0.8]), 0.3, 0.26, plasterShade),
    rock(0.46, plaster, mirror(side, [2.05, 0.78, 0.85])),
    ...plume(mirror(side, [1.35, 3.3, -0.2]), mirror(side, [2.4, 4.5, -0.7]), 0.36, mint),
    orb(0.22, pink, mirror(side, [0.55, 3.75, 1.3]), [1, 1, 0.6], 1.5),
  ]),
  part(tube(1.25, 0.8, 1.9, 8), plaster, { at: [0, 2.35, 0], stretch: [1, 1, 0.8] }),
  part(tube(0.88, 0.92, 0.3, 8), gold, { at: [0, 1.5, 0], stretch: [1, 1, 0.82], glow: 1.2 }),
  block([0.08, 1.2, 0.05], ink, [0.3, 2.45, 0.95], [-0.2, 0, 0.5]),
  block([0.08, 0.7, 0.05], ink, [-0.45, 2.1, 0.86], [-0.2, 0, -0.7]),
  rock(1.15, plaster, [0, 4.15, 0.35], [0.98, 1.02, 0.95]),
  ...bothSides((side) => [block([0.4, 0.3, 0.2], ink, mirror(side, [0.4, 4.35, 1.3]))]),
  ...eyes(gold, 0.4, 4.35, 1.42, 0.16, 3.2),
  spike([0, 4.3, 1.35], [0, 3.95, 1.95], 0.2, plasterShade),
  block([0.85, 0.16, 0.14], ink, [0, 3.55, 1.3], [0, 0, 0.08]),
  block([0.08, 0.6, 0.05], ink, [-0.45, 4.95, 1.1], [-0.45, 0, -0.5]),
  part(tube(0.55, 0.75, 0.45, 8), pink, { at: [0, 5.25, 0.2], glow: 1.2 }),
  ...[-2, -1, 0, 1, 2].flatMap((step) => plume([step * 0.25, 5.4, 0.1], [step * 0.75, 6.5 - Math.abs(step) * 0.3, -0.35], 0.24, [mint, gold, pink][Math.abs(step)])),
]

export const featherAvenue = {
  swarmling: { build: dustPlume, gait: { style: 'hop', height: 0.55 } },
  footman: { build: greyDrummer, gait: { style: 'stomp', height: 0.3 } },
  charger: { build: floatWheel, gait: { style: 'gallop', height: 0.25 } },
  shooter: { build: quillDancer, gait: { style: 'flutter', height: 0.35, elevation: 0.3 }, wings: { root: 0.22, floor: 1.3, strength: 0.8 } },
  crusher: { build: plasterGiant, gait: { style: 'lumber', height: 0.3 } },
} satisfies Partial<Record<EnemyRole, Creature>>
