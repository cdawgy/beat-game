import { arc, box, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gem, glyph, gold, orbit, rays, shard, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'

type TileLook = { stone: string; rim: string; claw: string; light: string }

const emberTile: TileLook = { stone: '#77708f', rim: '#a49dbd', claw: '#4d4763', light: '#ff7a3c' }
const divineTile: TileLook = { stone: '#fff1c2', rim: gold, claw: gold, light: '#ff8a2a' }
const corner = (index: number) => (index / 6) * Math.PI * 2

export const runeTile = ({ stone, rim, claw, light }: TileLook = emberTile) =>
  assemble(
    [
      part(tube(0.7, 0.78, 0.2, 6), stone, { turn: [Math.PI / 2, 0, 0] }),
      part(tube(0.6, 0.7, 0.1, 6), rim, { at: [0, 0, 0.13], turn: [Math.PI / 2, 0, 0] }),
      part(tube(0.5, 0.5, 0.06, 6), stone, { at: [0, 0, 0.17], turn: [Math.PI / 2, 0, 0] }),
      ...[0, 1, 2, 3, 4, 5].map((index) => part(cone(0.12, 0.42, 4), claw, { at: [Math.sin(corner(index)) * 0.8, Math.cos(corner(index)) * 0.8, 0.08], turn: [0.35, 0, -corner(index)] })),
    ],
    [
      ...[0.21, -0.11].flatMap((depth) => [
        part(arc(0.48, 0.045, Math.PI * 2, 6), light, { at: [0, 0, depth], turn: [0, 0, Math.PI / 2], glow: 1.25 }),
        ...glyph(0.62, light, [-0.07, 0, depth], 1.35),
      ]),
    ],
  )

const sparks = (places: [number, number, number][], colour: string) => places.map(([x, y, size]) => part(gem(size), colour, { at: [x, y, 0.1], stretch: [0.8, 1.7, 0.8], glow: 1.3 }))

export const runeMines = () =>
  assemble([], sparks([[-0.1, 1.02, 0.09], [0.22, 1.2, 0.06], [-0.34, 1.28, 0.05]], '#ffb061'), positioned(runeTile(), [0, -0.3, 0.3], 1, [-0.25, 0, 0.1]), positioned(runeTile(), [-0.92, 0.62, -0.3], 0.52, [-0.25, 0, -0.2]), positioned(runeTile(), [0.94, 0.66, -0.3], 0.52, [-0.25, 0, 0.3]))

export const leyLines = () => {
  const nodes = [0, 1, 2, 3, 4].map((index): Triple => [Math.sin((index / 5) * Math.PI * 2) * 1.2, Math.cos((index / 5) * Math.PI * 2) * 1.2, -0.12])
  const path = (from: Triple, to: Triple) => {
    const [across, along] = [to[0] - from[0], to[1] - from[1]]
    return part(box(0.07, Math.hypot(across, along), 0.05), '#ffa23c', { at: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2, -0.2], turn: [0, 0, -Math.atan2(across, along)], glow: 1.2 })
  }
  return assemble(
    [],
    [...nodes.map((node, index) => path(node, nodes[(index + 1) % 5])), ...nodes.map((node) => path([0, 0, 0], node)), ...rays(6, 0.62, 0.42, '#ffd257', [0, 0, -0.06])],
    positioned(runeTile(divineTile), [0, 0, 0.12], 0.8),
    ...nodes.map((node, index) => positioned(runeTile({ ...divineTile, stone: whiteGold }), node, 0.36, [0, 0, index * 0.3])),
    orbit(3, 1.35, () => [shard(0.09, '#ffd257')], 0.16),
  )
}
