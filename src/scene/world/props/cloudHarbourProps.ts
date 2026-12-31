import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const timber = '#6a4a3c'
const silk = '#e8f0fc'
const brass = '#d8b878'

const lantern = (x: number, y: number, z: number): Part[] => [
  tube('#3a3440', 0.22, 0.22, 0.08, [x, y + 0.28, z]),
  glow(gem('#ffc468', [0.2, 0.3, 0.2], [x, y, z])),
]

const sail = ([x, y, z]: Triple, width: number, height: number) => [
  box(silk, [width * 0.52, height, 0.08], [x - width * 0.24, y, z + 0.12], [0, 0.22, 0]),
  box('#c4d4f0', [width * 0.52, height, 0.08], [x + width * 0.24, y, z + 0.12], [0, -0.22, 0]),
  box('#7f98d0', [width * 0.9, height * 0.14, 0.06], [x, y - height * 0.22, z + 0.26]),
  tube(timber, 0.09, 0.09, width + 0.3, [x, y + height / 2, z], [0, 0, Math.PI / 2]),
  tube(timber, 0.09, 0.09, width + 0.3, [x, y - height / 2, z], [0, 0, Math.PI / 2]),
]

export const silkMast = () =>
  buildProp([
    tube('#4a3a38', 1, 1.2, 0.35, [0, 0.18, 0], undefined, 8),
    tube(timber, 0.16, 0.24, 4.6, [0, 2.3, 0], undefined, 6),
    ...sail([0, 2.75, 0.1], 2.5, 2.1),
    cone('#5878c0', 0.26, 0.9, [0.5, 4.55, 0], [0, 0, -Math.PI / 2], 3),
    ...lantern(0.9, 1.15, 0.25),
    ...lantern(-0.9, 1.15, 0.25),
  ])

export const skiff = () =>
  buildProp([
    box('#4a3a38', [0.5, 0.45, 2], [0, 0.22, 0]),
    box(timber, [1.7, 0.75, 2.6], [0, 0.75, 0]),
    box('#8c6450', [1.95, 0.2, 2.7], [0, 1.2, 0]),
    cone(timber, 0.98, 1.5, [0, 0.82, 2], [Math.PI / 2, 0, 0], 4),
    box('#8c6450', [1.8, 0.9, 0.7], [0, 1.55, -1.35]),
    box(brass, [1.95, 0.14, 0.85], [0, 2.05, -1.35]),
    box(brass, [2, 0.12, 2.6], [0, 0.95, 0]),
    tube(timber, 0.11, 0.14, 2.9, [0, 2.6, 0.2]),
    ...sail([0, 2.95, 0.25], 1.7, 1.5),
    ...lantern(0, 2.5, -1.35),
  ])

export const cargoCrane = () =>
  buildProp([
    box('#4a3a38', [1.9, 0.5, 1.9], [0, 0.25, 0]),
    tube(timber, 0.26, 0.34, 3.4, [-0.3, 2, 0], undefined, 6),
    box('#8c6450', [2.9, 0.3, 0.34], [0.55, 3.75, 0], [0, 0, 0.12]),
    tube('#c8b898', 0.04, 0.04, 1.4, [1.7, 3.15, 0]),
    box('#8c6450', [1, 0.85, 0.9], [1.4, 2.05, 0], [0, 0.3, 0]),
    box(brass, [1.04, 0.14, 0.94], [1.4, 2.05, 0], [0, 0.3, 0]),
    ...lantern(-0.3, 4.15, 0),
  ])

export const bollard = () =>
  buildProp([
    tube('#3c4256', 0.42, 0.5, 0.95, [0, 0.48, 0], undefined, 8),
    tube('#aab8d4', 0.56, 0.56, 0.22, [0, 1.05, 0], undefined, 8),
    hoop('#c8a878', 0.62, 0.16, Math.PI * 2, [0, 0.22, 0], [Math.PI / 2, 0, 0]),
    hoop('#b09468', 0.56, 0.13, Math.PI * 2, [0, 0.48, 0], [Math.PI / 2, 0, 0]),
  ])

export const ropeCoil = () =>
  buildProp([hoop('#b8a080', 0.42, 0.08, Math.PI * 2, [0, 0.06, 0], [Math.PI / 2, 0, 0]), hoop('#a89070', 0.24, 0.07, Math.PI * 2, [0, 0.08, 0], [Math.PI / 2, 0, 0])])

export const loosePlank = () => buildProp([box('#8a6c5c', [1.6, 0.08, 0.34], [0, 0.04, 0]), box('#765a4e', [1.2, 0.08, 0.34], [0.2, 0.04, 0.42])])

const around = <Made>(count: number, create: (angle: number, index: number) => Made) =>
  Array.from({ length: count }, (_, index) => create((index / count) * Math.PI * 2, index))

export const cloudBank = (top: string, under: string) =>
  buildProp(
    around(4, (angle, index) => {
      const x = Math.cos(angle) * 1.7
      const z = Math.sin(angle) * 1.7
      const size = 0.9 + (index % 3) * 0.3
      return [ball(top, [size, size * 0.55, size], [x, -1.1 - (index % 2) * 0.5, z]), ball(under, [size * 1.3, size * 0.5, size * 1.3], [x * 1.3, -2.2 - (index % 2) * 0.4, z * 1.3])]
    }).flat(),
  )

export const dockPiles = () =>
  buildProp(
    around(4, (angle, index) => {
      const x = Math.cos(angle) * 1.35
      const z = Math.sin(angle) * 1.35
      return [
        tube(timber, 0.2, 0.16, 4, [x, -1.75, z]),
        tube('#aab8d4', 0.25, 0.25, 0.14, [x, 0.28, z]),
        box('#54403a', [1.2, 0.16, 0.12], [x * 0.95, -1.2, z * 0.95], [0, -angle + Math.PI / 2, index % 2 ? 0.5 : -0.5]),
      ]
    }).flat(),
  )

export const hangingLantern = () =>
  buildProp([box(timber, [2.2, 0.18, 0.18], [1, -0.1, 0]), tube('#c8b898', 0.04, 0.04, 1, [1.9, -0.65, 0]), ...lantern(1.9, -1.4, 0), ...lantern(1.9, -1.4, 0.02)])

export const mooredShip = () =>
  buildProp([
    box('#4a3a38', [2, 1, 7], [0, -0.9, 0]),
    box(timber, [3.4, 1.4, 8], [0, 0.2, 0]),
    box('#8c6450', [3.8, 0.35, 8.4], [0, 1.05, 0]),
    box(brass, [3.9, 0.2, 8], [0, 0.5, 0]),
    cone(timber, 2, 3.4, [0, 0.3, 5.6], [Math.PI / 2, 0, 0], 4),
    box('#8c6450', [3.6, 1.6, 2], [0, 1.9, -3.2]),
    box(brass, [3.9, 0.25, 2.3], [0, 2.85, -3.2]),
    ...[2, -1].flatMap((z) => [tube(timber, 0.18, 0.24, 6, [0, 4, z]), ...sail([0, 4.6, z + 0.15], 4, 2.8)]),
    ...lantern(0, 3.3, -3.2),
    ...lantern(1.8, 1.6, 2.5),
    ...lantern(-1.8, 1.6, 2.5),
    rock('#dfe8f8', [1.5, 0.5, 1.5], [2.2, -1.4, 2]),
    rock('#c4d2ec', [1.8, 0.6, 1.8], [-2.2, -1.6, -1]),
  ])

export const lanternPost = () =>
  buildProp([
    tube('#4a3a38', 0.35, 0.45, 0.4, [0, 0.2, 0]),
    tube(timber, 0.14, 0.18, 3.2, [0, 1.8, 0]),
    box(timber, [1.3, 0.14, 0.14], [0, 3.2, 0]),
    ...lantern(0.6, 2.8, 0),
    ...lantern(-0.6, 2.8, 0),
  ])

export const ropedCargo = () =>
  buildProp([
    box('#9a6c48', [1.15, 1.05, 1.15], [-0.4, 0.53, 0], [0, 0.25, 0]),
    box('#c49468', [1.22, 0.14, 1.22], [-0.4, 1.08, 0], [0, 0.25, 0]),
    box('#d8c49c', [0.16, 0.08, 1.26], [-0.4, 1.18, 0], [0, 0.25, 0]),
    box('#d8c49c', [1.2, 0.16, 0.16], [-0.4, 0.55, 0.57], [0, 0.25, 0]),
    tube('#8a5a3c', 0.5, 0.42, 0.72, [0.65, 0.36, 0.3], undefined, 9),
    tube('#a87050', 0.42, 0.5, 0.72, [0.65, 1.08, 0.3], undefined, 9),
    hoop('#d8c49c', 0.52, 0.09, Math.PI * 2, [0.65, 0.72, 0.3], [Math.PI / 2, 0, 0]),
    tube('#54382c', 0.4, 0.4, 0.08, [0.65, 1.46, 0.3], undefined, 9),
    ...lantern(-0.4, 1.5, 0),
  ])
