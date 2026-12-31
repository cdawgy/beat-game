import { arc, bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'
import { bone, skeletonBody, soulGreen } from './skeletonBody'

const purple = '#7a3fe0'
const deepPurple = '#46248a'
const boneShade = '#a8a38c'
const ghoulHide = '#8fb8a0'
const ghoulDark = '#557a70'
const tailPink = '#c98aa8'

const boneRat = () => [
  orb(0.38, bone, [0, 0.38, -0.1], [0.9, 0.8, 1.45]),
  ...[-0.35, -0.1, 0.15].map((z) => block([0.62, 0.1, 0.09], deepPurple, [0, 0.62, z])),
  orb(0.27, bone, [0, 0.42, 0.55], [1, 0.9, 1.1], 1.1),
  spike([0, 0.4, 0.7], [0, 0.33, 1.15], 0.17, boneShade),
  ...eyes(soulGreen, 0.14, 0.53, 0.74, 0.12, 3.2),
  ...bothSides((side) => [
    orb(0.19, tailPink, mirror(side, [0.28, 0.72, 0.42]), [1, 1, 0.35]),
    block([0.13, 0.3, 0.16], boneShade, mirror(side, [0.3, 0.14, 0.25])),
    block([0.13, 0.3, 0.16], boneShade, mirror(side, [0.3, 0.14, -0.45])),
  ]),
  limb([0, 0.38, -0.6], [0.3, 0.3, -1.05], 0.09, 0.07, tailPink),
  limb([0.3, 0.3, -1.05], [0, 0.55, -1.5], 0.07, 0.03, tailPink),
]

const skeleton = () => [
  ...skeletonBody(),
  part(tube(0.3, 0.44, 0.26, 6), deepPurple, { at: [0, 2.34, 0] }),
  spike([0, 2.4, 0], [0, 2.8, -0.15], 0.12, purple),
  block([0.13, 1.35, 0.06], '#dbe8ff', [0.72, 1.55, 0.85], [0.75, 0, -0.2], 1.25),
  block([0.45, 0.1, 0.12], purple, [0.62, 1.12, 0.45], [0.75, 0, -0.2]),
  part(tube(0.55, 0.55, 0.12, 6), deepPurple, { at: [-0.72, 1.15, 0.55], turn: [Math.PI / 2, 0, -0.25] }),
  part(arc(0.5, 0.07, Math.PI * 2, 6), soulGreen, { at: [-0.74, 1.15, 0.62], turn: [0, -0.25, 0], glow: 1.3 }),
  orb(0.15, soulGreen, [-0.75, 1.15, 0.66], [1, 1, 0.6], 2.4),
]

const ghoul = () => [
  orb(0.62, ghoulHide, [0, 1.25, -0.25], [1, 0.85, 1.35]),
  orb(0.55, ghoulDark, [0, 1.45, 0.25], [1.25, 0.85, 0.9]),
  orb(0.4, ghoulHide, [0, 1.32, 1], [1, 0.9, 1.05]),
  block([0.42, 0.12, 0.3], '#241238', [0, 1.1, 1.27]),
  ...eyes('#d8ff5a', 0.18, 1.45, 1.36, 0.15, 3),
  ...[-0.75, -0.35, 0.05, 0.4].map((z) => spike([0, 1.6, z], [0, 2.15, z - 0.3], 0.14, bone)),
  ...bothSides((side) => [
    spike(mirror(side, [0.25, 1.5, 0.85]), mirror(side, [0.75, 1.9, 0.55]), 0.12, ghoulDark),
    limb(mirror(side, [0.55, 1.5, 0.35]), mirror(side, [1.2, 1.05, 0.65]), 0.18, 0.14, ghoulHide),
    limb(mirror(side, [1.2, 1.05, 0.65]), mirror(side, [1.05, 0.12, 1.5]), 0.14, 0.12, ghoulHide),
    ...[-0.18, 0, 0.18].map((spread) => spike(mirror(side, [1.05 + spread, 0.12, 1.5]), mirror(side, [1.05 + spread * 1.8, 0.04, 2]), 0.07, bone, 1.1)),
    limb(mirror(side, [0.4, 1.1, -0.7]), mirror(side, [0.85, 0.75, -0.45]), 0.2, 0.15, ghoulDark),
    limb(mirror(side, [0.85, 0.75, -0.45]), mirror(side, [0.7, 0.05, -1]), 0.14, 0.11, ghoulDark),
  ]),
  part(cone(0.55, 0.8, 5), deepPurple, { at: [0, 0.95, -0.9], turn: [-2, 0, 0] }),
]

const skeletonArcher = () => [
  ...skeletonBody(),
  part(cone(0.56, 0.95, 6), purple, { at: [0, 2.35, -0.16], turn: [-0.32, 0, 0] }),
  part(cone(0.7, 1.4, 6), deepPurple, { at: [0, 1.15, -0.34], turn: [0.22, 0, 0] }),
  part(arc(1.05, 0.08, Math.PI, 8), '#c98a3e', { turn: [Math.PI / 2, 0, 0], at: [0, 1.4, 0.55], glow: 1.1 }),
  block([2.1, 0.03, 0.03], '#eef4ff', [0, 1.4, 0.55]),
  limb([0, 1.4, 0.45], [0, 1.4, 1.9], 0.035, 0.035, bone),
  spike([0, 1.4, 1.85], [0, 1.4, 2.25], 0.12, soulGreen, 2.6),
  part(tube(0.17, 0.14, 0.85), '#8a5a2b', { at: [0.2, 1.55, -0.6], turn: [0, 0, -0.5] }),
  ...[0.36, 0.5].map((x) => spike([x, 1.85, -0.6], [x + 0.2, 2.25, -0.6], 0.1, soulGreen, 1.6)),
]

const skull = (size: number, at: [number, number, number]) => {
  const [x, y, z] = at
  return [
    orb(size, bone, at, [1, 1, 1], 1.1),
    block([size, size * 0.4, size * 0.7], boneShade, [x, y - size * 0.85, z + size * 0.35]),
    ...[-1, 1].map((side) => block([size * 0.32, size * 0.26, size * 0.2], soulGreen, [x + side * size * 0.36, y + size * 0.1, z + size * 0.86], [0, 0, 0], 3)),
  ]
}

const boneGolem = () => [
  rock(1.15, deepPurple, [0, 2.2, -0.2], [1.05, 1, 0.9]),
  orb(0.5, soulGreen, [0, 2.3, 0.85], [1, 1.15, 0.8], 2.6),
  ...bothSides((side) => [
    limb(mirror(side, [0.55, 1.6, 0]), mirror(side, [0.8, 0.15, 0.1]), 0.34, 0.45, bone),
    rock(0.42, boneShade, mirror(side, [0.82, 0.3, 0.2])),
    ...[1.65, 2.2, 2.75].map((height) => limb(mirror(side, [0.95, height, 0.1]), mirror(side, [0.15, height - 0.2, 1.3]), 0.16, 0.08, bone)),
    ...skull(0.5, mirror(side, [1.45, 3.35, 0])),
    limb(mirror(side, [1.5, 2.95, 0]), mirror(side, [2.15, 1.85, 0.4]), 0.3, 0.26, bone),
    limb(mirror(side, [2.15, 1.85, 0.4]), mirror(side, [2.15, 0.75, 1.1]), 0.3, 0.45, bone),
    rock(0.55, boneShade, mirror(side, [2.15, 0.65, 1.15])),
    ...[-0.25, 0.25].map((spread) => spike(mirror(side, [2.15 + spread, 0.6, 1.4]), mirror(side, [2.15 + spread * 1.8, 0.2, 2.2]), 0.17, bone)),
    spike(mirror(side, [1.3, 3.7, -0.3]), mirror(side, [2.3, 4.7, -0.7]), 0.24, bone),
    spike(mirror(side, [0.6, 3.2, -0.7]), mirror(side, [1, 4.55, -1.4]), 0.22, boneShade),
  ]),
  ...skull(0.7, [0, 3.75, 0.55]),
  ...ringOf(3, (_, index) => spike([0, 2.6 + index * 0.45, -0.9], [0, 3.1 + index * 0.55, -1.8], 0.2, bone)),
  sheet([[0, 1.5, 0.6], [-0.75, 1.5, 0.45], [0, 0.45, 0.6], [0.75, 1.5, 0.45]], purple),
]

export const crypt = {
  swarmling: { build: boneRat, gait: { style: 'scuttle', height: 0.18 } },
  footman: { build: skeleton, gait: { style: 'hop', height: 0.55 } },
  charger: { build: ghoul, gait: { style: 'gallop', height: 0.6 }, scale: 0.95 },
  shooter: { build: skeletonArcher, gait: { style: 'hop', height: 0.2 } },
  crusher: { build: boneGolem, gait: { style: 'stomp', height: 0.4 } },
} satisfies Partial<Record<EnemyRole, Creature>>
