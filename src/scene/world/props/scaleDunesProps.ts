import { ball, box, buildProp, cone, dome, glow, hoop, rock, tube } from '../parts'

export const bleachedPalm = () =>
  buildProp([
    tube('#e8dcc0', 0.3, 0.45, 1.8, [0, 0.9, 0], [0, 0, 0.1]),
    tube('#f4ead2', 0.24, 0.32, 1.7, [-0.3, 2.55, 0], [0, 0, 0.26]),
    tube('#e8dcc0', 0.18, 0.25, 1.4, [-0.68, 3.95, 0], [0, 0, 0.34]),
    ...[0, 1, 2, 3, 4].map((leaf) => {
      const angle = (leaf / 5) * Math.PI * 2
      return cone(leaf % 2 ? '#22b4a8' : '#1c968e', 0.34, 2.2, [-0.92 + Math.sin(angle) * 0.95, 4.55, Math.cos(angle) * 0.95], [1.85, angle, 0], 4)
    }),
    rock('#8a5a22', [0.22, 0.26, 0.22], [-0.85, 4.45, 0.2]),
  ])

export const caravanTent = () =>
  buildProp([
    cone('#22a89e', 2.1, 2.1, [0, 1.35, 0], [0, 0.5, 0], 6),
    cone('#f4a81e', 1.25, 1.1, [0, 2.25, 0], [0, 0.5, 0], 6),
    tube('#5a3a1c', 0.07, 0.07, 1.1, [0, 3.15, 0]),
    box('#fff0c8', [0.7, 0.45, 0.06], [0.38, 3.45, 0]),
    box('#3a2410', [0.85, 1.05, 0.5], [0, 0.52, 1.55]),
    glow(box('#ffd870', [0.4, 0.55, 0.1], [0, 0.45, 1.82])),
    rock('#c4761c', [0.45, 0.25, 0.35], [1.9, 0.18, 0.8]),
  ])

export const scaleRidge = () =>
  buildProp(
    [-2, -1, 0, 1, 2].flatMap((place) => {
      const height = 1 - Math.abs(place) * 0.22
      return [
        cone('#c87a18', 0.62 * height, 1.9 * height, [place * 0.62, 0.7 * height, 0], [-0.5, 0, 0], 4),
        glow(cone('#19a89c', 0.2 * height, 0.55 * height, [place * 0.62, 1.55 * height, -0.45 * height], [-0.5, 0, 0], 4)),
      ]
    }),
  )

export const ribBone = () =>
  buildProp([
    hoop('#f6ecd4', 1.5, 0.17, Math.PI * 0.62, [0, 0.1, 0], [0, 0, 0.5]),
    hoop('#e4d8bc', 1.05, 0.13, Math.PI * 0.6, [0.2, 0.05, 0.9], [0, 0, 0.55]),
    rock('#f6ecd4', [0.3, 0.2, 0.3], [1.35, 0.15, 0]),
  ])

export const waterJars = () =>
  buildProp([
    tube('#1f9a94', 0.22, 0.34, 0.7, [0, 0.35, 0], undefined, 8),
    tube('#f4a81e', 0.3, 0.22, 0.2, [0, 0.8, 0], undefined, 8),
    tube('#b8601c', 0.18, 0.26, 0.5, [0.55, 0.25, 0.25], undefined, 8),
    ball('#fff0c8', [0.2, 0.2, 0.2], [-0.45, 0.2, 0.3]),
  ])

export const caravanLamp = () =>
  buildProp([
    tube('#5a3a1c', 0.1, 0.14, 2.6, [0, 1.3, 0]),
    box('#5a3a1c', [0.9, 0.1, 0.1], [0.4, 2.55, 0]),
    glow(rock('#ffd060', [0.24, 0.32, 0.24], [0.8, 2.15, 0])),
    dome('#22a89e', 0.3, 0.7, [0.8, 2.4, 0]),
  ])

export const sandHeap = () =>
  buildProp([dome('#e8a83c', 1.6, 0.5, [0, 0, 0]), dome('#d8922c', 0.9, 0.6, [1.2, 0, 0.5]), rock('#1c968e', [0.18, 0.12, 0.18], [-0.6, 0.7, 0.2])])
