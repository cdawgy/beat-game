import { ball, box, buildProp, cone, dome, gem, glow, tube } from '../parts'

export const sleeper = () =>
  buildProp([
    ball('#4a4478', [0.85, 0.12, 1.5], [0, 0.06, 0]),
    box('#8a80c0', [0.85, 0.32, 1.35], [0, 0.26, 0.2]),
    box('#b06a94', [0.95, 0.2, 0.9], [0, 0.42, 0.45], [0, 0.08, 0]),
    ball('#f0d0c4', [0.3, 0.26, 0.3], [0, 0.34, -0.72]),
    ball('#5a3a6a', [0.34, 0.2, 0.34], [0, 0.44, -0.86]),
    box('#e8e0ff', [0.8, 0.14, 0.55], [0, 0.14, -0.82]),
    box('#3a2a4a', [0.11, 0.03, 0.04], [-0.11, 0.6, -0.66]),
    box('#3a2a4a', [0.11, 0.03, 0.04], [0.11, 0.6, -0.66]),
  ])

export const dreamFlowers = (petal: string) =>
  buildProp(
    [[0, 0, 0.9], [0.45, 0.3, 0.65], [-0.4, 0.35, 0.5], [0.1, -0.45, 0.7]].flatMap(([x, z, height]) => [
      tube('#4a6a80', 0.035, 0.05, height, [x, height / 2, z]),
      glow(dome(petal, 0.2, 0.55, [x, height, z])),
      gem('#fff0c0', [0.07, 0.1, 0.07], [x, height + 0.14, z]),
    ]),
  )

export const giantBloom = () =>
  buildProp([
    tube('#4a6a80', 0.14, 0.24, 2.4, [0, 1.2, 0], [0, 0, 0.12]),
    ...[0, 1, 2, 3, 4].map((petal) => cone(petal % 2 ? '#d880b0' : '#f0a8cc', 0.55, 1.4, [-0.14 + Math.sin(petal * 1.257) * 0.75, 2.8, Math.cos(petal * 1.257) * 0.75], [-Math.cos(petal * 1.257) * -0.9, 0, -Math.sin(petal * 1.257) * 0.9], 4)),
    glow(ball('#c86890', [0.4, 0.3, 0.4], [-0.14, 2.55, 0])),
    cone('#5a7890', 0.5, 1.3, [0.5, 0.45, 0.3], [0, 0, -0.9], 4),
  ])

export const forgottenBed = () =>
  buildProp([
    box('#6a5478', [1.7, 0.45, 2.6], [0, 0.45, 0]),
    box('#c8c0f0', [1.55, 0.25, 2.4], [0, 0.78, 0]),
    box('#e8e4ff', [1.1, 0.22, 0.55], [0, 0.98, -0.85]),
    box('#8a6a90', [1.7, 1.3, 0.2], [0, 0.95, -1.35]),
    box('#8a6a90', [1.7, 0.75, 0.2], [0, 0.68, 1.35]),
    ...[-0.75, 0.75].flatMap((x) => [-1.35, 1.35].map((z) => gem('#e0b0d0', [0.16, 0.2, 0.16], [x, z < 0 ? 1.75 : 1.2, z]))),
  ])

export const loosePillow = () =>
  buildProp([
    ball('#d0c8f4', [0.75, 0.3, 0.55], [0, 0.28, 0]),
    ball('#f0c0d8', [0.55, 0.24, 0.42], [0.4, 0.55, 0.15]),
  ])

export const tallReeds = () =>
  buildProp(
    [0, 1, 2, 3, 4].flatMap((stem) => {
      const x = Math.sin(stem * 2.4) * 0.4
      const z = Math.cos(stem * 2.4) * 0.4
      const height = 1.2 + (stem % 3) * 0.35
      return [cone('#6a68b0', 0.07, height, [x, height / 2, z], [0, 0, x * 0.3], 4), ball('#e8a0c8', [0.09, 0.2, 0.09], [x, height, z])]
    }),
  )
