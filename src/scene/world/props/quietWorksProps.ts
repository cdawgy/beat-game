import { box, buildProp, dome, gem, glow, hoop, rock, tube } from '../parts'

const bone = '#e6e0cc'
const boneShade = '#b8b4a2'
const pipe = '#8aa8a0'
const pipeDark = '#4e6864'
const brass = '#c0a878'
const mint = '#8fffd0'

export const pipeStack = () =>
  buildProp([
    box(pipeDark, [2.4, 0.4, 2.4], [0, 0.2, 0]),
    ...[[-0.6, 3.4, -0.4], [0.2, 4.4, 0.3], [0.75, 2.6, -0.5]].flatMap(([x, height, z]) => [
      tube(bone, 0.26, 0.26, height, [x, height / 2 + 0.3, z], undefined, 8),
      tube(brass, 0.36, 0.36, 0.18, [x, height + 0.3, z], undefined, 8),
    ]),
    hoop(pipe, 0.5, 0.13, Math.PI, [-0.2, 2.2, 0], [0, 0.6, 0]),
    glow(gem(mint, [0.18, 0.3, 0.18], [0.2, 5, 0.3])),
  ])

export const gaugeTank = () =>
  buildProp([
    tube(boneShade, 1.35, 1.5, 0.5, [0, 0.25, 0], undefined, 10),
    tube(bone, 1.25, 1.25, 1.9, [0, 1.45, 0], undefined, 10),
    dome(pipe, 1.3, 0.55, [0, 2.4, 0]),
    tube(brass, 0.52, 0.52, 0.16, [0, 1.55, 1.22], [Math.PI / 2, 0, 0], 10),
    box('#2a3a38', [0.08, 0.42, 0.06], [0.08, 1.64, 1.33], [0, 0, -0.5]),
    glow(tube(mint, 1.28, 1.28, 0.1, [0, 0.85, 0], undefined, 10)),
  ])

export const deskLamp = () =>
  buildProp([
    tube(pipeDark, 0.36, 0.46, 0.18, [0, 0.09, 0], undefined, 8),
    tube(pipe, 0.07, 0.07, 1.7, [0, 1, 0]),
    tube(bone, 0.14, 0.52, 0.4, [0, 2, 0], undefined, 8),
    glow(gem('#d8fff0', [0.24, 0.24, 0.24], [0, 1.76, 0])),
  ])

export const floorPipe = () =>
  buildProp([
    tube(pipe, 0.14, 0.14, 3.2, [0, 0.16, 0], [Math.PI / 2, 0, 0]),
    ...[-1.4, 0, 1.4].map((z) => tube(pipeDark, 0.22, 0.22, 0.22, [0, 0.16, z], [Math.PI / 2, 0, 0])),
  ])

export const washer = () =>
  buildProp([
    hoop(brass, 0.32, 0.09, Math.PI * 2, [0, 0.08, 0], [Math.PI / 2, 0, 0]),
    tube(pipeDark, 0.14, 0.14, 0.3, [0.65, 0.15, 0.3]),
    rock(boneShade, [0.2, 0.14, 0.2], [-0.55, 0.1, -0.35]),
  ])

export const tiledWall = () =>
  buildProp([
    box(bone, [2.25, 1.9, 1.5], [0, 0.95, 0]),
    ...[0.62, 1.28].map((height) => box(boneShade, [2.3, 0.07, 1.55], [0, height, 0])),
    box(boneShade, [0.07, 1.9, 1.55], [0, 0.95, 0]),
    tube(pipe, 0.2, 0.2, 2.3, [0, 2.15, 0], [0, 0, Math.PI / 2]),
    glow(box(mint, [0.24, 0.24, 0.08], [0.6, 1.55, 0.78])),
  ])

export const escapement = () =>
  buildProp([
    box(pipeDark, [0.5, 3.4, 0.5], [0, 1.7, 0]),
    hoop(brass, 1.7, 0.2, Math.PI * 2, [0, 4.2, 0]),
    hoop(bone, 1.05, 0.1, Math.PI * 2, [0, 4.2, 0]),
    ...[0, 1, 2].map((spoke) => box(boneShade, [0.14, 3.3, 0.14], [0, 4.2, 0], [0, 0, (spoke * Math.PI) / 3])),
    glow(gem(mint, [0.34, 0.34, 0.34], [0, 4.2, 0.1])),
  ])
