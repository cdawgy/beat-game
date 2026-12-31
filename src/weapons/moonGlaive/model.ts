import { part, tube } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { darkSteel, gem, gold, orbit, ring, whiteGold } from '../../scene/items/pieces'
import { curvedBlade, plate, starOutline } from '../../scene/items/shapes'

const hook = (radius: number, widths: number[]) => curvedBlade(radius, -1.75, 1.05, widths)

const windmill = (blades: number, radius: number, metal: string, edge: string, lean = 0) => {
  const steel = Array.from({ length: blades }, (_, index) => part(plate(hook(radius, [0.2, 0.26, 0.3, 0.3, 0.25, 0.16, 0]), 0.15, 0.045).translate(0, radius, 0), metal, { turn: [0, 0, lean + (index / blades) * Math.PI * 2] }))
  const light = Array.from({ length: blades }, (_, index) => part(plate(hook(radius + 0.08, [0.03, 0.07, 0.09, 0.09, 0.08, 0.06, 0]), 0.08).translate(0, radius, 0), edge, { turn: [0, 0, lean + (index / blades) * Math.PI * 2], glow: 1.15 }))
  return { steel, light }
}

export const spinningGlaive = () => {
  const { steel, light } = windmill(3, 0.6, '#5b9cec', '#d8f6ff')
  return assemble(
    [...steel, part(tube(0.27, 0.27, 0.26, 8), darkSteel, { turn: [Math.PI / 2, 0, 0] })],
    [...light, ...[-1, 1].flatMap((face) => [ring(0.24, 0.045, gold, [0, 0, face * 0.13]), part(gem(0.15), '#e8fbff', { at: [0, 0, face * 0.15], glow: 1.3 })])],
  )
}

export const moonGlaive = () => assemble([], [], spinning(spinningGlaive(), -0.12, 'z'))

export const crescentMoon = (radius: number, colour: string, glow = 1.2) => part(plate(curvedBlade(radius, -2, 2, [0, 0.42, 0.66, 0.78, 0.66, 0.42, 0].map((width) => width * radius)), radius * 0.3), colour, { glow })

export const divineGlaive = () => {
  const great = windmill(3, 0.66, whiteGold, '#ffd257')
  const small = windmill(3, 0.4, '#5bb0f5', '#d8f6ff', Math.PI / 3)
  const inner = assemble(small.steel, small.light)
  inner.position.z = -0.12
  return assemble(
    [...great.steel, part(tube(0.31, 0.31, 0.3, 8), gold, { turn: [Math.PI / 2, 0, 0] })],
    [...great.light, ring(0.72, 0.035, gold, [0, 0, -0.02]), ...[-1, 1].map((face) => part(plate(starOutline(4, 0.27, 0.1), 0.08), '#ffffff', { at: [0, 0, face * 0.17], glow: 1.15 }))],
    inner,
  )
}

export const lunarCyclone = () => assemble([], [], spinning(divineGlaive(), -0.16, 'z'), orbit(4, 1.42, (index) => [crescentMoon(index % 2 ? 0.17 : 0.23, index % 2 ? '#a8ecff' : '#ffe08a')], 0.2))
