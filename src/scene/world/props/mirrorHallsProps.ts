import { ball, box, buildProp, cone, gem, glow, hoop, tube } from '../parts'

export const tallMirror = () =>
  buildProp([
    box('#c8d2e8', [1.9, 3.8, 0.3], [0, 2.1, 0]),
    box('#7a86a8', [2.2, 0.35, 0.7], [0, 0.18, 0]),
    box('#3a5a78', [1.55, 3.35, 0.06], [0, 2.1, 0.17]),
    box('#3a5a78', [1.55, 3.35, 0.06], [0, 2.1, -0.17]),
    glow(box('#d8fbff', [0.12, 2.0, 0.04], [-0.3, 2.4, 0.22], [0, 0, -0.55])),
    glow(box('#d8fbff', [0.07, 1.1, 0.04], [0.15, 1.6, 0.22], [0, 0, -0.55])),
    hoop('#c8d2e8', 0.75, 0.13, Math.PI, [0, 4.0, 0]),
    glow(gem('#ff3fb0', [0.18, 0.3, 0.18], [0, 4.95, 0])),
  ])

export const dressingTable = () =>
  buildProp([
    box('#5a2a50', [2.2, 0.25, 1.1], [0, 1.1, 0]),
    ...[-0.95, 0.95].flatMap((x) => [-0.4, 0.4].map((z) => tube('#c8d2e8', 0.07, 0.1, 1, [x, 0.5, z]))),
    hoop('#c8d2e8', 0.7, 0.12, Math.PI * 2, [0, 2.05, -0.3]),
    tube('#3a5a78', 0.66, 0.66, 0.06, [0, 2.05, -0.3], [Math.PI / 2, 0, 0], 12),
    ...[-0.9, -0.55, 0.55, 0.9].map((x) => glow(ball('#ffb8e0', [0.11, 0.11, 0.11], [x, 1.35, 0.1]))),
  ])

export const velvetRope = () =>
  buildProp([
    ...[-0.75, 0.75].flatMap((x) => [
      tube('#c8d2e8', 0.07, 0.07, 1.1, [x, 0.6, 0]),
      tube('#8a96b4', 0.24, 0.3, 0.12, [x, 0.06, 0]),
      ball('#e8eefc', [0.14, 0.14, 0.14], [x, 1.22, 0]),
    ]),
    hoop('#8a1c4e', 0.75, 0.1, Math.PI, [0, 1.08, 0], [Math.PI, 0, 0]),
  ])

export const velvetDrape = () =>
  buildProp([
    ...[-0.75, -0.25, 0.25, 0.75].map((x, index) => cone(index % 2 ? '#7a1848' : '#5c1038', 0.42, 3.4, [x, 1.7, 0], undefined, 5)),
    box('#c8d2e8', [2.3, 0.2, 0.4], [0, 3.35, 0]),
    glow(box('#ff3fb0', [2.3, 0.07, 0.08], [0, 3.5, 0.22])),
  ])

export const floorStrip = () =>
  buildProp([glow(box('#ff3fb0', [1.7, 0.04, 0.12], [0, 0.06, 0])), glow(box('#a8f4ff', [1.7, 0.04, 0.05], [0, 0.06, 0.24]))])

export const chandelier = () =>
  buildProp([
    tube('#8a96b4', 0.05, 0.05, 2, [0, 4.8, 0]),
    hoop('#c8d2e8', 0.8, 0.07, Math.PI * 2, [0, 3.8, 0], [Math.PI / 2, 0, 0]),
    ...[0, 1, 2, 3, 4, 5].map((spot) => glow(gem('#fff0fa', [0.11, 0.28, 0.11], [Math.sin(spot * 1.05) * 0.8, 3.55, Math.cos(spot * 1.05) * 0.8]))),
    glow(gem('#ff7ac8', [0.22, 0.45, 0.22], [0, 3.35, 0])),
  ])

export const chromeColumn = () =>
  buildProp([
    box('#2c2440', [2.6, 0.7, 2.6], [0, 0.35, 0]),
    tube('#c8d2e8', 0.7, 0.7, 7.2, [0, 4.3, 0], undefined, 10),
    ball('#e8eefc', [1, 1, 1], [0, 8.6, 0]),
    glow(tube('#ff3fb0', 0.76, 0.76, 0.2, [0, 2, 0], undefined, 10)),
    glow(tube('#ff3fb0', 0.76, 0.76, 0.2, [0, 6.8, 0], undefined, 10)),
  ])
