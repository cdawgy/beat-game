import { ball, box, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { gem, gold, rays, ring, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { curvedBlade, plate } from '../../scene/items/shapes'

const bladeRadius = 0.95
const hiltAngle = -0.75
const tipAngle = 2
const bladeWidths = [0.24, 0.34, 0.4, 0.42, 0.38, 0.27, 0]
const edgeWidths = [0.06, 0.09, 0.1, 0.1, 0.09, 0.07, 0]

type Metal = { blade: string; edge: string; grip: string; stars: string }

const belowHilt = (distance: number, z = 0): Triple => [
  Math.cos(hiltAngle) * (bladeRadius - 0.13) + Math.sin(hiltAngle) * distance,
  Math.sin(hiltAngle) * (bladeRadius - 0.13) - Math.cos(hiltAngle) * distance,
  z,
]

const alongHilt: Triple = [0, 0, hiltAngle]

const crescentSword = ({ blade, edge, grip, stars }: Metal) =>
  assemble(
    [
      part(plate(curvedBlade(bladeRadius, hiltAngle, tipAngle, bladeWidths), 0.16, 0.05), blade),
      part(box(0.62, 0.13, 0.26), gold, { at: belowHilt(0.02), turn: alongHilt }),
      part(tube(0.085, 0.085, 0.62), grip, { at: belowHilt(0.38), turn: alongHilt }),
      ...[0.2, 0.36, 0.52].map((distance) => part(tube(0.11, 0.11, 0.07), gold, { at: belowHilt(distance), turn: alongHilt })),
      part(ball(0.15), gold, { at: belowHilt(0.76) }),
    ],
    [
      part(plate(curvedBlade(bladeRadius + 0.09, hiltAngle + 0.12, tipAngle + 0.08, edgeWidths), 0.09), edge, { glow: 1.1 }),
      ...[0.1, 0.62, 1.14].flatMap((angle) => [-1, 1].map((face) => part(gem(0.075), stars, { at: [Math.cos(angle) * 0.75, Math.sin(angle) * 0.75, face * 0.09], glow: 1.3 }))),
      ...[-1, 1].map((face) => part(gem(0.11), stars, { at: belowHilt(0.02, face * 0.13), glow: 1.3 })),
    ],
  )

export const moonblade = () => crescentSword({ blade: '#93a5e6', edge: '#e6eeff', grip: '#3c4288', stars: '#f4f7ff' })

export const eclipseDisc = (radius: number) => {
  const corona = assemble([], [ring(radius * 1.04, radius * 0.1, '#ffb93a'), ...rays(12, radius * 1.08, radius * 0.5, gold)])
  return assemble(
    [part(tube(radius, radius, radius * 0.22, 12), '#2b2150', { turn: [Math.PI / 2, 0, 0] })],
    [ring(radius * 0.84, radius * 0.035, '#9d7bff', [0, 0, radius * 0.12])],
    spinning(corona, 0.05, 'z'),
  )
}

export const eclipse = () =>
  assemble([], [], crescentSword({ blade: whiteGold, edge: '#ffcf57', grip: '#5a3fb0', stars: '#8f6bff' }), positioned(eclipseDisc(0.42), [-0.16, 0.1, 0]))
