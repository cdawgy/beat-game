import { ball, box, part, tube } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { darkSteel, feathers, gem, glyph, gold, orbit, rays, ring, steel, sunHalo, whiteGold } from '../../scene/items/pieces'

export const sacredWard = () =>
  assemble(
    [
      part(tube(0.78, 0.78, 0.14, 10), steel, { turn: [Math.PI / 2, 0, 0] }),
      part(tube(0.58, 0.58, 0.2, 10), '#f4e3b0', { turn: [Math.PI / 2, 0, 0] }),
      ring(0.79, 0.09, gold),
      ...[0, 1, 2, 3].map((corner) => part(ball(0.09), darkSteel, { at: [Math.cos((corner * Math.PI) / 2 + 0.79) * 0.79, Math.sin((corner * Math.PI) / 2 + 0.79) * 0.79, 0.08] })),
    ],
    [...rays(8, 0.88, 0.34, '#fff0a0'), ring(0.34, 0.05, gold, [0, 0, 0.13]), ...rays(8, 0.2, 0.24, gold, [0, 0, 0.12]), part(gem(0.19), '#fff6c8', { at: [0, 0, 0.17], glow: 1.3 })],
  )

const radiantIvory = '#fff6dc'

export const hallowedGround = () => {
  const halo = sunHalo(0.98)
  halo.position.z = -0.16
  const wings = assemble([], feathers('#fffbe8', gold, 1.3))
  wings.position.set(0, -0.15, -0.26)
  const runes = orbit(4, 1.05, () => glyph(0.24, '#fff6c8', [-0.03, 0, 0]), 0.14, -0.55)
  return assemble(
    [part(tube(0.62, 0.62, 0.16, 8), whiteGold, { turn: [Math.PI / 2, 0, 0] }), ring(0.64, 0.09, gold, [0, 0, 0.04])],
    [part(box(0.14, 0.86, 0.06), '#ffd257', { at: [0, -0.04, 0.12] }), part(box(0.6, 0.14, 0.06), '#ffd257', { at: [0, 0.12, 0.12] }), part(gem(0.2), radiantIvory, { at: [0, 0.12, 0.2], glow: 1.3 })],
    spinning(halo, 0.05, 'z'),
    wings,
    runes,
  )
}
