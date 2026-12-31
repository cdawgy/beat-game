import { bothSides, cone, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, ringOf, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const sand = '#ffc99a'
const sandDark = '#d98c5e'
const mud = '#a87a68'
const mudDark = '#6e4a44'
const skateTop = '#c8d4ea'
const skateDeep = '#7f8fb8'
const clamShell = '#f4e2d0'
const clamRib = '#d9a488'
const pearl = '#9ffff0'
const driftwood = '#d9c4a4'
const driftDark = '#96806a'
const weed = '#4fc08a'

const sandFlea = () => [
  orb(0.34, sand, [0, 0.62, -0.05], [0.7, 1, 1.15]),
  ...[-0.3, -0.05, 0.2].map((z, index) => block([0.5, 0.09, 0.1], sandDark, [0, 0.95 - index * 0.04, z])),
  orb(0.2, sandDark, [0, 0.62, 0.42]),
  ...eyes(pearl, 0.11, 0.7, 0.58, 0.1, 3),
  spike([0, 0.55, -0.4], [0, 0.2, -0.9], 0.14, sandDark),
  ...bothSides((side) => [
    limb(mirror(side, [0.2, 0.55, -0.15]), mirror(side, [0.55, 0.8, -0.45]), 0.09, 0.07, mud),
    limb(mirror(side, [0.55, 0.8, -0.45]), mirror(side, [0.5, 0.04, -0.05]), 0.07, 0.03, mud),
    limb(mirror(side, [0.15, 0.45, 0.2]), mirror(side, [0.4, 0.03, 0.45]), 0.05, 0.03, mud),
    limb(mirror(side, [0.08, 0.78, 0.5]), mirror(side, [0.35, 1.25, 0.8]), 0.03, 0.015, sand),
  ]),
]

const mudwalker = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.28, 1, 0]), mirror(side, [0.34, 0.14, 0.05]), 0.2, 0.26, mudDark),
    rock(0.28, mud, mirror(side, [0.34, 0.16, 0.14]), [1, 0.6, 1.4]),
    limb(mirror(side, [0.5, 1.95, 0]), mirror(side, [0.92, 1.25, 0.2]), 0.2, 0.16, mud),
    limb(mirror(side, [0.92, 1.25, 0.2]), mirror(side, [0.86, 0.5, 0.5]), 0.16, 0.24, mudDark),
  ]),
  rock(0.66, mud, [0, 1.55, 0], [0.95, 1.15, 0.8]),
  rock(0.34, mudDark, [0.3, 1.95, -0.3]),
  orb(0.38, sandDark, [0, 2.4, 0.22], [1, 0.85, 1]),
  ...eyes(pearl, 0.16, 2.46, 0.56, 0.14, 3.2),
  block([0.34, 0.08, 0.1], '#2a1c22', [0, 2.24, 0.55]),
  ...[[-0.35, 2.55, -0.1], [0.05, 2.75, 0], [0.42, 2.45, -0.2]].map(([x, y, z]) => spike([x * 0.6, y - 0.35, z], [x, y + 0.35, z - 0.25], 0.09, weed)),
  sheet([[0, 2.05, -0.45], [-0.55, 1.8, -0.5], [-0.3, 0.8, -0.75], [0, 1.15, -0.7], [0.3, 0.7, -0.75], [0.55, 1.8, -0.5]], weed),
]

const skate = () => [
  sheet([[0, 1.05, 0], [0, 0.85, 1.35], [1.75, 0.75, -0.1], [0.45, 0.8, -0.75], [0, 0.85, -0.95], [-0.45, 0.8, -0.75], [-1.75, 0.75, -0.1], [0, 0.85, 1.35]], skateTop, 1.05),
  orb(0.46, skateDeep, [0, 0.92, 0.1], [1, 0.55, 1.6]),
  spike([0, 0.9, 0.8], [0, 0.85, 1.75], 0.22, skateTop),
  ...eyes(pearl, 0.24, 1.2, 0.55, 0.16, 3.2),
  ...[-0.45, -0.1, 0.25].map((z) => spike([0, 1.1, z], [0, 1.45, z - 0.2], 0.09, sand)),
  limb([0, 0.88, -0.8], [0, 0.95, -1.75], 0.14, 0.09, skateDeep),
  limb([0, 0.95, -1.75], [0, 1.35, -2.45], 0.09, 0.04, skateDeep),
  spike([0, 1.3, -2.35], [0, 1.75, -2.75], 0.12, sand),
  ...bothSides((side) => [orb(0.17, sand, mirror(side, [0.9, 0.93, -0.05]), [1, 0.35, 1], 1.1), limb(mirror(side, [0.25, 0.8, -0.3]), mirror(side, [0.4, 0.05, -0.1]), 0.09, 0.05, skateDeep)]),
]

const fanShell = (lift: number, tilt: number, colour: string) => {
  const rim = ringOf(9, (_, index) => {
    const angle = -1.45 + (index / 8) * 2.9
    return [Math.sin(angle) * 1.15, lift + Math.cos(angle) * tilt, -0.45 + Math.cos(angle) * 0.95] as [number, number, number]
  })
  return [sheet([[0, lift + 0.12, -0.55], ...rim], colour), ...rim.filter((_, index) => index % 2 === 0).map((end) => limb([0, lift + 0.14, -0.55], end, 0.09, 0.05, clamRib))]
}

const spittingClam = () => [
  ...fanShell(0.45, 0.05, clamShell),
  ...fanShell(0.75, 1.35, clamShell),
  orb(0.42, sandDark, [0, 0.68, 0], [1.3, 0.55, 1]),
  orb(0.3, pearl, [0, 1, 0.2], [1, 1, 1], 2.2),
  part(tube(0.14, 0.24, 0.65, 7), '#c8708a', { at: [0, 0.92, 0.75], turn: [1.3, 0, 0] }),
  ...bothSides((side) => [
    limb(mirror(side, [0.35, 0.9, 0.1]), mirror(side, [0.55, 1.55, 0.3]), 0.07, 0.05, sandDark),
    orb(0.14, '#fff4e0', mirror(side, [0.55, 1.62, 0.32])),
    block([0.08, 0.09, 0.05], '#1c1826', mirror(side, [0.55, 1.62, 0.45])),
    limb(mirror(side, [0.5, 0.55, 0.2]), mirror(side, [0.85, 0.05, 0.45]), 0.12, 0.07, sandDark),
    limb(mirror(side, [0.45, 0.55, -0.4]), mirror(side, [0.8, 0.05, -0.6]), 0.12, 0.07, sandDark),
  ]),
]

const driftwoodHulk = () => [
  ...bothSides((side) => [
    limb(mirror(side, [0.45, 1.8, 0]), mirror(side, [0.85, 0.05, 0.15]), 0.38, 0.28, driftDark),
    limb(mirror(side, [0.85, 0.3, 0.15]), mirror(side, [1.3, 0.05, 0.7]), 0.18, 0.08, driftwood),
    limb(mirror(side, [0.8, 3, 0]), mirror(side, [1.9, 2.4, 0.3]), 0.4, 0.3, driftwood),
    limb(mirror(side, [1.9, 2.4, 0.3]), mirror(side, [2.15, 0.9, 0.9]), 0.3, 0.42, driftDark),
    ...[-0.25, 0.2].map((spread) => spike(mirror(side, [2.15, 0.9, 0.9]), mirror(side, [2.3 + spread, 0.15, 1.35]), 0.16, driftwood)),
  ]),
  limb([0, 1.4, 0], [0, 3.4, -0.15], 0.75, 1.05, driftDark, 1, 7),
  limb([-0.65, 2, 0.55], [0.75, 3.15, 0.65], 0.2, 0.18, driftwood),
  limb([0.7, 1.9, 0.55], [-0.7, 3.1, 0.7], 0.2, 0.18, driftwood),
  orb(0.34, pearl, [0, 2.55, 0.8], [1, 1, 0.7], 2.4),
  rock(0.55, driftwood, [0, 3.9, 0.3], [1, 0.85, 0.9]),
  ...eyes(pearl, 0.22, 3.95, 0.8, 0.2, 3.4),
  limb([-0.2, 4.2, 0], [-1.25, 5.3, -0.2], 0.2, 0.06, driftwood),
  limb([-0.85, 4.9, -0.12], [-0.7, 5.6, 0.1], 0.1, 0.04, driftwood),
  limb([0.3, 4.2, -0.2], [1.1, 4.9, -0.6], 0.17, 0.05, driftwood),
  part(cone(0.35, 0.6, 5), clamRib, { at: [-0.9, 3.65, 0.2] }),
  sheet([[0.9, 3.35, 0.2], [1.55, 3, 0.3], [1.35, 1.6, 0.5], [1.05, 2.1, 0.45], [0.85, 1.5, 0.45]], weed),
]

export const tideFlats = {
  swarmling: { build: sandFlea, gait: { style: 'hop', height: 0.6 } },
  footman: { build: mudwalker, gait: { style: 'lumber', height: 0.3 } },
  charger: { build: skate, gait: { style: 'gallop', height: 0.35 } },
  shooter: { build: spittingClam, gait: { style: 'hop', height: 0.35 } },
  crusher: { build: driftwoodHulk, gait: { style: 'stomp', height: 0.4 }, scale: 0.9 },
} satisfies Partial<Record<EnemyRole, Creature>>
