import { box, buildProp, cone, gem, glow, hoop, rock, tube, type Triple } from '../parts'

const step = (hex: string, width: number, [x, y, z]: Triple, turn = 0) => [
  box(hex, [width, 0.45, 1], [x, y, z], [0, turn, 0]),
  box('#b09a86', [width + 0.1, 0.12, 1.1], [x, y + 0.27, z], [0, turn, 0]),
]

export const oldSteps = () =>
  buildProp([
    ...step('#6e5a52', 2.8, [0, 0.22, 1]),
    ...step('#77625a', 2.6, [0, 0.82, 0.1], 0.05),
    ...step('#806a60', 2.2, [-0.15, 1.42, -0.75], -0.08),
    box('#4a3a36', [2.2, 1.2, 1], [0, 0.55, -0.8]),
    rock('#5c4a46', [0.55, 0.4, 0.5], [1.35, 0.3, -0.6]),
    glow(box('#ff8a1e', [0.09, 0.95, 0.06], [0.5, 0.75, 0.68], [0, 0, 0.45])),
  ])

export const brokenColumn = () =>
  buildProp([
    box('#54443f', [2.4, 0.45, 2.4], [0, 0.22, 0]),
    tube('#8c766a', 0.82, 0.9, 1.2, [0, 1.05, 0], undefined, 7),
    tube('#998274', 0.76, 0.8, 1.1, [0.08, 2.2, 0.05], [0, 0.6, 0.05], 7),
    rock('#a89080', [0.8, 0.45, 0.75], [0.12, 2.85, 0], [0.25, 0, 0.2]),
    tube('#7a655c', 0.55, 0.55, 1.2, [1.25, 0.7, 0.8], [Math.PI / 2, 0.8, 0], 7),
    glow(tube('#ff8a1e', 0.84, 0.85, 0.09, [0.02, 1.68, 0], undefined, 7)),
  ])

export const fallenKeystone = () =>
  buildProp([
    rock('#4e3e3a', [1.3, 0.55, 1.2], [0, 0.3, 0]),
    box('#8c766a', [1.3, 2.4, 0.85], [-0.25, 1.3, 0], [0, 0.3, 0.32]),
    box('#b09a86', [1.55, 0.3, 1.05], [-0.65, 2.5, 0], [0, 0.3, 0.32]),
    box('#77625a', [1, 0.9, 1], [1, 0.5, 0.4], [0, 0.7, -0.2]),
    glow(box('#ff8a1e', [0.1, 1.3, 0.9], [-0.22, 1.4, 0.02], [0, 0.3, 0.02])),
  ])

export const stepRubble = () =>
  buildProp([
    box('#806a60', [1.15, 0.5, 0.8], [0, 0.25, 0], [0, 0.4, 0.06]),
    box('#a89080', [0.75, 0.4, 0.65], [-0.1, 0.68, 0.05], [0, -0.3, -0.12]),
    rock('#54443f', [0.45, 0.35, 0.45], [0.7, 0.25, 0.35]),
    rock('#5c4a46', [0.35, 0.3, 0.35], [-0.65, 0.2, -0.3]),
    glow(gem('#ffb02a', [0.12, 0.34, 0.12], [0.45, 0.6, -0.2], [0, 0, -0.4])),
  ])

export const loosePebbles = () =>
  buildProp([
    rock('#9a8272', [0.24, 0.1, 0.2], [0, 0.05, 0]),
    rock('#6a564e', [0.16, 0.09, 0.16], [0.4, 0.05, 0.22]),
    rock('#86705f', [0.12, 0.07, 0.12], [-0.3, 0.04, -0.2]),
  ])

export const wornFlag = () => buildProp([box('#9c8676', [1.3, 0.07, 0.8], [0, 0.03, 0]), box('#8a7466', [0.6, 0.07, 0.6], [0.3, 0.03, 0.8])])

const around = <Made>(count: number, create: (angle: number, index: number) => Made) =>
  Array.from({ length: count }, (_, index) => create((index / count) * Math.PI * 2, index))

export const hangingRoots = () =>
  buildProp(
    around(5, (angle, index) => {
      const x = Math.cos(angle) * 1.3
      const z = Math.sin(angle) * 1.3
      const length = 2.2 + (index % 3) * 1.1
      return [
        tube('#8a5a3a', 0.14, 0.03, length, [x, -length / 2, z], [0.08, 0, -0.1], 4),
        tube('#6e4630', 0.08, 0.02, length * 0.6, [x * 1.1, -length * 0.55, z * 1.1], [-0.3, 0, 0.3], 4),
        hoop('#8a5a3a', 0.35, 0.1, Math.PI, [x * 0.82, -0.3, z * 0.82], [0, -angle, 0]),
      ]
    }).flat(),
  )

export const rockUnderside = () =>
  buildProp([
    cone('#4a3834', 1.3, 3.6, [0, -3, 0], [Math.PI, 0, 0], 5),
    cone('#3a2a28', 0.8, 2.2, [1.1, -2.6, 0.5], [Math.PI, 0, 0.15], 4),
    cone('#5c463c', 0.7, 1.8, [-1, -2.2, -0.6], [Math.PI, 0, -0.2], 4),
    glow(rock('#d8601a', [0.25, 0.4, 0.25], [1.3, -1.9, 0.9])),
  ])

export const driftingStep = () =>
  buildProp([box('#77625a', [2.2, 0.55, 1.2], [0, 0, 0], [0.08, 0, 0.06]), box('#a89080', [2.3, 0.14, 1.3], [0, 0.34, 0], [0.08, 0, 0.06]), cone('#4a3834', 0.7, 1.3, [0, -0.9, 0], [Math.PI, 0, 0], 4)])

export const stairFlight = () =>
  buildProp([
    ...Array.from({ length: 9 }, (_, index) => index).flatMap((index) => [
      ...step(index % 2 ? '#77625a' : '#6e5a52', 6 - index * 0.35, [0, index * 0.75, -index * 1.15]),
      cone('#3a2a28', 0.8, 1.6, [(index % 3) - 1, index * 0.75 - 1, -index * 1.15], [Math.PI, 0, 0], 4),
    ]),
    glow(box('#ff8a1e', [0.12, 0.5, 0.06], [1.4, 1.5, -1.75], [0, 0, 0.5])),
    glow(box('#ff8a1e', [0.1, 0.45, 0.06], [-1, 3.75, -5.2], [0, 0, -0.4])),
  ])

export const emberBrazier = () =>
  buildProp([
    tube('#54443f', 0.45, 0.65, 1.8, [0, 0.9, 0], undefined, 6),
    tube('#8c766a', 0.95, 0.5, 0.6, [0, 2.05, 0], undefined, 6),
    glow(gem('#ff7a14', [0.5, 0.8, 0.5], [0, 2.8, 0])),
    glow(gem('#ffd060', [0.25, 0.5, 0.25], [0.15, 2.7, 0.15])),
  ])

export const stoneLantern = () =>
  buildProp([
    tube('#8c8078', 0.72, 0.9, 0.3, [0, 0.15, 0], undefined, 6),
    tube('#a2968c', 0.28, 0.4, 0.62, [0, 0.6, 0], undefined, 6),
    tube('#b8aca0', 0.72, 0.46, 0.22, [0, 1, 0], undefined, 6),
    ...around(4, (angle) => box('#a2968c', [0.18, 0.7, 0.18], [Math.cos(angle + Math.PI / 4) * 0.5, 1.45, Math.sin(angle + Math.PI / 4) * 0.5])),
    glow(box('#ffb03a', [0.58, 0.66, 0.58], [0, 1.45, 0])),
    cone('#8c8078', 0.84, 0.42, [0, 2.02, 0], undefined, 6),
    glow(gem('#ff9a20', [0.28, 0.5, 0.28], [0, 2.5, 0])),
    glow(gem('#ffe070', [0.14, 0.3, 0.14], [0.05, 2.42, 0.06])),
    rock('#c4b8aa', [0.34, 0.16, 0.3], [0.95, 0.14, 0.45], [0, 0, 0.3]),
    glow(box('#ffd870', [0.07, 0.34, 0.07], [0.12, 0.62, 0.34], [0, 0, 0.5])),
  ])
