import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube } from '../parts'

const moonWhite = '#e4e0f4'
const moonGrey = '#a29cc4'
const moonShade = '#6c6494'
const violet = '#a878ff'
const teal = '#7fe0d0'

const around = <Made>(count: number, create: (angle: number, index: number) => Made) =>
  Array.from({ length: count }, (_, index) => create((index / count) * Math.PI * 2, index))

export const moonShard = () =>
  buildProp([
    rock(moonShade, [1.4, 0.45, 1.3], [0, 0.2, 0]),
    gem(moonWhite, [0.8, 2.3, 0.65], [-0.1, 2, 0], [0, 0.4, 0.2]),
    gem(moonGrey, [0.55, 1.4, 0.45], [0.85, 1.1, 0.3], [0, 1.1, -0.45]),
    gem('#c4bee0', [0.4, 0.95, 0.35], [-0.95, 0.75, -0.2], [0.2, 0, 0.6]),
    glow(gem(violet, [0.14, 0.7, 0.1], [-0.12, 2, 0.56], [0, 0.4, 0.2])),
  ])

export const gardenTree = (bloom: string) =>
  buildProp([
    rock(moonGrey, [1.3, 0.35, 1.2], [0, 0.18, 0]),
    tube('#d4cce8', 0.2, 0.34, 2.2, [0, 1.3, 0], [0, 0, 0.12]),
    tube('#d4cce8', 0.1, 0.18, 1.4, [0.5, 2.4, 0.1], [0.2, 0, -0.9]),
    tube('#d4cce8', 0.1, 0.18, 1.2, [-0.6, 1.9, -0.1], [-0.2, 0, 1]),
    glow(ball(bloom, [0.75, 0.62, 0.75], [-0.25, 2.9, 0])),
    glow(ball(bloom, [0.5, 0.42, 0.5], [1.05, 2.9, 0.2])),
    glow(ball(bloom, [0.42, 0.36, 0.42], [-1.15, 2.3, -0.2])),
    ...around(5, (angle) => cone(moonWhite, 0.16, 0.8, [Math.cos(angle) * 0.95, 0.55, Math.sin(angle) * 0.95], [Math.sin(angle) * 0.5, 0, -Math.cos(angle) * 0.5], 4)),
  ])

export const craterRock = () =>
  buildProp([
    rock(moonGrey, [1.5, 1, 1.4], [0, 0.55, 0]),
    hoop(moonWhite, 0.72, 0.26, Math.PI * 2, [0.1, 1.5, 0.15], [Math.PI / 2 + 0.3, 0, 0]),
    tube(moonShade, 0.55, 0.55, 0.14, [0.1, 1.42, 0.15], [0.3, 0, 0]),
    rock(moonShade, [0.55, 0.45, 0.55], [-1.2, 0.3, 0.5]),
    glow(gem(teal, [0.14, 0.5, 0.14], [1.15, 1.1, 0.4], [0, 0, -0.4])),
  ])

export const moonStone = () =>
  buildProp([
    rock(moonGrey, [0.85, 0.65, 0.8], [0, 0.4, 0]),
    rock(moonWhite, [0.45, 0.35, 0.45], [0.15, 1, -0.05], [0.3, 0.5, 0]),
    rock(moonShade, [0.32, 0.26, 0.32], [-0.7, 0.2, 0.4]),
    glow(gem(violet, [0.11, 0.36, 0.11], [0.6, 0.7, 0.3], [0, 0, -0.5])),
  ])

export const moonBlooms = (bloom: string) =>
  buildProp(
    [[0, 0, 0.3], [0.36, 0.2, 0.2], [-0.22, 0.3, 0.16]].flatMap(([x, z, height]) => [
      tube('#9a90c0', 0.025, 0.04, height, [x, height / 2, z], undefined, 4),
      glow(gem(bloom, [0.13, 0.09, 0.13], [x, height + 0.05, z])),
    ]),
  )

export const dustCrater = () => buildProp([hoop('#c8c2e4', 0.55, 0.1, Math.PI * 2, [0, -0.01, 0], [Math.PI / 2, 0, 0]), tube('#565080', 0.46, 0.46, 0.04, [0, 0.01, 0], undefined, 9)])

export const shardSkirt = () =>
  buildProp([
    cone(moonShade, 1.25, 3.4, [0, -2.9, 0], [Math.PI, 0, 0], 4),
    gem(moonGrey, [0.6, 1.4, 0.5], [1.4, -1.6, 0.5], [0, 0.4, -0.35]),
    gem(moonWhite, [0.4, 1, 0.35], [-1.3, -1.2, -0.7], [0.3, 0, 0.4]),
    glow(gem(violet, [0.2, 0.6, 0.2], [-0.8, -2.2, 1.2], [0, 0, 0.3])),
    rock(moonGrey, [0.35, 0.3, 0.35], [2.1, -3, -0.8]),
  ])

export const deepStars = () =>
  buildProp(
    around(5, (angle, index) => glow(gem(index % 2 ? '#f0ecff' : '#b89cff', [0.09, 0.14, 0.09], [Math.cos(angle) * (2 + index * 0.6), -4 - index * 1.3, Math.sin(angle) * (2 + index * 0.6)]))),
  )

export const driftingShard = () =>
  buildProp([
    rock(moonGrey, [2, 0.75, 1.6], [0, 0, 0], [0.2, 0.4, 0.15]),
    rock(moonWhite, [1.3, 0.3, 1.1], [0, 0.65, 0], [0.2, 0.4, 0.15]),
    cone(moonShade, 0.9, 2.2, [0.1, -1.4, 0], [Math.PI, 0, 0.2], 4),
    glow(gem(violet, [0.22, 0.8, 0.22], [0.8, 1.1, 0.3], [0, 0, -0.3])),
    glow(gem(teal, [0.14, 0.45, 0.14], [-0.7, 0.9, -0.2], [0, 0, 0.4])),
  ])

export const crescentStone = () =>
  buildProp([
    rock(moonShade, [1.6, 0.6, 1.4], [0, 0.3, 0]),
    hoop(moonWhite, 2.2, 0.42, Math.PI * 1.25, [0, 2.7, 0], [0, 0, Math.PI * 0.68]),
    glow(gem(violet, [0.4, 0.75, 0.4], [0, 2.7, 0])),
  ])

export const crystalBud = () =>
  buildProp([
    rock('#4a4478', [0.95, 0.24, 0.95], [0, 0.1, 0]),
    glow(gem('#b87cff', [0.62, 1.05, 0.62], [0, 1.2, 0])),
    glow(gem('#f4e8ff', [0.26, 0.55, 0.26], [0, 1.95, 0])),
    ...around(5, (angle) => {
      const petal = cone('#4fc8c0', 0.42, 1.5, [0, 0, 0], undefined, 4)
      petal.geometry.scale(1, 1, 0.35).rotateX(0.38).translate(0, 0.85, 0.62).rotateY(angle)
      return petal
    }),
    box('#38306a', [0.9, 0.16, 0.9], [0, 0.26, 0]),
    dome('#38306a', 0.5, 0.6, [0, 0.3, 0]),
  ])
