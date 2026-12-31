import { bothSides, box, part, tube } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { gem, gold, orbit, ring, shard, whiteGold, zigzag } from '../../scene/items/pieces'

const openBook = (cover: string, page: string, clasp: string) =>
  bothSides((side) => [
    part(box(0.86, 1.18, 0.12), cover, { at: [side * 0.43, 0, -0.04], turn: [0, -side * 0.28, 0] }),
    part(box(0.74, 1.04, 0.14), page, { at: [side * 0.4, 0, 0.05], turn: [0, -side * 0.28, 0] }),
    ...[0.52, -0.52].map((y) => part(box(0.16, 0.16, 0.18), clasp, { at: [side * 0.8, y, 0.08], turn: [0, -side * 0.28, 0] })),
  ])

export const stormTome = () =>
  assemble(
    [...openBook('#3b4aa8', '#f3ead2', gold), part(tube(0.07, 0.07, 1.22), gold, { at: [0, 0, -0.14] })],
    [
      ...[0.3, 0.12, -0.06, -0.24].flatMap((y) => bothSides((side) => [part(box(0.44, 0.045, 0.02), '#5b6cff', { at: [side * 0.38, y - 0.04, 0.24], turn: [0, -side * 0.28, 0] })])),
      ...zigzag('#cfdcff', [0, 0.82, 0.35], 0.9),
      ...zigzag('#9db4ff', [-0.62, 0.72, 0.3], 0.55, 0.7),
      ...zigzag('#9db4ff', [0.66, 0.66, 0.3], 0.55, -0.7),
      part(gem(0.13), '#cfdcff', { at: [0, 0.38, 0.45], glow: 1.3 }),
    ],
  )

export const tempest = () => {
  const storm = orbit(3, 1.1, () => [shard(0.15, '#cfdcff'), ...zigzag('#9db4ff', [0, -0.36, 0], 0.4)], 0.22, 0.1)
  const crown = assemble([], [ring(0.5, 0.045, whiteGold, [0, 0, 0], [Math.PI / 2, 0, 0]), ...[0, 1, 2, 3, 4, 5].flatMap((point) => zigzag('#dfe8ff', [Math.sin(point * 1.05) * 0.5, 0.18, Math.cos(point * 1.05) * 0.5], 0.36))])
  crown.position.y = 0.92
  return assemble(
    [...openBook(whiteGold, '#ffffff', gold), part(tube(0.09, 0.09, 1.3), gold, { at: [0, 0, -0.14] })],
    [
      ...[0.3, 0.1, -0.1, -0.3].flatMap((y) => bothSides((side) => [part(box(0.46, 0.05, 0.02), '#6c7dff', { at: [side * 0.38, y, 0.25], turn: [0, -side * 0.28, 0] })])),
      part(gem(0.2), '#eef3ff', { at: [0, 0, 0.42], glow: 1.3 }),
      ...zigzag('#eef3ff', [0, 0.5, 0.45], 0.65),
    ],
    spinning(crown, 0.12),
    storm,
  )
}
