import { box, buildProp, cone, gem, glow, hoop, rock, tube } from '../parts'

export const obsidianSpikes = () =>
  buildProp([
    cone('#3a2c4c', 0.8, 3.8, [0, 1.8, 0], [0, 0, 0.12], 5),
    cone('#2c2238', 0.55, 2.4, [0.85, 1.1, 0.25], [0, 0, -0.4], 5),
    cone('#4a3860', 0.45, 1.8, [-0.75, 0.8, -0.3], [-0.3, 0, 0.5], 5),
    glow(tube('#ff8a1e', 1.25, 1.35, 0.08, [0, 0.05, 0], undefined, 7)),
  ])

export const ribCage = () =>
  buildProp([
    ...[-1, 0, 1].map((slot) => hoop('#d8ccb0', 1.55 - Math.abs(slot) * 0.25, 0.17, Math.PI * 0.85, [0, 0.1, slot * 0.85], [0, 0, 0.08])),
    tube('#c4b89c', 0.2, 0.2, 2.6, [-0.1, 0.2, 0], [Math.PI / 2, 0, 0]),
  ])

export const emberRock = () =>
  buildProp([
    rock('#2e2430', [0.9, 0.65, 0.85], [0, 0.4, 0]),
    glow(gem('#ffb02a', [0.14, 0.5, 0.14], [0.35, 0.85, 0.2], [0, 0, -0.4])),
    glow(gem('#ff8a1e', [0.1, 0.35, 0.1], [-0.4, 0.75, -0.1], [0, 0, 0.5])),
  ])

export const basaltColumns = () =>
  buildProp(
    [[0, 0, 2.6], [1.3, 0.5, 1.6], [-1.1, 0.8, 1], [0.3, -1.3, 2], [-1, -0.8, 3.2]].map(([x, z, height]) => tube('#3a2e3c', 0.8, 0.85, height, [x, height / 2 - 0.8, z])),
  )

export const dragonSkull = () =>
  buildProp([
    rock('#d8ccb0', [2.2, 1.4, 2], [0, 1.2, 0]),
    box('#c8bc9e', [2, 0.9, 2.8], [0, 0.8, 2.2], [0.12, 0, 0]),
    cone('#b0a488', 0.55, 4, [-2, 2.4, -1], [-0.9, 0, 0.7], 5),
    cone('#b0a488', 0.55, 4, [2, 2.4, -1], [-0.9, 0, -0.7], 5),
    ...[-0.8, -0.3, 0.3, 0.8].map((x) => cone('#e8dcc0', 0.14, 0.7, [x, 0.2, 3.45], [Math.PI, 0, 0], 4)),
    glow(box('#ffb02a', [0.55, 0.3, 0.2], [-0.8, 1.6, 1.7], [0, 0, -0.3])),
    glow(box('#ffb02a', [0.55, 0.3, 0.2], [0.8, 1.6, 1.7], [0, 0, 0.3])),
  ])

export const boneArc = () => buildProp([hoop('#d8ccb0', 3.2, 0.34, Math.PI * 0.6, [0, -0.3, 0], [0, 0, Math.PI * 0.12]), rock('#2e2430', [1.1, 0.6, 1], [2.9, 0.1, 0])])
