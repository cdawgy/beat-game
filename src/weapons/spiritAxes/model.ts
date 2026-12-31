import { arc, ball, bothSides, box, cone, part } from '../../scene/creatures/parts'
import { assemble, floating } from '../../scene/items/model'
import { axe, feathers, gem, gold, orbit, rays, shard, steel, whiteGold } from '../../scene/items/pieces'

export const spiritAxes = () => {
  const crossed = [-1, 1].map((side) => {
    const single = assemble(axe(steel, '#8ff4ff', 1.6))
    single.rotation.set(0, side > 0 ? 0 : Math.PI, -0.62)
    single.position.set(side * 0.3, 0, side * 0.09)
    return single
  })
  return assemble([], [part(arc(0.2, 0.035, Math.PI * 2, 12), '#8ff4ff', { at: [0, -0.25, 0.2], glow: 1.2 }), part(gem(0.11), '#dffcff', { at: [0, -0.25, 0.2] })], ...crossed)
}

export const ravenstorm = () => {
  const crossed = [-1, 1].map((side) => {
    const single = assemble(axe(whiteGold, gold), [part(arc(0.46, 0.045, Math.PI * 0.85, 8), '#8ff4ff', { at: [0.36, 0.56, 0], turn: [0, 0, -Math.PI * 0.425], stretch: [1, 1.25, 1], glow: 1.3 })])
    single.rotation.set(0, side > 0 ? 0 : Math.PI, -0.62)
    single.position.set(side * 0.34, 0, side * 0.09)
    single.scale.setScalar(1.12)
    return single
  })
  const ravenWings = assemble([], feathers('#7b6bd8', '#c9f6ff', 1.2))
  ravenWings.position.set(0, -0.15, -0.22)
  const blades = orbit(6, 1.2, () => [shard(0.13, gold)], 0.3, -0.2)
  return assemble(
    [part(ball(0.2), '#2a2440', { at: [0, -0.2, 0.22] }), part(cone(0.08, 0.24, 4), gold, { at: [0, -0.24, 0.46], turn: [Math.PI / 2, 0, 0] })],
    [...bothSides((side) => [part(box(0.07, 0.06, 0.04), '#8ff4ff', { at: [side * 0.09, -0.15, 0.4], glow: 1.5 })]), ...rays(8, 0.3, 0.2, gold, [0, -0.2, 0.14])],
    ...crossed,
    ravenWings,
    floating(blades, 0.05),
  )
}
