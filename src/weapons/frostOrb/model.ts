import { boulder, box, part } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { gem, gold, orbit, ring, shard, whiteGold } from '../../scene/items/pieces'

type SnowflakeLook = { radius: number; thickness: number; colour: string; tip: string; lean?: number }

export const snowflake = ({ radius, thickness, colour, tip, lean = 0 }: SnowflakeLook) =>
  Array.from({ length: 6 }, (_, index) => lean + (index / 6) * Math.PI * 2).flatMap((angle) => {
    const spoke = (distance: number, across = 0): [number, number, number] => [-Math.sin(angle) * distance + Math.cos(angle) * across, Math.cos(angle) * distance + Math.sin(angle) * across, 0]
    return [
      part(box(thickness, radius * 0.9, thickness), colour, { at: spoke(radius * 0.5), turn: [0, 0, angle] }),
      part(gem(thickness * 1.05), tip, { at: spoke(radius), turn: [0, 0, angle], stretch: [1, 1.7, 1] }),
      ...[0.58, 0.8].flatMap((share, order) =>
        [-1, 1].map((side) => {
          const length = radius * (order ? 0.2 : 0.32)
          return part(box(thickness * 0.8, length, thickness * 0.8), colour, { at: spoke(radius * share + length * 0.35, side * length * 0.38), turn: [0, 0, angle - side * 0.85] })
        }),
      ),
    ]
  })

export const iceBall = (radius: number, colour = '#46a8ea') =>
  assemble(
    [part(boulder(radius), colour), part(gem(radius * 0.72), '#8fdcff', { at: [radius * 0.12, radius * 0.1, radius * 0.5], turn: [0.3, 0.4, 0.2] })],
    [part(gem(radius * 0.3), '#ffffff', { at: [-radius * 0.38, radius * 0.45, radius * 0.72], stretch: [1, 1.3, 0.6], glow: 1.15 }), part(gem(radius * 0.14), '#ffffff', { at: [radius * 0.12, radius * 0.72, radius * 0.6] })],
  )

export const frostOrb = () => {
  const flake = assemble(snowflake({ radius: 1.05, thickness: 0.13, colour: '#a6e2ff', tip: '#e6f9ff' }))
  flake.position.z = -0.12
  return assemble([], [], spinning(flake, 0.03, 'z'), iceBall(0.5))
}

export const absoluteZero = () => {
  const goldenFlake = assemble(
    [0, 1, 2, 3, 4, 5].flatMap((index) => {
      const angle = ((index + 0.5) / 6) * Math.PI * 2
      return [part(gem(0.17), index % 2 ? gold : whiteGold, { at: [-Math.sin(angle) * 0.72, Math.cos(angle) * 0.72, 0], turn: [0, 0, angle], stretch: [0.8, 2.2, 0.7] })]
    }),
  )
  const iceFlake = assemble(snowflake({ radius: 1.22, thickness: 0.15, colour: '#8fdcff', tip: gold }))
  goldenFlake.position.z = -0.1
  iceFlake.position.z = -0.14
  return assemble(
    [],
    [ring(0.66, 0.05, gold, [0, 0, 0], [0.4, 0.3, 0])],
    spinning(goldenFlake, -0.04, 'z'),
    spinning(iceFlake, 0.03, 'z'),
    iceBall(0.54, '#6cc6ff'),
    orbit(3, 1.3, () => [shard(0.15, '#d8f5ff')], 0.18),
  )
}
