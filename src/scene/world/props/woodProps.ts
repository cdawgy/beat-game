import { ball, box, buildProp, cone, dome, glow, hoop, rock, tube } from '../parts'

export const twistedTree = () =>
  buildProp([
    tube('#6a4a70', 0.7, 1.15, 2.6, [0, 1.3, 0], [0, 0, 0.14]),
    tube('#7a5680', 0.45, 0.7, 2.6, [-0.05, 3.6, 0], [0, 0, -0.35]),
    tube('#7a5680', 0.18, 0.4, 2.6, [1.3, 4.6, 0.2], [0.3, 0, -1]),
    tube('#7a5680', 0.16, 0.35, 2.4, [-0.9, 4.5, -0.3], [-0.4, 0, 0.9]),
    ball('#2a8a86', [1.9, 1, 1.9], [0.3, 5.6, 0]),
    ball('#4a72b0', [1.3, 0.8, 1.3], [2.3, 5.4, 0.4]),
    ball('#7a5ab8', [1.2, 0.75, 1.2], [-1.8, 5.2, -0.5]),
    ...[0, 1, 2, 3, 4].map((root) => cone('#5a3e64', 0.3, 1.9, [Math.cos(root * 1.26) * 1.25, 0.15, Math.sin(root * 1.26) * 1.25], [Math.sin(root * 1.26) * 1.45, 0, -Math.cos(root * 1.26) * 1.45], 5)),
  ])

export const giantMushroom = (cap: string) =>
  buildProp([
    tube('#b8b0d0', 0.28, 0.48, 2.3, [0, 1.15, 0], [0, 0, 0.08]),
    glow(dome(cap, 1.5, 0.65, [-0.1, 2.15, 0])),
    tube('#2a1c40', 1.48, 1.3, 0.14, [-0.1, 2.12, 0], undefined, 9),
    ...[[0.7, 0.3], [-0.8, -0.2], [0.1, -0.8], [-0.2, 0.75]].map(([x, z]) => glow(ball('#c8f8ff', [0.16, 0.08, 0.16], [x - 0.1, 2.95, z]))),
    tube('#b8b0d0', 0.1, 0.16, 0.9, [1.05, 0.45, 0.3]),
    glow(dome(cap, 0.5, 0.7, [1.05, 0.85, 0.3])),
  ])

export const smallMushrooms = (cap: string) =>
  buildProp(
    [[0, 0, 0.3], [0.35, 0.18, 0.2], [-0.2, 0.3, 0.16]].flatMap(([x, z, radius]) => [
      tube('#8a86a8', 0.05, 0.08, radius, [x, radius / 2, z]),
      glow(dome(cap, radius * 0.8, 0.7, [x, radius, z])),
    ]),
  )

export const mossStump = () =>
  buildProp([
    tube('#3e2e48', 0.75, 1, 1, [0, 0.5, 0], undefined, 8),
    tube('#2f7a58', 0.78, 0.78, 0.18, [0, 1.06, 0], undefined, 8),
    hoop('#7a5680', 0.8, 0.2, Math.PI, [0.6, 0, 0.3], [0, 0.8, 0]),
  ])

export const ruinStone = () =>
  buildProp([
    box('#6a7298', [2.2, 4.2, 1.1], [0, 2.1, 0], [0, 0, 0.04]),
    box('#2f7a62', [2.3, 0.3, 1.2], [0.05, 4.3, 0], [0, 0, 0.12]),
    rock('#5a6288', [0.7, 0.45, 0.6], [1.5, 0.3, 0.6]),
    glow(hoop('#60f0d8', 0.5, 0.07, Math.PI * 1.6, [0, 2.5, 0.58])),
  ])

export const fallenStone = () => buildProp([box('#565e84', [3.4, 0.7, 1.2], [0, 0.35, 0], [0, 0.2, 0.05]), box('#2f7a62', [1.4, 0.12, 1.25], [0.6, 0.73, 0])])

export const thornRoot = () =>
  buildProp([
    hoop('#3c2a4c', 1.1, 0.2, Math.PI, [0, -0.2, 0]),
    hoop('#342442', 0.7, 0.14, Math.PI, [0.9, -0.1, 0.5], [0, 1.1, 0]),
    rock('#2a6a50', [0.6, 0.25, 0.6], [-0.9, 0.1, 0.3]),
  ])
