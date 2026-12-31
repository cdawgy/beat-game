import { block, eyes, limb, mirror, orb } from '../shapes'

export const bone = '#d9d4bf'
export const soulGreen = '#35e0a0'

export const skeletonBody = () => [
  ...[-1, 1].flatMap((side) => [
    block([0.15, 0.75, 0.15], bone, mirror(side, [0.2, 0.38, 0])),
    limb(mirror(side, [0.38, 1.5, 0]), mirror(side, [0.62, 1.05, 0.42]), 0.08, 0.07, bone),
  ]),
  ...eyes(soulGreen, 0.14, 2, 0.35, 0.14, 3),
  block([0.5, 0.18, 0.26], bone, [0, 0.82, 0]),
  block([0.13, 0.75, 0.12], bone, [0, 1.2, -0.05]),
  ...[1.12, 1.32, 1.52].map((height, rib) => block([0.46 + rib * 0.15, 0.09, 0.36], bone, [0, height, 0])),
  orb(0.4, bone, [0, 1.98, 0.02], [1, 1, 1], 1.1),
  block([0.26, 0.16, 0.24], bone, [0, 1.66, 0.13]),
]
