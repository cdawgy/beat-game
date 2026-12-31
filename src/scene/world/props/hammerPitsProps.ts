import { box, buildProp, cone, glow, hoop, rock, tube } from '../parts'

const iron = '#5a5258'
const ironDark = '#332c32'
const rust = '#a0542c'
const rustDeep = '#74301e'
const crimson = '#9a2a28'
const ember = '#ff7a2a'

export const stampingPress = () =>
  buildProp([
    box(ironDark, [2.8, 0.5, 2.2], [0, 0.25, 0]),
    ...[-1.1, 1.1].map((x) => box(iron, [0.4, 4.2, 0.5], [x, 2.4, 0])),
    box(rust, [3, 0.7, 1.1], [0, 4.7, 0]),
    tube(iron, 0.24, 0.24, 1.6, [0, 3.6, 0], undefined, 8),
    box(crimson, [1.6, 0.7, 1.3], [0, 2.55, 0]),
    box(iron, [1.5, 0.35, 1.3], [0, 0.7, 0]),
    glow(box(ember, [1.3, 0.08, 1.1], [0, 0.92, 0])),
  ])

export const slagHeap = () =>
  buildProp([
    rock(ironDark, [1.6, 0.9, 1.5], [0, 0.4, 0]),
    rock('#453a3a', [1, 0.85, 0.9], [-0.35, 1.15, 0.2], [0.3, 0.5, 0.2]),
    rock(rustDeep, [0.6, 0.55, 0.6], [0.65, 1, -0.3]),
    glow(box(ember, [0.16, 0.9, 0.12], [0.25, 1.1, 1.05], [-0.5, 0, 0.5])),
    glow(box('#ffb040', [0.12, 0.6, 0.1], [-0.8, 0.6, 1.15], [-0.4, 0, -0.6])),
  ])

export const chainPost = () =>
  buildProp([
    box(ironDark, [0.9, 0.35, 0.9], [0, 0.18, 0]),
    box(rust, [0.36, 2.6, 0.36], [0, 1.5, 0]),
    box(iron, [1.3, 0.26, 0.3], [0.4, 2.85, 0]),
    ...[0, 1, 2, 3].map((link) => hoop(iron, 0.16, 0.05, Math.PI * 2, [0.85, 2.55 - link * 0.28, 0], [0, (link % 2) * (Math.PI / 2), 0])),
    glow(box(ember, [0.3, 0.3, 0.3], [0.85, 1.35, 0])),
  ])

export const boltScrap = () =>
  buildProp([
    tube(iron, 0.14, 0.14, 0.7, [0, 0.12, 0], [Math.PI / 2, 0.6, 0]),
    hoop(rustDeep, 0.3, 0.09, Math.PI * 2, [0.6, 0.07, 0.3], [Math.PI / 2, 0, 0]),
    box(ironDark, [0.5, 0.14, 0.34], [-0.45, 0.08, -0.35], [0, 0.8, 0]),
  ])

export const boilerWall = () =>
  buildProp([
    box(rustDeep, [2.25, 1.9, 1.6], [0, 0.95, 0]),
    box(iron, [2.35, 0.3, 1.7], [0, 2, 0]),
    ...[-0.75, 0.75].map((x) => box(ironDark, [0.22, 1.9, 1.7], [x, 0.95, 0])),
    glow(box(ember, [0.7, 0.2, 0.08], [0, 0.55, 0.83])),
  ])

export const smokeStack = () =>
  buildProp([
    tube(rustDeep, 0.6, 0.95, 4.4, [0, 2.2, 0], undefined, 8),
    ...[1.4, 3.2].map((height) => tube(ironDark, 0.92 - height * 0.07, 0.96 - height * 0.07, 0.24, [0, height, 0], undefined, 8)),
    tube(iron, 0.76, 0.66, 0.4, [0, 4.5, 0], undefined, 8),
    rock('#8a3430', [0.7, 0.55, 0.7], [0.2, 5.4, 0]),
    rock('#6a2828', [0.95, 0.7, 0.9], [0.65, 6.3, -0.2]),
    glow(tube(ember, 0.5, 0.5, 0.06, [0, 4.72, 0], undefined, 8)),
  ])

export const hangingHook = () =>
  buildProp([
    box(ironDark, [0.5, 5, 0.5], [-1.3, 2.5, 0]),
    box(rust, [3.2, 0.4, 0.5], [0.1, 5.1, 0]),
    ...[0, 1, 2, 3, 4].map((link) => hoop(iron, 0.22, 0.07, Math.PI * 2, [1.2, 4.6 - link * 0.4, 0], [0, (link % 2) * (Math.PI / 2), 0])),
    hoop(iron, 0.55, 0.16, Math.PI * 1.4, [1.2, 2.1, 0], [0, 0, Math.PI * 0.9]),
    cone(iron, 0.18, 0.45, [1.68, 2.45, 0], undefined, 4),
  ])
