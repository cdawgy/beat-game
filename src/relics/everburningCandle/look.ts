import { arc, ball, part, tube } from '../../scene/creatures/parts'
import type { Piece, Wearing } from '../../scene/hero/equipment'
import type { RelicLook } from '../../scene/items/itemLooks'
import { assemble } from '../../scene/items/model'
import { flame, gold, ring } from '../../scene/items/pieces'

const candleFlame = (height: number) => [
  part(tube(height * 0.22, height * 0.24, height, 6), '#f6ecd0', { at: [0, height / 2, 0] }),
]

const everburningCandle = () =>
  assemble(
    [
      ...candleFlame(1.05).map((wax) => wax.translate(0, -0.6, 0)),
      part(tube(0.56, 0.42, 0.14, 9), gold, { at: [0, -0.64, 0] }),
      part(tube(0.14, 0.34, 0.26, 7), gold, { at: [0, -0.84, 0] }),
      part(arc(0.22, 0.05, Math.PI * 2, 10), gold, { at: [0.6, -0.58, 0] }),
      part(ball(0.11), '#f6ecd0', { at: [0.2, 0.28, 0.12], stretch: [1, 2, 1] }),
      part(ball(0.09), '#f6ecd0', { at: [-0.22, 0.36, 0.08], stretch: [1, 1.6, 1] }),
      part(tube(0.025, 0.025, 0.14, 4), '#3a2a20', { at: [0, 0.5, 0] }),
    ],
    [...flame(0.62, [0, 0.52, 0]), ring(0.55, 0.025, '#ffd96b', [0, 0.78, -0.2], [0, 0, 0], 0.9)],
  )

const candles = ({ anatomy, mastery }: Wearing): Piece[] => {
  const count = 3 + Math.round(mastery * 4)
  const wax = []
  const fire = []
  for (let index = 0; index < count; index++) {
    const angle = (index / count) * Math.PI * 2
    const x = Math.sin(angle) * 0.45
    const z = Math.cos(angle) * 0.45 - 0.08
    wax.push(...candleFlame(0.2).map((stick) => stick.translate(x, 0.5, z)))
    fire.push(...flame(0.26, [x, 0.7, z]))
  }
  wax.push(ring(0.45, 0.04, gold, [0, 0.5, -0.08], [Math.PI / 2, 0, 0], 1))
  return [{ object: assemble(wax, fire), parent: anatomy.head }]
}

export const look: RelicLook = { model: everburningCandle, worn: candles }
