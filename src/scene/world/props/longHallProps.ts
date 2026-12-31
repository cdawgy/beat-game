import { box, buildProp, cone, gem, glow, hoop, rock, tube } from '../parts'

const granite = '#77767c'
const graniteDark = '#525158'
const graniteLight = '#9a979c'
const iron = '#3a3840'
const timber = '#6e4a30'
const lamp = '#ff9a2e'

export const hallPillar = () =>
  buildProp([
    box(graniteDark, [2.6, 0.5, 2.6], [0, 0.25, 0]),
    box(granite, [1.7, 3.8, 1.7], [0, 2.4, 0]),
    box(graniteLight, [2.3, 0.6, 2.3], [0, 4.5, 0]),
    box(graniteDark, [1.5, 0.5, 1.5], [0, 5.05, 0]),
    glow(box(lamp, [1.76, 0.16, 1.76], [0, 3.6, 0])),
  ])

export const spilledCart = () =>
  buildProp([
    box(iron, [1.7, 1.1, 2.1], [0, 0.95, 0], [0, 0, 0.55]),
    box('#57545e', [1.9, 0.2, 2.3], [-0.35, 1.5, 0], [0, 0, 0.55]),
    tube(graniteDark, 0.45, 0.45, 0.25, [0.85, 0.5, 0.75], [0, 0, Math.PI / 2], 8),
    tube(graniteDark, 0.45, 0.45, 0.25, [0.85, 0.5, -0.75], [0, 0, Math.PI / 2], 8),
    rock(graniteLight, [0.55, 0.4, 0.5], [-1.2, 0.3, 0.3]),
    glow(gem(lamp, [0.2, 0.35, 0.2], [-1.35, 0.45, -0.6])),
  ])

export const hallLantern = () =>
  buildProp([
    box(graniteDark, [0.8, 0.3, 0.8], [0, 0.15, 0]),
    box(iron, [0.18, 2, 0.18], [0, 1.2, 0]),
    box(iron, [0.56, 0.12, 0.56], [0, 2.2, 0]),
    glow(box('#ffb45a', [0.38, 0.45, 0.38], [0, 2.5, 0])),
    cone(iron, 0.45, 0.35, [0, 2.9, 0], undefined, 4),
  ])

export const railStretch = () =>
  buildProp([
    ...[-0.6, 0.6].map((x) => box('#8a8890', [0.14, 0.12, 3.4], [x, 0.14, 0])),
    ...[-1.25, -0.4, 0.45, 1.3].map((z) => box(timber, [1.8, 0.09, 0.32], [0, 0.05, z])),
  ])

export const hallRubble = () =>
  buildProp([
    rock(granite, [0.5, 0.3, 0.45], [0, 0.18, 0]),
    rock(graniteDark, [0.3, 0.22, 0.3], [0.55, 0.14, 0.2]),
    rock(graniteLight, [0.2, 0.16, 0.2], [-0.45, 0.1, -0.35]),
  ])

export const hallWall = () =>
  buildProp([
    box(granite, [2.2, 2, 1.8], [0, 1, 0]),
    box(graniteLight, [2.4, 0.35, 2], [0, 2.15, 0]),
    box(graniteDark, [0.3, 1.5, 0.3], [0.8, 0.85, 0.95]),
    box(graniteDark, [0.3, 1.5, 0.3], [-0.8, 0.85, 0.95]),
    glow(box(lamp, [0.5, 0.18, 0.1], [0, 1.4, 0.93])),
  ])

export const gantry = () =>
  buildProp([
    ...[-1.7, 1.7].map((x) => box(graniteDark, [0.7, 4.6, 0.7], [x, 2.3, 0])),
    box(granite, [4.6, 0.7, 0.9], [0, 4.9, 0]),
    hoop(iron, 1.35, 0.14, Math.PI, [0, 3.2, 0]),
    ...[-0.9, 0.9].map((x) => glow(box(lamp, [0.3, 0.45, 0.3], [x, 4.3, 0]))),
  ])

export const bufferStop = () =>
  buildProp([
    ...[-0.9, 0.9].map((x) => box(iron, [0.35, 1.6, 0.35], [x, 0.8, 0])),
    box('#b0662a', [2.8, 0.55, 0.45], [0, 1.45, 0]),
    ...[-0.9, 0.9].map((x) => tube(graniteLight, 0.32, 0.32, 0.3, [x, 1.45, 0.35], [Math.PI / 2, 0, 0], 8)),
    glow(box(lamp, [0.3, 0.3, 0.1], [0, 1.45, 0.26])),
  ])

export const tunnelMouth = () =>
  buildProp([
    hoop(granite, 4.4, 1, Math.PI, [0, 0.2, 0]),
    hoop(graniteLight, 5.5, 0.4, Math.PI, [0, 0.2, 0.4]),
    ...[-4.4, 4.4].map((x) => box(graniteDark, [2.4, 1, 2.2], [x, 0.5, 0])),
    glow(gem(lamp, [0.5, 0.9, 0.5], [0, 5.9, 0.6])),
  ])
