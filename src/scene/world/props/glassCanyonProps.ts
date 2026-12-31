import { box, buildProp, cone, gem, glow, rock, tube } from '../parts'

export const glassFang = () =>
  buildProp([
    cone('#8ad8f0', 0.75, 3.6, [0, 1.8, 0], [0.06, 0.2, 0.1], 4),
    cone('#c8f4ff', 0.5, 2.4, [0.75, 1.1, 0.3], [0.2, 0.9, -0.35], 4),
    cone('#5a8ac8', 0.55, 1.9, [-0.7, 0.85, -0.25], [-0.15, 2, 0.4], 4),
    rock('#3a4a78', [1.2, 0.4, 1.1], [0, 0.15, 0]),
    glow(gem('#ffffff', [0.1, 0.5, 0.1], [0, 3.55, 0.05])),
  ])

export const prismColumn = () =>
  buildProp([
    tube('#9ac8f4', 0.7, 0.8, 2.8, [0, 1.4, 0], undefined, 3),
    cone('#d8f4ff', 0.72, 0.9, [0, 3.25, 0], undefined, 3),
    glow(box('#ff9ad0', [0.12, 2.2, 0.1], [-0.28, 1.45, 0.42])),
    glow(box('#fff09a', [0.12, 2.2, 0.1], [0, 1.45, 0.42])),
    glow(box('#8affc8', [0.12, 2.2, 0.1], [0.28, 1.45, 0.42])),
    rock('#3a4a78', [1.1, 0.35, 1.0], [0, 0.15, 0]),
  ])

export const splinterCluster = () =>
  buildProp([
    cone('#b8ecff', 0.22, 1.2, [0, 0.55, 0], [0.1, 0, 0.15], 4),
    cone('#b890ff', 0.18, 0.9, [0.35, 0.4, 0.2], [0.3, 0, -0.5], 4),
    cone('#8ad8f0', 0.16, 0.8, [-0.35, 0.35, 0.1], [0.2, 0, 0.55], 4),
    cone('#d8f8ff', 0.14, 0.6, [0.05, 0.28, -0.35], [-0.6, 0, 0], 4),
    glow(gem('#ffffff', [0.08, 0.14, 0.08], [0, 1.2, 0])),
  ])

export const brokenPane = () =>
  buildProp([
    box('#a8e4f8', [1.3, 0.09, 0.9], [0, 0.08, 0], [0.08, 0.5, 0.05]),
    box('#d8f8ff', [0.7, 0.07, 0.5], [0.6, 0.14, 0.45], [-0.1, 1.2, 0.12]),
    cone('#8ad8f0', 0.18, 0.55, [-0.5, 0.3, 0.3], [0, 0, 0.2], 3),
  ])

export const rainbowShine = () =>
  buildProp(['#ff9ad0', '#fff09a', '#8affc8', '#9ac8ff', '#b890ff'].map((hue, index) => glow(box(hue, [0.14, 0.03, 1.6 - Math.abs(index - 2) * 0.25], [(index - 2) * 0.17, 0.07, 0]))))

export const glassWall = () =>
  buildProp([
    box('#4a6aa8', [1.9, 1.6, 1.2], [0, 0.8, 0], [0, 0.2, 0]),
    cone('#8ad8f0', 0.55, 2.2, [-0.45, 2.4, 0], [0, 0.3, 0.12], 4),
    cone('#c8f4ff', 0.45, 1.6, [0.5, 2.1, 0.15], [0.1, 1, -0.18], 4),
    glow(box('#d8f8ff', [0.1, 1.1, 0.1], [0.1, 0.9, 0.66], [0, 0, 0.35])),
  ])

export const prismObelisk = () =>
  buildProp([
    box('#46609a', [2.8, 0.7, 2.8], [0, 0.35, 0]),
    tube('#9ac8f4', 0.6, 1.15, 7.4, [0, 4.4, 0], undefined, 4),
    cone('#d8f4ff', 0.62, 1.4, [0, 8.8, 0], undefined, 4),
    glow(tube('#ff9ad0', 1.06, 1.09, 0.2, [0, 2.2, 0], undefined, 4)),
    glow(tube('#fff09a', 0.9, 0.93, 0.2, [0, 4.2, 0], undefined, 4)),
    glow(tube('#8affc8', 0.74, 0.77, 0.2, [0, 6.2, 0], undefined, 4)),
    glow(gem('#ffffff', [0.35, 0.8, 0.35], [0, 10.4, 0])),
  ])
