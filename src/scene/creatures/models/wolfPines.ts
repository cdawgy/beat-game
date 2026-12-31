import { bothSides, part, tube } from '../parts'
import type { Creature } from '../creature'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../shapes'
import type { EnemyRole } from '../../../world/state'

const pale = '#b4bcd0'
const weasel = '#c4c0b4'
const fur = '#8a6a54'
const furDark = '#4c3a3c'
const wolf = '#7a82a0'
const wolfDark = '#444a68'
const bear = '#5a4044'
const bearDark = '#382a34'
const skin = '#c09880'
const amber = '#ffcf80'
const frost = '#a8c8ff'
const raven = '#1c1424'
const ravenLit = '#54385c'

const snowWeasel = () => [
  ...[0, 1, 2, 3].map((index) => rock(0.19 - (index % 2) * 0.01, weasel, [0, 0.28 + Math.sin(index * 1.6) * 0.09, -0.36 + index * 0.24], [0.95, 0.9, 1.35])),
  rock(0.19, weasel, [0, 0.42, 0.62]),
  spike([0, 0.4, 0.72], [0, 0.36, 0.98], 0.09, weasel),
  ...eyes('#301c20', 0.09, 0.47, 0.77, 0.07, 1),
  ...bothSides((side) => [
    spike(mirror(side, [0.1, 0.55, 0.56]), mirror(side, [0.17, 0.74, 0.5]), 0.07, fur),
    ...[-0.3, 0.4].map((z) => limb(mirror(side, [0.13, 0.24, z]), mirror(side, [0.19, 0.02, z + 0.06]), 0.055, 0.04, furDark)),
  ]),
  limb([0, 0.3, -0.5], [0, 0.55, -0.92], 0.11, 0.08, weasel),
  spike([0, 0.55, -0.9], [0, 0.72, -1.12], 0.09, '#2c2030'),
]

const pineHunter = () => [
  ...bothSides((side) => [block([0.24, 0.6, 0.28], furDark, mirror(side, [0.18, 0.3, 0])), block([0.3, 0.2, 0.4], bearDark, mirror(side, [0.18, 0.1, 0.06]))]),
  part(tube(0.34, 0.45, 0.85, 6), fur, { at: [0, 1.02, 0] }),
  part(tube(0.47, 0.48, 0.14, 6), pale, { at: [0, 0.66, 0] }),
  part(tube(0.5, 0.42, 0.24, 6), pale, { at: [0, 1.52, 0] }),
  orb(0.28, skin, [0, 1.82, 0.04]),
  rock(0.34, fur, [0, 1.96, -0.08]),
  ...eyes('#301c20', 0.1, 1.84, 0.29, 0.08, 1),
  ...bothSides((side) => [
    spike(mirror(side, [0.2, 2.15, -0.08]), mirror(side, [0.34, 2.45, -0.08]), 0.1, fur),
    limb(mirror(side, [0.4, 1.45, 0]), mirror(side, [0.62, 1.1, 0.25]), 0.13, 0.1, fur),
  ]),
  limb([0.66, 0.3, 0.45], [0.66, 2.6, 0.15], 0.05, 0.05, furDark),
  spike([0.66, 2.55, 0.16], [0.66, 3.1, 0.09], 0.13, frost, 1.5),
  part(tube(0.4, 0.4, 0.12, 8), amber, { at: [-0.68, 1.15, 0.36], turn: [Math.PI / 2, 0, 0] }),
  part(tube(0.14, 0.14, 0.16, 6), bearDark, { at: [-0.68, 1.15, 0.38], turn: [Math.PI / 2, 0, 0] }),
]

const greyWolf = () => [
  rock(0.48, wolf, [0, 0.95, 0.4], [0.95, 1, 1.15]),
  rock(0.38, wolfDark, [0, 0.88, -0.3], [0.9, 0.9, 1.4]),
  rock(0.36, wolf, [0, 0.9, -0.82]),
  ...[0.5, 0.1, -0.3].map((z, index) => spike([0, 1.25 - index * 0.07, z], [0, 1.65 - index * 0.14, z - 0.3], 0.18, wolfDark)),
  rock(0.32, wolf, [0, 1.18, 1.05]),
  block([0.24, 0.2, 0.5], pale, [0, 1.06, 1.43], [0.1, 0, 0]),
  block([0.16, 0.12, 0.1], bearDark, [0, 1.12, 1.7]),
  ...eyes(amber, 0.15, 1.25, 1.33, 0.12, 2.8),
  ...bothSides((side) => [
    spike(mirror(side, [0.18, 1.4, 0.98]), mirror(side, [0.28, 1.82, 0.85]), 0.12, wolfDark),
    limb(mirror(side, [0.3, 0.85, 0.6]), mirror(side, [0.34, 0.06, 1.05]), 0.14, 0.07, wolf),
    limb(mirror(side, [0.3, 0.9, -0.8]), mirror(side, [0.36, 0.5, -1.25]), 0.17, 0.1, wolfDark),
    limb(mirror(side, [0.36, 0.5, -1.25]), mirror(side, [0.34, 0.05, -1.15]), 0.1, 0.07, wolfDark),
  ]),
  limb([0, 1, -1.05], [0, 1.1, -1.75], 0.2, 0.16, wolf),
  spike([0, 1.1, -1.72], [0, 0.95, -2.2], 0.18, pale),
]

const snowOwl = () => [
  rock(0.45, pale, [0, 1.75, 0], [0.95, 1.2, 0.9]),
  rock(0.36, pale, [0, 2.4, 0.08], [1.15, 0.95, 1]),
  ...eyes(amber, 0.15, 2.45, 0.42, 0.16, 2.6),
  spike([0, 2.38, 0.42], [0, 2.18, 0.56], 0.08, '#c89040'),
  ...bothSides((side) => [
    spike(mirror(side, [0.22, 2.65, 0]), mirror(side, [0.42, 2.95, -0.05]), 0.09, wolf),
    sheet([mirror(side, [0.32, 2.05, 0]), mirror(side, [1.15, 2.5, -0.1]), mirror(side, [1.95, 2.3, -0.2]), mirror(side, [1.5, 1.95, -0.2]), mirror(side, [1.7, 1.65, -0.25]), mirror(side, [1.05, 1.65, -0.15]), mirror(side, [0.3, 1.55, 0])], pale),
    sheet([mirror(side, [1.15, 2.48, -0.06]), mirror(side, [1.95, 2.3, -0.16]), mirror(side, [1.5, 1.98, -0.16])], wolf),
    limb(mirror(side, [0.18, 1.3, 0]), mirror(side, [0.2, 0.95, 0.15]), 0.08, 0.06, '#c89040'),
    ...[-0.1, 0.1].map((x) => spike(mirror(side, [0.2 + x * 0.5, 0.95, 0.15]), mirror(side, [0.2 + x, 0.8, 0.35]), 0.05, bearDark)),
  ]),
  ...[-0.2, 0, 0.2].map((x) => block([0.09, 0.09, 0.06], wolfDark, [x, 1.75 - Math.abs(x), 0.43])),
  spike([0, 1.4, -0.25], [0, 0.95, -0.7], 0.22, wolf),
]

const caveBear = () => [
  rock(1.25, bear, [0, 2.2, -0.45], [1.15, 1.1, 1.2]),
  rock(1.15, bear, [0, 2.55, 0.55], [1.2, 1.1, 0.95]),
  rock(0.75, bearDark, [0, 3.55, -0.2], [1.2, 0.7, 1.1]),
  rock(0.68, bear, [0, 3.1, 1.55]),
  block([0.6, 0.45, 0.6], fur, [0, 2.9, 2.15]),
  block([0.3, 0.22, 0.16], '#1c1420', [0, 3.05, 2.46]),
  ...eyes(amber, 0.3, 3.32, 2.12, 0.18, 2.8),
  ...[-0.18, 0.18].map((x) => spike([x, 2.72, 2.35], [x, 2.35, 2.4], 0.09, pale, 1.2)),
  ...bothSides((side) => [
    orb(0.24, bearDark, mirror(side, [0.55, 3.7, 1.4])),
    limb(mirror(side, [1.1, 2.6, 0.75]), mirror(side, [1.55, 0.45, 1.25]), 0.55, 0.45, bear, 1, 7),
    block([0.9, 0.45, 1.1], bearDark, mirror(side, [1.55, 0.22, 1.45])),
    ...[-0.25, 0, 0.25].map((x) => spike(mirror(side, [1.55 + x, 0.2, 1.95]), mirror(side, [1.55 + x, 0.04, 2.35]), 0.09, pale)),
    limb(mirror(side, [0.9, 2.1, -1.05]), mirror(side, [1.3, 0.45, -1.25]), 0.65, 0.45, bearDark, 1, 7),
    block([0.85, 0.42, 1.05], bearDark, mirror(side, [1.3, 0.2, -1.1])),
  ]),
  orb(0.28, bearDark, [0, 2.3, -1.85]),
  rock(0.3, pale, [0.1, 3.95, -0.3], [1.6, 0.35, 1.4]),
]

const pineRaven = () => [
  orb(0.3, raven, [0, 0.85, -0.05], [0.9, 0.85, 1.6]),
  orb(0.23, raven, [0, 1.02, 0.48]),
  spike([0, 1.02, 0.62], [0, 0.92, 1.25], 0.14, '#8c80a0'),
  ...eyes(amber, 0.13, 1.08, 0.66, 0.09, 2.6),
  ...bothSides((side) => [
    sheet([mirror(side, [0.22, 0.92, 0.3]), mirror(side, [1.0, 1.0, 0.35]), mirror(side, [1.15, 0.95, -0.3]), mirror(side, [0.22, 0.86, -0.35])], raven),
    limb(mirror(side, [0.22, 0.94, 0.3]), mirror(side, [1.0, 1.02, 0.35]), 0.08, 0.05, ravenLit),
    ...[0, 1, 2].map((index) => spike(mirror(side, [0.95, 0.99, 0.25 - index * 0.25]), mirror(side, [1.75 - index * 0.12, 0.99, 0.15 - index * 0.42]), 0.09, index % 2 ? raven : ravenLit)),
    spike(mirror(side, [0.06, 0.82, -0.4]), mirror(side, [0.32, 0.8, -1.15]), 0.13, ravenLit),
  ]),
  spike([0, 0.83, -0.4], [0, 0.8, -1.3], 0.17, raven),
]

export const wolfPines = {
  swarmling: { build: snowWeasel, gait: { style: 'scuttle', height: 0.22 }, scale: 1.1, burst: { colour: frost, glow: 1.4 } },
  footman: { build: pineHunter, gait: { style: 'lumber', height: 0.18 } },
  charger: { build: greyWolf, gait: { style: 'gallop', height: 0.4 } },
  shooter: { build: snowOwl, gait: { style: 'flutter', height: 0.25, elevation: 0.3 }, wings: { root: 0.35, floor: 1.4, strength: 0.35 } },
  crusher: { build: caveBear, gait: { style: 'stomp', height: 0.3 } },
  drifter: { build: pineRaven, gait: { style: 'flutter', height: 0.3, elevation: 1.5 }, wings: { root: 0.25, floor: 0.4, strength: 1.1 } },
} satisfies Partial<Record<EnemyRole, Creature>>
