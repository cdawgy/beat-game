import { cone, part } from '../parts'
import { block, eyes, limb, mirror, orb, spike } from '../shapes'

export const goblinSkin = '#76e04c'
export const goblinDark = '#47a838'
export const leather = '#8a5a2b'
export const wood = '#6b4222'
export const ivory = '#f2e6c8'

export const goblinBody = (tunic = leather) => [
  ...[-1, 1].flatMap((side) => [
    block([0.24, 0.5, 0.28], goblinDark, mirror(side, [0.22, 0.25, 0])),
    limb(mirror(side, [0.32, 0.95, 0]), mirror(side, [0.68, 0.62, 0.28]), 0.12, 0.11, goblinSkin),
    part(cone(0.25, 0.85, 4), goblinSkin, { at: mirror(side, [0.74, 1.48, -0.02]), turn: [0, 0, -side * 1.3], stretch: [1, 1, 0.45] }),
  ]),
  ...eyes('#ffe14d', 0.17, 1.42, 0.5),
  orb(0.45, tunic, [0, 0.75, 0], [1, 1.05, 0.85]),
  orb(0.46, goblinSkin, [0, 1.3, 0.1]),
  spike([0, 1.27, 0.45], [0, 1.2, 0.85], 0.11, goblinDark),
]

export const gold = '#e0a53a'
export const iron = '#8fa0b8'
export const blue = '#4a8fe0'
export const boarMane = '#3a2214'
