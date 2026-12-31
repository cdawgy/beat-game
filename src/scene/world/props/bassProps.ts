import { buildProp, cone, gem, glow, hoop, rock, tube, type Part, type Triple } from '../parts'

const stone = '#6478bc'
const stoneShade = '#3e4e90'
const stoneLight = '#8ea0d8'
const cyan = '#4ad8ff'
const violet = '#8a6bff'
const violetDeep = '#5a40b0'
const violetDull = '#48368a'

const shard = (hex: string, radius: number, height: number, [x, y, z]: Triple, lean: Triple): Part[] => {
  const column = tube(hex, radius * 0.75, radius, height, [0, height / 2, 0], undefined, 5)
  const point = cone(hex, radius * 0.75, radius * 1.8, [0, height + radius * 0.9, 0], undefined, 5)
  for (const { geometry } of [column, point]) geometry.rotateX(lean[0]).rotateZ(lean[2]).rotateY(lean[1]).translate(x, y, z)
  return [column, point]
}

export const bassCrystals = () =>
  buildProp([
    rock(stoneShade, [0.8, 0.3, 0.75], [0, 0.15, 0]),
    ...shard(violetDeep, 0.3, 1.1, [0, 0.1, 0], [0, 0, 0.12]),
    ...shard(violetDull, 0.22, 0.75, [0.4, 0.1, 0.15], [0.1, 0, -0.5]),
    ...shard(violetDull, 0.2, 0.65, [-0.42, 0.1, 0.05], [0.15, 0, 0.55]),
    ...shard(violetDeep, 0.12, 0.55, [0.05, 0.1, 0.45], [0.6, 0, 0]),
    ...shard(violet, 0.1, 0.45, [-0.15, 0.1, -0.45], [-0.6, 0, 0.1]).map(glow),
  ])

export const brokenColumn = () =>
  buildProp([
    tube(stoneShade, 0.78, 0.82, 0.3, [0, 0.15, 0], undefined, 7),
    tube(stone, 0.55, 0.65, 0.9, [0, 0.75, 0], undefined, 7),
    tube(stoneLight, 0.62, 0.62, 0.16, [0, 1.15, 0], undefined, 7),
    rock(stone, [0.35, 0.3, 0.32], [-0.12, 1.38, 0.05]),
    rock(stoneLight, [0.3, 0.24, 0.28], [0.52, 0.4, 0.45]),
  ])

export const hallColumn = () =>
  buildProp([
    tube(stoneShade, 1.1, 1.5, 0.6, [0, 0.3, 0], undefined, 7),
    tube(stone, 0.7, 1, 1.4, [0, 1.3, 0], undefined, 7),
    tube(stoneLight, 0.8, 0.8, 0.22, [0, 2.1, 0], undefined, 7),
    tube(stone, 0.95, 0.65, 1.3, [0, 2.85, 0], undefined, 7),
    tube(stoneShade, 1.35, 0.95, 0.5, [0, 3.75, 0], undefined, 7),
    ...[0, 1, 2, 3, 4].map((index) => cone(stoneLight, 0.18, 0.7, [Math.sin(index * 1.26) * 1.05, 3.25, Math.cos(index * 1.26) * 1.05], [Math.PI, 0, 0], 5)),
    glow(gem(violet, [0.4, 0.55, 0.4], [0, 4.3, 0])),
    glow(hoop(violet, 0.82, 0.05, Math.PI * 2, [0, 2.1, 0], [Math.PI / 2, 0, 0])),
    glow(gem(cyan, [0.16, 0.34, 0.16], [0, 1.2, 0.95])),
  ])

export const stalagmites = () =>
  buildProp([
    cone(stone, 0.55, 2.3, [0, 1.15, 0], undefined, 6),
    cone(stoneShade, 0.4, 1.5, [0.55, 0.75, 0.2], [0, 0, -0.15], 5),
    cone(stoneShade, 0.35, 1.15, [-0.5, 0.57, 0.3], [0.1, 0, 0.18], 5),
    cone(stoneLight, 0.25, 0.8, [0.05, 0.4, -0.55], undefined, 5),
    rock(stoneShade, [1.6, 0.4, 1.55], [0, 0.15, 0]),
    cone(stone, 0.45, 1.3, [-1.05, 0.65, -0.55], [-0.1, 0, 0.2], 5),
    cone(stone, 0.42, 1, [1.05, 0.5, -0.65], [-0.15, 0, -0.2], 5),
    cone(stoneLight, 0.4, 0.9, [0.6, 0.45, 1], [0.2, 0, -0.1], 5),
    rock(stone, [0.6, 0.5, 0.55], [-0.75, 0.4, 0.85]),
    glow(gem(cyan, [0.08, 0.16, 0.08], [0, 2.35, 0])),
  ])

export const dripStone = () =>
  buildProp([
    rock(stone, [0.7, 0.55, 0.65], [0, 0.4, 0]),
    rock(stoneLight, [0.35, 0.3, 0.35], [-0.2, 0.95, -0.05]),
    cone(stoneShade, 0.2, 0.7, [0.45, 0.8, 0.1], [0, 0, -0.3], 5),
    glow(gem(violet, [0.11, 0.24, 0.11], [0.15, 1, 0.3], [0.4, 0, -0.2])),
  ])

export const glowCaps = () =>
  buildProp(
    [[0, 0, 0.55], [0.35, 0.2, 0.35], [-0.3, 0.25, 0.4], [0.1, -0.35, 0.3]].flatMap(([x, z, height], index) => [
      tube(stoneLight, 0.04, 0.06, height, [x, height / 2, z], undefined, 5),
      glow(cone(index % 2 ? violet : cyan, 0.17, 0.15, [x, height + 0.05, z], undefined, 6)),
    ]),
  )

export const blueCrystalBreakable = () =>
  buildProp([
    rock(stoneShade, [0.95, 0.35, 0.9], [0, 0.15, 0]),
    ...shard('#3ab0e0', 0.45, 1.35, [0, 0.1, 0], [0, 0.3, 0.05]),
    ...shard('#2c80c8', 0.3, 0.9, [0.5, 0.1, 0.2], [0.15, 0, -0.55]),
    ...shard('#4ac8f0', 0.3, 0.8, [-0.5, 0.1, 0.1], [0.2, 0, 0.6]),
    ...shard('#d8f8ff', 0.16, 0.6, [0.05, 0.1, 0.55], [0.75, 0, 0]).map(glow),
    glow(gem('#d8f8ff', [0.14, 0.14, 0.14], [0, 2.35, 0])),
  ])
