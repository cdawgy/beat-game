import { box, buildProp, cone, gem, glow, hoop, rock, tube } from '../parts'

const copper = '#c87844'
const copperDark = '#80482c'
const iron = '#54607c'
const ironDark = '#303850'
const blue = '#40c0ff'

export const furnaceStack = () =>
  buildProp([
    box(ironDark, [2.4, 1, 2.4], [0, 0.5, 0]),
    tube(copperDark, 0.85, 1.15, 3.6, [0, 2.8, 0], undefined, 8),
    tube(copper, 1, 1, 0.35, [0, 4.7, 0], undefined, 8),
    tube(iron, 0.95, 1.05, 0.25, [0, 2, 0], undefined, 8),
    glow(box(blue, [0.9, 0.7, 0.15], [0, 1.45, 1.05])),
    glow(tube('#90e0ff', 0.75, 0.75, 0.1, [0, 4.9, 0], undefined, 8)),
  ])

export const chainGantry = () =>
  buildProp([
    ...[-1.6, 1.6].map((x) => box(iron, [0.4, 4, 0.4], [x, 2, 0])),
    box(copper, [4, 0.45, 0.6], [0, 4.1, 0]),
    ...[3.6, 3.1, 2.6, 2.1].map((y, index) => hoop('#8494b4', 0.2, 0.06, Math.PI * 2, [0.3, y, 0], [0, index % 2 ? Math.PI / 2 : 0, 0])),
    box(ironDark, [0.9, 0.7, 0.9], [0.3, 1.45, 0]),
    glow(box(blue, [0.7, 0.1, 0.7], [0.3, 1.83, 0])),
  ])

export const starMould = () =>
  buildProp([
    box(ironDark, [2.2, 0.55, 2.2], [0, 0.28, 0]),
    box(copperDark, [1.8, 0.12, 1.8], [0, 0.6, 0]),
    ...[0, 1, 2, 3, 4].map((index) => glow(cone(blue, 0.26, 0.8, [Math.sin((index * Math.PI * 2) / 5) * 0.4, 0.7, Math.cos((index * Math.PI * 2) / 5) * 0.4], [Math.PI / 2, (index * Math.PI * 2) / 5, 0], 3))),
    glow(tube('#c8f0ff', 0.3, 0.3, 0.12, [0, 0.7, 0], undefined, 5)),
  ])

export const coolingIngots = () =>
  buildProp([
    box(copper, [0.9, 0.3, 0.45], [-0.3, 0.16, 0]),
    box('#e09458', [0.9, 0.3, 0.45], [0.35, 0.16, 0.3], [0, 0.5, 0]),
    box(copperDark, [0.9, 0.3, 0.45], [0, 0.46, 0.1], [0, 1.2, 0]),
  ])

export const foundryWall = () =>
  buildProp([
    box(iron, [2.3, 2, 1.3], [0, 1, 0]),
    box(copper, [2.5, 0.3, 1.5], [0, 2.1, 0]),
    ...[-0.8, 0, 0.8].map((x) => box(copperDark, [0.25, 2, 0.2], [x, 1, 0.68])),
    glow(box(blue, [1.7, 0.12, 0.1], [0, 0.55, 0.72])),
  ])

export const starShard = () =>
  buildProp([
    rock(ironDark, [0.8, 0.4, 0.75], [0, 0.2, 0]),
    glow(gem(blue, [0.35, 1.2, 0.35], [0, 1.2, 0], [0, 0, 0.18])),
    glow(gem('#c8f0ff', [0.2, 0.65, 0.2], [0.45, 0.7, 0.2], [0, 0, -0.55])),
  ])
