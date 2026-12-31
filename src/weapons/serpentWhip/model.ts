import { ball, bothSides, box, cone, membrane, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, gold, leather, orbit, shard, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { circlePath, limb } from '../../scene/items/shapes'

type Scales = { skin: string; belly: string; crest: string; eye: string }

export const venomScales: Scales = { skin: '#58b838', belly: '#d4f07a', crest: '#2f8a3c', eye: '#fff36b' }
export const goldenScales: Scales = { skin: '#f0b429', belly: '#fff1c2', crest: '#4fc24a', eye: '#a4ff5a' }

export const serpentHead = ({ skin, belly, crest, eye }: Scales) =>
  assemble(
    [
      part(box(0.42, 0.2, 0.36), skin, { at: [0, 0.08, 0.02] }),
      part(box(0.32, 0.15, 0.36), skin, { at: [0, 0.07, 0.3], turn: [0.14, 0, 0] }),
      part(box(0.28, 0.08, 0.46), belly, { at: [0, -0.12, 0.2], turn: [0.42, 0, 0] }),
      ...bothSides((side) => [
        part(cone(0.035, 0.2, 4), '#fffbe6', { at: [side * 0.1, -0.05, 0.42], turn: [Math.PI, 0, 0] }),
        part(cone(0.07, 0.3, 4), crest, { at: [side * 0.17, 0.2, -0.16], turn: [-1.1, 0, -side * 0.3] }),
        part(membrane([[side * 0.16, 0.12, -0.05], [side * 0.42, 0.14, -0.2], [side * 0.36, -0.1, -0.22], [side * 0.14, -0.2, -0.12]]), crest),
      ]),
    ],
    [
      ...bothSides((side) => [part(box(0.08, 0.09, 0.13), eye, { at: [side * 0.19, 0.14, 0.2], glow: 1.4 }), part(box(0.03, 0.03, 0.16), '#ff4f6b', { at: [side * 0.04, -0.06, 0.74], turn: [0, side * 0.5, 0], glow: 1.2 })]),
      part(box(0.035, 0.03, 0.3), '#ff4f6b', { at: [0, -0.06, 0.55], glow: 1.2 }),
    ],
  )

export const serpentBody = (path: Triple[], radii: number[], { skin, belly }: Scales, segments?: number) => [
  part(limb(path, radii, 6, segments), skin),
  part(limb(path.map(([x, y, z]): Triple => [x, y, z + radii[1] * 0.55]), radii.map((radius) => radius * 0.62), 5, segments), belly),
]

const handle = (wrap: string, metal: string, [x, y]: [number, number], lean: number) => {
  const along = (distance: number): Triple => [x - Math.sin(lean) * distance, y + Math.cos(lean) * distance, 0]
  const turn: Triple = [0, 0, lean]
  return [
    part(tube(0.1, 0.12, 0.62), wrap, { at: along(0), turn }),
    ...[-0.18, 0, 0.18].map((distance) => part(tube(0.135, 0.135, 0.05), metal, { at: along(distance), turn })),
    part(tube(0.16, 0.13, 0.12), metal, { at: along(0.34), turn }),
    part(ball(0.16), metal, { at: along(-0.38) }),
  ]
}

export const serpentWhip = () => {
  const path: Triple[] = [[-0.62, -0.68, 0], [-0.2, -0.62, 0.04], [0.4, -0.82, 0.08], [0.72, -0.4, 0.06], [0.2, -0.05, 0.02], [-0.5, 0.18, 0], [-0.58, 0.72, 0.02], [-0.05, 0.92, 0.08], [0.26, 0.74, 0.12]]
  const head = serpentHead(venomScales)
  positioned(head, [0.42, 0.66, 0.16], 1.25, [0, 1.15, 0])
  return assemble([...handle(leather, gold, [-0.78, -0.98], -0.55), ...serpentBody(path, [0.08, 0.1, 0.13, 0.155, 0.165, 0.165, 0.155, 0.14, 0.12], venomScales)], [], head)
}

export const worldSerpent = () => {
  const coil: Triple[] = [
    [0, -1.12, -0.05],
    ...circlePath(0.9, -1.25, Math.PI * 1.36, 13).map(([x, y], index): Triple => [x, y, -0.05 + index * 0.012]),
    [-0.06, -0.62, 0.14],
    [0.26, -0.34, 0.2],
    [0.1, 0, 0.18],
    [0, 0.2, 0.16],
  ]
  const head = serpentHead(goldenScales)
  positioned(head, [0, 0.26, 0.34], 1.6, [0, 0.95, 0])
  head.add(assemble([], [-1, 0, 1].map((side) => part(cone(0.07, 0.32 - Math.abs(side) * 0.07, 4), whiteGold, { at: [side * 0.14, 0.3, 0.02], turn: [-0.2, 0, -side * 0.3], glow: 1.1 }))))
  const fins = Array.from({ length: 12 }, (_, index) => {
    const angle = -0.9 + index * 0.42
    return part(cone(0.085, 0.3, 4), goldenScales.crest, { at: [Math.cos(angle) * 1.12, Math.sin(angle) * 1.12, 0], turn: [0, 0, angle - Math.PI / 2] })
  })
  return assemble(
    [...handle('#3f8f45', whiteGold, [0, -1.5], 0), ...serpentBody(coil, [0.09, 0.15, 0.19, 0.2, 0.2, 0.19, 0.17, 0.16], goldenScales, 48), ...fins],
    [part(gem(0.16), '#8dff5a', { at: [0, -1.12, 0.2], stretch: [0.9, 1.3, 0.7], glow: 1.3 })],
    head,
    orbit(3, 0.62, () => [shard(0.09, '#c4ff8a')], 0.3, 0.1),
  )
}
