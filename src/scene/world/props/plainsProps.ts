import { ball, box, buildProp, cone, dome, gem, glow, rock, tube } from '../parts'

export const roundTree = () =>
  buildProp([
    tube('#5a3a22', 0.28, 0.45, 2, [0, 1, 0]),
    ball('#4f7a2a', [1.7, 1.4, 1.7], [0, 2.8, 0]),
    ball('#6f9632', [1.15, 1, 1.15], [0.7, 3.5, 0.3]),
    ball('#86a83a', [0.9, 0.8, 0.9], [-0.7, 3.4, -0.3]),
  ])

export const hayBale = () =>
  buildProp([
    tube('#c99a3c', 0.85, 0.95, 0.75, [0, 0.38, 0], undefined, 10),
    tube('#dcb254', 0.55, 0.75, 0.5, [0, 0.98, 0], undefined, 10),
    tube('#6b4a1e', 0.9, 0.9, 0.1, [0, 0.55, 0], undefined, 10),
  ])

export const goblinTotem = () =>
  buildProp([
    tube('#5f3d24', 0.22, 0.3, 3.4, [0, 1.7, 0]),
    box('#7a5030', [1.1, 0.8, 0.6], [0, 2.3, 0]),
    box('#8a5c36', [0.8, 0.6, 0.55], [0, 3.2, 0]),
    cone('#4a3020', 0.2, 0.9, [-0.75, 2.6, 0], [0, 0, 1.1], 4),
    cone('#4a3020', 0.2, 0.9, [0.75, 2.6, 0], [0, 0, -1.1], 4),
    cone('#d8c8a0', 0.14, 0.6, [-0.3, 3.75, 0], [0, 0, 0.4], 4),
    cone('#d8c8a0', 0.14, 0.6, [0.3, 3.75, 0], [0, 0, -0.4], 4),
    glow(box('#ffd23a', [0.18, 0.12, 0.05], [-0.22, 2.42, 0.33])),
    glow(box('#ffd23a', [0.18, 0.12, 0.05], [0.22, 2.42, 0.33])),
  ])

export const goblinTent = () =>
  buildProp([
    cone('#8a5a34', 1.9, 2.4, [0, 1.2, 0], undefined, 7),
    cone('#a8743e', 1.95, 0.7, [0, 0.36, 0], undefined, 7),
    cone('#2a1a10', 0.6, 1.2, [0, 0.6, 1.35], [-0.5, 0, 0], 4),
    tube('#4a3020', 0.06, 0.06, 1.2, [0, 2.8, 0]),
    box('#6a9a2a', [0.7, 0.4, 0.04], [0.38, 3.15, 0]),
  ])

export const wheatTuft = () =>
  buildProp(
    [-0.35, -0.1, 0.2, 0.38].flatMap((offset, index) => [
      cone('#b8913a', 0.05, 0.9, [offset, 0.45, (index % 2) * 0.3 - 0.15], [offset * 0.5, 0, -offset * 0.6], 3),
      gem('#e6c466', [0.07, 0.18, 0.07], [offset * 1.5, 0.9, (index % 2) * 0.3 - 0.15 + offset * 0.4]),
    ]),
  )

export const grassTuft = (hex: string) =>
  buildProp(
    [0, 1, 2, 3, 4].map((blade) => {
      const angle = (blade / 5) * Math.PI * 2
      return cone(hex, 0.09, 0.55 + (blade % 3) * 0.12, [Math.cos(angle) * 0.2, 0.25, Math.sin(angle) * 0.2], [Math.sin(angle) * 0.5, 0, -Math.cos(angle) * 0.5], 3)
    }),
  )

export const wildflower = (petal: string) =>
  buildProp(
    [[0, 0], [0.45, 0.2], [-0.3, 0.35], [0.1, -0.4]].flatMap(([x, z]) => [
      cone('#4a7a2a', 0.03, 0.35, [x, 0.17, z], undefined, 3),
      glow(dome(petal, 0.12, 0.6, [x, 0.34, z])),
    ]),
  )

export const bankBush = () =>
  buildProp([
    ball('#3f5f22', [1.3, 0.9, 1.3], [0, 0.6, 0]),
    ball('#587a28', [0.9, 0.7, 0.9], [0.9, 0.5, 0.4]),
    rock('#7a6a4a', [0.6, 0.45, 0.5], [-1.1, 0.3, 0.3]),
  ])
