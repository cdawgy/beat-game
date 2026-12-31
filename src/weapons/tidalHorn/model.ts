import type { BufferGeometry } from 'three'
import { arc, cone, part, tube, type Triple } from '../../scene/creatures/parts'
import { assemble, floating, spinning } from '../../scene/items/model'
import { gem, gold, orbit, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { curvedBlade, limb, plate } from '../../scene/items/shapes'

type HornLook = { shell: string; band: string; spike: string; depth: string }

export const seaShell: HornLook = { shell: '#2b9fc0', band: gold, spike: '#f1e4c2', depth: '#0f4a5c' }
export const divineShell: HornLook = { shell: '#fff1c2', band: gold, spike: '#4ad0c8', depth: '#1d8fa8' }

const spine: Triple[] = [[-1.02, 0.62, 0], [-0.98, 0.1, 0], [-0.62, -0.42, 0], [0, -0.6, 0], [0.5, -0.3, 0], [0.68, 0.24, 0]]
const swell = [0.06, 0.1, 0.17, 0.25, 0.33, 0.5]
const bellTurn: Triple = [Math.PI / 2, 0, -0.2]

const bands: { from: Triple; to: Triple; radius: number }[] = [
  { from: [-1.03, 0.68, 0], to: [-1.02, 0.52, 0], radius: 0.11 },
  { from: [-0.84, -0.19, 0], to: [-0.76, -0.3, 0], radius: 0.185 },
  { from: [-0.16, -0.6, 0], to: [-0.02, -0.605, 0], radius: 0.285 },
]

const spikes: [number, number, number][] = [[-0.98, -0.3, 0.95], [-0.5, -0.72, 0.42], [0.2, -0.86, -0.3], [0.78, -0.42, -1]]

export const curledHorn = ({ shell, band, spike, depth }: HornLook) =>
  assemble(
    [
      part(limb(spine, swell, 7, 15), shell),
      ...bands.map(({ from, to, radius }) => part(limb([from, to], [radius, radius], 7, 1), band)),
      ...spikes.map(([x, y, lean]) => part(cone(0.1, 0.36, 4), spike, { at: [x, y, 0], turn: [0, 0, Math.PI - lean] })),
      part(arc(0.5, 0.075, Math.PI * 2, 12), band, { at: [0.69, 0.27, 0], turn: bellTurn }),
      part(tube(0.45, 0.45, 0.05, 10), depth, { at: [0.69, 0.27, 0], turn: [0, 0, -0.2] }),
    ],
  )

const breaker = (size: number, water: string, foam: string, side: number): BufferGeometry[] => {
  const crest = [0.62, 0.56, 0.46, 0.36, 0.26, 0.15, 0].map((width) => width * size)
  const turn: Triple = [0, side > 0 ? 0 : Math.PI, 0]
  return [
    part(plate(curvedBlade(size, Math.PI, -0.35, crest), size * 0.24, size * 0.05), water, { turn, glow: 1 }),
    part(plate(curvedBlade(size * 1.1, Math.PI * 0.94, -0.42, [0.08, 0.13, 0.15, 0.15, 0.15, 0.13, 0].map((width) => width * size)), size * 0.32), foam, { turn, glow: 1.1 }),
  ]
}

const surge = (size: number, at: Triple, side: number, water = '#36b8d8') => {
  const [body, foam] = breaker(size, water, '#dcfbff', side)
  const wave = assemble([body], [foam])
  return floating(positioned(wave, at), 0.04, at[0] * 4)
}

export const tidalHorn = () =>
  assemble(
    [],
    [part(gem(0.08), '#dcfbff', { at: [0.15, 1.16, 0.1], glow: 1.2 }), part(gem(0.06), '#dcfbff', { at: [1.32, 1.12, 0.1], glow: 1.2 })],
    curledHorn(seaShell),
    surge(0.42, [0.98, 0.56, 0.05], 1),
    surge(0.34, [0.5, 0.56, 0.12], -1, '#4ad0c8'),
  )

export const currentRibbon = (radius: number, start: number, y: number, thickness = 1) => {
  const path = Array.from({ length: 7 }, (_, index): Triple => [Math.cos(start + index * 0.42) * radius, y + Math.sin(index * 0.5) * 0.16, Math.sin(start + index * 0.42) * radius])
  const crest = path.map(([x, height, z]): Triple => [x, height + 0.1 * thickness, z])
  const thickened = (radii: number[]) => radii.map((each) => each * thickness)
  return assemble([], [part(limb(path, thickened([0.01, 0.1, 0.13, 0.1, 0.01]), 4, 14), '#4fd8ee'), part(limb(crest, thickened([0.01, 0.045, 0.06, 0.045, 0.01]), 4, 14), '#e6fdff')])
}

export const maelstrom = () => {
  const horn = curledHorn(divineShell)
  const whirl = assemble([], [], ...[0, 1, 2].map((arm) => currentRibbon(1.12 + (arm % 2) * 0.08, arm * 2.1, -0.62 + arm * 0.12)))
  return assemble([], [], horn, surge(0.52, [1.06, 0.62, 0.05], 1), surge(0.44, [0.46, 0.62, 0.12], -1, '#4ad0c8'), spinning(whirl, 0.22), orbit(3, 1.35, () => [part(gem(0.1), whiteGold, { stretch: [0.8, 1.6, 0.8], glow: 1.2 })], -0.2, 0.5))
}
