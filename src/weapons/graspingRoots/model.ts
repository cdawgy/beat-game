import { boulder, membrane, part, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, gold, orbit, shard, whiteGold } from '../../scene/items/pieces'
import { limb } from '../../scene/items/shapes'

type Finger = { spread: number; length: number; thickness: number }

const fingers: Finger[] = [
  { spread: -1.3, length: 1, thickness: 0.18 },
  { spread: -0.5, length: 1.42, thickness: 0.165 },
  { spread: 0.12, length: 1.55, thickness: 0.165 },
  { spread: 0.76, length: 1.36, thickness: 0.165 },
]

const hookedFinger = ({ spread, length, thickness }: Finger, colour: string) => {
  const outward = (distance: number, bend: number, z: number): Triple => [Math.sin(spread * bend) * distance, -0.3 + Math.cos(spread * bend) * distance, z]
  return part(limb([outward(0.12, 1, 0), outward(length * 0.45, 1.05, -0.08), outward(length * 0.8, 1.1, 0), outward(length * 0.98, 0.92, 0.26), outward(length * 0.84, 0.66, 0.5)], [thickness, thickness * 0.92, thickness * 0.95, thickness * 0.62, 0.01], 5, 9), colour)
}

export const leaf = ([x, y, z]: Triple, size: number, lean: number, colour: string, glow = 1) =>
  part(membrane([[0, 0, 0], [-size * 0.42, size * 0.5, 0.03], [0, size * 1.15, 0], [size * 0.42, size * 0.5, 0.03]]), colour, { at: [x, y, z], turn: [0.25, 0, lean], glow })

const rootHand = () => [
  part(limb([[0.12, -1.2, 0], [-0.05, -0.8, 0], [0, -0.4, 0], [0, -0.1, 0]], [0.36, 0.23, 0.34, 0.28], 7, 6), '#8f6335'),
  ...fingers.map((finger, index) => hookedFinger(finger, index % 2 ? '#8f6335' : '#a9773f')),
]

export const graspingRoots = () =>
  assemble(
    [
      ...rootHand(),
      part(boulder(0.62), '#6b4a30', { at: [0, -1.18, 0], stretch: [1.3, 0.38, 1] }),
      part(boulder(0.36), '#4f8f3e', { at: [-0.36, -1.02, 0.28], stretch: [1.3, 0.36, 1] }),
      ...[-1, 1].map((side) => part(limb([[side * 0.1, -0.85, 0.05], [side * 0.55, -0.72, 0.15], [side * 0.86, -1.02, 0.2], [side * 1.02, -1.3, 0.2]], [0.13, 0.11, 0.08, 0.02], 5, 6), '#a9773f')),
      leaf([-0.92, 0.02, 0.05], 0.36, 1.1, '#7fd84f'),
      leaf([0.86, 0.22, 0.05], 0.36, -1, '#7fd84f'),
      leaf([0.26, 0.95, 0], 0.3, -0.5, '#a6ea6a'),
      leaf([-0.4, -0.62, 0.2], 0.3, 1.2, '#a6ea6a'),
    ],
    [part(gem(0.22), '#9dff62', { at: [0, -0.22, 0.3], stretch: [0.9, 1.3, 0.7], glow: 1.25 }), part(gem(0.1), '#f0ffd8', { at: [0, -0.18, 0.46], glow: 1.2 })],
  )

const treeRoots = [
  { angle: -1.45, reach: 0.82 },
  { angle: -0.55, reach: 0.62 },
  { angle: 0.6, reach: 0.68 },
  { angle: 1.5, reach: 0.86 },
  { angle: 2.7, reach: 0.6 },
  { angle: 3.7, reach: 0.62 },
]

const boughs: { path: Triple[]; radii: number[] }[] = [
  { path: [[0, 0.1, 0], [-0.4, 0.5, 0.04], [-0.95, 0.72, 0.02]], radii: [0.17, 0.11, 0.03] },
  { path: [[0, 0.1, 0], [0.4, 0.52, 0.04], [0.95, 0.78, 0.02]], radii: [0.17, 0.11, 0.03] },
  { path: [[0, 0.1, 0], [0.06, 0.7, -0.04], [0, 1.2, 0]], radii: [0.17, 0.12, 0.03] },
]

const crowns: { at: Triple; size: number; colour: string }[] = [
  { at: [-0.88, 0.82, 0], size: 0.4, colour: '#58b84a' },
  { at: [0.9, 0.88, 0], size: 0.4, colour: '#58b84a' },
  { at: [0, 1.3, -0.05], size: 0.5, colour: '#7fd84f' },
  { at: [-0.46, 1.16, -0.12], size: 0.4, colour: '#ffcf4a' },
  { at: [0.48, 1.18, -0.12], size: 0.4, colour: '#ffcf4a' },
]

export const worldTree = () =>
  assemble(
    [
      part(limb([[0, -0.85, 0], [0.05, -0.35, 0], [0, 0.25, 0]], [0.36, 0.22, 0.2], 7, 5), whiteGold),
      ...treeRoots.map(({ angle, reach }, index) => {
        const spot = (distance: number, y: number): Triple => [Math.sin(angle) * distance, y, Math.cos(angle) * distance]
        return part(limb([spot(0.12, -0.5), spot(reach * 0.6, -0.72), spot(reach * 1.05, -1), spot(reach * 1.25, -1.3), spot(reach * 0.95, -1.5)], [0.16, 0.14, 0.11, 0.08, 0.01], 5, 9), index % 2 ? gold : '#e8b45a')
      }),
      ...boughs.map(({ path, radii }) => part(limb(path, radii, 5, 5), whiteGold)),
      ...crowns.map(({ at, size, colour }) => part(boulder(size), colour, { at, stretch: [1.15, 0.72, 0.9] })),
    ],
    [
      part(gem(0.2), '#9dff62', { at: [0.02, -0.28, 0.22], stretch: [0.8, 1.5, 0.7], glow: 1.35 }),
      ...[[-0.8, 0.52, 0.2], [0.76, 0.56, 0.2], [-0.3, 0.84, 0.3], [0.34, 0.86, 0.3], [0, 1.06, 0.4]].map(([x, y, z]) => part(gem(0.085), '#ffe88a', { at: [x, y, z], stretch: [1, 1.4, 1], glow: 1.4 })),
    ],
    orbit(5, 1.18, () => [shard(0.09, '#c4ff8a')], 0.14, -0.1),
  )

export const rootCoil = (radius: number, height: number, thickness: number, colour: string) => {
  const path = Array.from({ length: 9 }, (_, index): Triple => [Math.cos(index * 1.5) * radius, (index / 8) * height, Math.sin(index * 1.5) * radius])
  return part(limb(path, [thickness, thickness, thickness * 0.2], 4, 20), colour)
}
