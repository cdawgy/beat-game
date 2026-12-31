import type { BufferGeometry } from 'three'
import { part, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { gold, orbit, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { plate, starOutline, type Outline } from '../../scene/items/shapes'

type StarLook = { size: number; body: string; heart: string; lean?: number }

export const star = ({ size, body, heart, lean = 0 }: StarLook) => ({
  body: part(plate(starOutline(5, size, size * 0.48, lean), size * 0.42, size * 0.13), body),
  heart: part(plate(starOutline(5, size * 0.62, size * 0.29, lean), size * 0.5), heart, { glow: 1.15 }),
})

const streak = (length: number, width: number): Outline => [[-width, 0], [width, 0], [width * 0.45, length * 0.55], [0, length]]

const cometTail = (size: number, colours: [string, string, string], lean: number, [x, y, z]: Triple): BufferGeometry[] =>
  [-1, 1, 0].map((lane, index) => {
    const isMiddle = lane === 0
    const across = lane * size * 0.42
    return part(plate(streak(size * (isMiddle ? 3 : 1.95), size * (isMiddle ? 0.34 : 0.24)), size * 0.1), colours[index], {
      at: [x + Math.cos(lean) * across, y + Math.sin(lean) * across, z + (isMiddle ? 0.03 : -0.03)],
      turn: [0, 0, lean],
      glow: isMiddle ? 1.1 : 1,
    })
  })

export const comet = (size: number, look: Omit<StarLook, 'size'>, tail: [string, string, string], lean: number) => {
  const { body, heart } = star({ size, ...look })
  return assemble([body], [heart, ...cometTail(size, tail, lean, [-Math.sin(lean) * size * 0.3, Math.cos(lean) * size * 0.3, -size * 0.2])])
}

const pinkTail: [string, string, string] = ['#b46bff', '#ff7fd6', '#ffd0f4']
const goldenTail: [string, string, string] = ['#ff9fe6', '#ff9d3c', '#ffe39a']

export const starfall = () =>
  assemble(
    [],
    [],
    positioned(comet(0.68, { body: '#ff8ede', heart: '#fff0fb', lean: 0.2 }, pinkTail, 0.72), [0.45, -0.5, 0.1]),
    positioned(comet(0.24, { body: '#ffc4f3', heart: '#ffffff', lean: 0.4 }, pinkTail, 0.72), [0.85, 0.55, -0.2]),
    positioned(comet(0.2, { body: '#ffc4f3', heart: '#ffffff' }, pinkTail, 0.72), [-0.72, -0.62, -0.1]),
  )

export const meteorShower = () => {
  const attendants = orbit(3, 1.2, () => [], 0.12, -0.35)
  attendants.children.forEach((perch) => perch.add(comet(0.17, { body: gold, heart: '#ffffff' }, goldenTail, 0.7)))
  return assemble(
    [],
    [],
    positioned(comet(0.8, { body: gold, heart: '#ffffff', lean: 0.2 }, goldenTail, 0.72), [0.4, -0.45, 0.1]),
    positioned(comet(0.36, { body: whiteGold, heart: '#ff9fe6', lean: 0.5 }, goldenTail, 0.72), [1.02, 0.6, -0.15]),
    positioned(comet(0.34, { body: whiteGold, heart: '#ff9fe6' }, goldenTail, 0.72), [-0.75, -0.75, -0.1]),
    positioned(comet(0.26, { body: '#ff8ede', heart: '#ffffff' }, pinkTail, 0.72), [0.2, 1.05, -0.3]),
    attendants,
  )
}
