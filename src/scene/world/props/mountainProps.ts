import { buildProp, cone, gem, glow, rock, tube } from '../parts'

export const snowPine = () =>
  buildProp([
    tube('#4a3428', 0.22, 0.34, 1.1, [0, 0.55, 0]),
    ...[[1.6, 0.9], [1.25, 1.9], [0.85, 2.85]].flatMap(([radius, base]) => [
      cone('#1d4448', radius, 1.7, [0, base + 0.85, 0], undefined, 7),
      cone('#dceaf8', radius * 0.62, 1.05, [0, base + 1.22, 0], undefined, 7),
    ]),
  ])

export const iceCrystal = () =>
  buildProp([
    glow(gem('#3f8fd8', [0.34, 1.15, 0.34], [0, 0.85, 0], [0, 0, 0.1])),
    glow(gem('#6fb8f0', [0.22, 0.75, 0.22], [0.45, 0.5, 0.15], [0, 0, -0.5])),
    glow(gem('#2f6fc8', [0.2, 0.6, 0.2], [-0.4, 0.4, -0.1], [0.3, 0, 0.6])),
    rock('#dceaf8', [0.75, 0.22, 0.75], [0, 0.08, 0]),
  ])

export const snowBoulder = () =>
  buildProp([
    rock('#59647c', [1.15, 0.9, 1.05], [0, 0.6, 0]),
    rock('#e4eefa', [0.85, 0.3, 0.8], [0, 1.35, 0]),
  ])

export const cliffRock = () =>
  buildProp([
    rock('#46526c', [1.2, 1.9, 1.1], [0, 0, 0], [0.2, 0, 0.15]),
    rock('#dceaf8', [0.8, 0.35, 0.75], [0, 1.6, 0]),
  ])

export const standingStone = () =>
  buildProp([
    tube('#5c6884', 0.7, 1.05, 4.6, [0, 2.3, 0], undefined, 5),
    rock('#e4eefa', [0.85, 0.28, 0.85], [0, 4.65, 0]),
    glow(tube('#7fd0ff', 0.93, 0.95, 0.14, [0, 1.5, 0], undefined, 5)),
    glow(tube('#7fd0ff', 0.82, 0.84, 0.14, [0, 2.9, 0], undefined, 5)),
  ])
