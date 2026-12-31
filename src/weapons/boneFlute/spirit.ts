import { ball, bothSides, box, part, type Triple } from '../../scene/creatures/parts'
import { assemble } from '../../scene/items/model'
import { limb } from '../../scene/items/shapes'

type SpiritLook = { body: string; tail: string; eye: string }

export const paleSpirit: SpiritLook = { body: '#c9fff0', tail: '#7fe0cc', eye: '#16343a' }
export const soulSpirit: SpiritLook = { body: '#a6ffe6', tail: '#3fd9b0', eye: '#0f3b36' }
export const goldenSpirit: SpiritLook = { body: '#fff3c4', tail: '#ffc94d', eye: '#5a2f0c' }

export const spirit = (size: number, { body, tail, eye }: SpiritLook, sway = 1) => {
  const path: Triple[] = [[0, 0.05, 0], [sway * 0.12, -0.45, -0.02], [-sway * 0.18, -0.85, -0.04], [sway * 0.12, -1.25, -0.06]]
  const ghost = assemble(
    [],
    [
      part(limb(path, [0.32, 0.27, 0.16, 0.01], 6, 7), tail),
      part(ball(0.36), body, { at: [0, 0.12, 0.05] }),
      ...bothSides((side) => [
        part(box(0.1, 0.15, 0.08), eye, { at: [side * 0.12, 0.15, 0.36] }),
        part(ball(0.11), body, { at: [side * 0.38, -0.2, 0.12], stretch: [1.3, 0.8, 0.8] }),
      ]),
      part(ball(0.06), eye, { at: [0, -0.04, 0.37], stretch: [0.9, 1.4, 0.6] }),
    ],
  )
  ghost.scale.setScalar(size)
  return ghost
}
