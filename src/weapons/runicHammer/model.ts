import { ball, bothSides, boulder, box, cone, part, tube } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { darkSteel, gem, glyph, gold, leather, orbit, steel, whiteGold, wood } from '../../scene/items/pieces'

export const runicHammer = () =>
  assemble(
    [
      part(tube(0.085, 0.095, 1.55), wood, { at: [0, -0.25, 0] }),
      ...[-0.85, -0.68, -0.51].map((y) => part(tube(0.115, 0.115, 0.1), leather, { at: [0, y, 0] })),
      part(ball(0.14), gold, { at: [0, -1.04, 0] }),
      part(box(1.15, 0.66, 0.6), steel, { at: [0, 0.62, 0] }),
      ...bothSides((side) => [
        part(box(0.18, 0.76, 0.7), darkSteel, { at: [side * 0.62, 0.62, 0] }),
        part(box(0.08, 0.6, 0.55), steel, { at: [side * 0.75, 0.62, 0] }),
      ]),
      part(box(0.3, 0.14, 0.66), gold, { at: [0, 1, 0] }),
      part(box(0.3, 0.14, 0.66), gold, { at: [0, 0.24, 0] }),
    ],
    [...glyph(0.46, '#ffb347', [-0.06, 0.62, 0.32]), ...glyph(0.46, '#ffb347', [-0.06, 0.62, -0.32])],
  )

export const worldbreaker = () => {
  const stones = orbit(5, 1.15, (index) => [part(boulder(0.15 + (index % 2) * 0.06), '#d98a3c'), part(gem(0.08), '#ffe38a', { at: [0, 0.14, 0.08], glow: 1.4 })], 0.16, 0.05)
  return assemble(
    [
      part(tube(0.1, 0.11, 1.7), whiteGold, { at: [0, -0.3, 0] }),
      ...[-0.9, -0.68, -0.46].map((y) => part(tube(0.14, 0.14, 0.11), gold, { at: [0, y, 0] })),
      part(box(1.45, 0.82, 0.74), whiteGold, { at: [0, 0.66, 0] }),
      ...bothSides((side) => [
        part(box(0.24, 1, 0.9), gold, { at: [side * 0.78, 0.66, 0] }),
        part(cone(0.38, 0.4, 4), whiteGold, { at: [side * 1.08, 0.66, 0], turn: [0, 0, -side * Math.PI / 2] }),
      ]),
    ],
    [
      ...glyph(0.62, '#ff9d1f', [-0.08, 0.66, 0.4]),
      ...glyph(0.62, '#ff9d1f', [-0.08, 0.66, -0.4]),
      ...[-0.52, 0.52].map((x) => part(box(0.07, 0.86, 0.78), '#ffb02e', { at: [x, 0.66, 0] })),
      part(gem(0.24), '#ffd257', { at: [0, 1.28, 0], stretch: [1, 1.7, 1], glow: 1.3 }),
      part(gem(0.18), '#ffd257', { at: [0, -1.2, 0], glow: 1.3 }),
    ],
    stones,
  )
}
