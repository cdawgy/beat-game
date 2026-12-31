import type { Group } from 'three'
import { ball, bothSides, box, cone, membrane, part, type Triple } from '../../scene/creatures/parts'
import { assemble, floating } from '../../scene/items/model'
import { gold, orbit, rays, ring, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'
import { limb } from '../../scene/items/shapes'

type Plumage = { body: string; feather: string; tip: string; beak: string; eye: string }

export const nightPlumage: Plumage = { body: '#665cd0', feather: '#7a70ea', tip: '#c6c2ff', beak: gold, eye: '#ffffff' }
export const allfatherPlumage: Plumage = { body: '#4a3f92', feather: '#6656c4', tip: '#ffd257', beak: '#ffd257', eye: '#8ff4ff' }

const featherEnds: [number, number][] = [[1.42, 0.74], [1.48, 0.38], [1.36, 0.02], [1.12, -0.28], [0.8, -0.42], [0.46, -0.36]]

export const ravenWings = ({ feather, tip }: Plumage, lift: number) =>
  bothSides((side) => {
    const place = (x: number, y: number, z = 0): Triple => [side * x * (1 - lift * 0.35), y + lift * x * x, z]
    return [
      part(limb([place(0.12, 0.02, 0.04), place(0.55, 0.42, 0.06), place(1.02, 0.52, 0.02), place(1.42, 0.78)], [0.1, 0.085, 0.06, 0.02], 5, 6), feather),
      ...featherEnds.map(([x, y], index) => {
        const root = 1 - index * 0.17
        return part(membrane([place(root, 0.46 - index * 0.06), place(root + 0.24, 0.54 - index * 0.07), place(x, y, -0.03), place(root - 0.24, 0.2 - index * 0.08)]), index % 2 ? feather : tip)
      }),
    ]
  })

export const flyingRaven = (plumage: Plumage, lift = 0): Group =>
  assemble(
    [
      part(ball(0.34), plumage.body, { stretch: [0.9, 0.95, 1.5] }),
      part(ball(0.27), plumage.body, { at: [0, 0.24, 0.48] }),
      part(cone(0.12, 0.46, 4), plumage.beak, { at: [0, 0.17, 0.86], turn: [Math.PI / 2 + 0.2, 0, 0] }),
      ...[-1, 0, 1].map((side) => part(membrane([[side * 0.05, 0, -0.3], [side * 0.18 - 0.09, -0.34, -0.72], [side * 0.24, -0.46, -0.8], [side * 0.18 + 0.09, -0.34, -0.72]]), side ? plumage.feather : plumage.tip)),
      ...ravenWings(plumage, lift),
    ],
    bothSides((side) => [part(box(0.08, 0.08, 0.08), plumage.eye, { at: [side * 0.18, 0.31, 0.62], glow: 1.4 })]),
  )

export const ravenFlock = () =>
  assemble(
    [],
    [],
    positioned(flyingRaven(nightPlumage, 0.2), [-0.05, -0.4, 0.3], 1.05, [0.15, 0.85, -0.16]),
    positioned(flyingRaven(nightPlumage, 0.2), [-0.5, 0.86, -0.5], 0.38, [0.15, 0.9, 0.25]),
    positioned(flyingRaven(nightPlumage, 0.2), [0.5, 1, -0.5], 0.3, [0.15, 0.9, -0.2]),
  )

const halo = () => assemble([], [ring(0.34, 0.035, whiteGold), ...rays(8, 0.36, 0.24, gold)])

export const allfathersWings = () => {
  const chief = positioned(flyingRaven(allfatherPlumage, 0.28), [0, 0, 0], 1.25, [0.15, 0.75, 0])
  const brood = orbit(3, 1.25, () => [], 0.12, -0.55)
  brood.children.forEach((perch) => perch.add(positioned(flyingRaven(nightPlumage), [0, 0, 0], 0.3, [0.15, Math.PI / 2, 0.1])))
  return assemble([], [], chief, positioned(halo(), [0.3, 0.62, 0.3]), floating(brood, 0.05))
}
