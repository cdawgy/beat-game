import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { box, buildProp, cone, gem, glow, tube, type Part, type Triple } from '../parts'

const stand = '#4a5484'
const standDark = '#1c2448'
const plank = '#7a5c60'
const iron = '#161c38'
const mint = '#3cc8a0'
const gold = '#d8b848'
const pink = '#c060a8'
const violet = '#7450a8'
const lamp = '#ffd84a'
const glowMint = '#4affc4'

const frond = ([x, y, z]: Triple, turn: number, lean: number, length: number, hex: string): Part[] => {
  const out = Math.sin(lean)
  const up = Math.cos(lean)
  const along = (distance: number): Triple => [x + Math.sin(turn) * out * distance, y + up * distance, z + Math.cos(turn) * out * distance]
  return [
    cone(hex, length * 0.16, length, along(length / 2), [lean, turn, 0], 4),
    glow(gem(glowMint, [0.07, 0.1, 0.07], along(length + 0.08))),
  ]
}

export const plumeTree = () =>
  buildProp([
    tube(standDark, 1.35, 1.6, 0.6, [0, 0.3, 0], undefined, 8),
    tube(violet, 1.4, 1.4, 0.12, [0, 0.64, 0], undefined, 8),
    ...[0, 1, 2, 3].map((index) => glow(box(lamp, [0.3, 0.16, 0.06], [Math.sin(index * 1.571) * 1.45, 0.32, Math.cos(index * 1.571) * 1.45], [0, index * 1.571, 0]))),
    tube(plank, 0.16, 0.28, 2.1, [0, 1.6, 0], undefined, 6),
    ...[0, 1, 2, 3, 4, 5].flatMap((index) => frond([0, 2.5, 0], (index / 6) * Math.PI * 2, 0.85, 1.75, index % 2 ? violet : mint)),
    ...[0, 1, 2].flatMap((index) => frond([0, 2.7, 0], (index / 3) * Math.PI * 2 + 0.5, 0.35, 1.7, pink)),
  ])

export const floatWreck = () =>
  buildProp([
    box(violet, [2.6, 0.6, 2], [0, 0.55, 0], [0, 0, 0.09]),
    box(stand, [2.6, 0.14, 2], [0, 0.9, 0], [0, 0, 0.09]),
    ...[-1.04, 1.04].map((z) => box(gold, [2.7, 0.14, 0.1], [0, 0.95, z], [0, 0, 0.09])),
    box(standDark, [2.2, 0.35, 1.6], [0, 0.18, 0]),
    ...[-0.8, 0, 0.8].map((x, index) => cone(index % 2 ? mint : pink, 0.42, 0.55, [x, 0.55 - index * 0.04, 1.06], [Math.PI, 0, 0], 3)),
    box(plank, [0.9, 1.3, 0.9], [-0.6, 1.5, -0.3], [0, 0.4, 0.09]),
    cone(gold, 0.72, 0.7, [-0.66, 2.45, -0.3], [0, 0.4, 0.09], 4),
    box(plank, [0.14, 1.9, 0.14], [0.85, 1.6, 0.2], [0, 0, -0.55]),
    box(pink, [0.9, 0.6, 0.06], [1.15, 1.9, 0.2], [0, 0, -0.55]),
    ...[0, 1, 2].flatMap((index) => frond([0.3, 0.9, -0.6], index * 0.9 + 1.6, 0.6, 1.2, index % 2 ? mint : violet)),
    ...[-1.1, -0.2, 0.7].map((x) => glow(box(lamp, [0.22, 0.14, 0.05], [x, 0.62 + x * 0.09, 1.02]))),
  ])

export const ribbonLamp = () =>
  buildProp([
    tube(standDark, 0.45, 0.6, 0.25, [0, 0.12, 0], undefined, 7),
    tube(iron, 0.07, 0.09, 1.9, [0, 1.15, 0], undefined, 5),
    glow(gem(lamp, [0.22, 0.3, 0.22], [0, 2.4, 0])),
    cone(violet, 0.36, 0.25, [0, 2.75, 0], undefined, 6),
    ...[[-0.3, mint, 0.3], [0.3, pink, -0.3], [0.05, gold, 0.12]].map(([x, hex, lean]) => box(hex as string, [0.12, 0.9, 0.04], [x as number, 1.65, 0.1], [0, 0, lean as number])),
  ])

export const trumpetRest = () =>
  buildProp([
    box(standDark, [1.2, 0.45, 0.8], [0, 0.22, 0]),
    box(plank, [1.3, 0.1, 0.9], [0, 0.5, 0]),
    tube(gold, 0.09, 0.09, 1, [-0.1, 0.66, 0.1], [0, 0.25, Math.PI / 2], 6),
    cone(gold, 0.26, 0.4, [0.46, 0.7, -0.05], [0, 0.25, Math.PI / 2], 8),
    box(mint, [0.3, 0.5, 0.05], [-0.4, 0.35, 0.44]),
    glow(gem(glowMint, [0.08, 0.1, 0.08], [0.35, 0.3, 0.45])),
  ])

export const confetti = () =>
  buildProp([
    ...[[0, 0], [0.35, 0.2], [-0.3, 0.3], [0.2, -0.35], [-0.35, -0.2], [0.45, -0.1], [-0.05, 0.42]].map(([x, z], index) => box([mint, pink, gold, violet][index % 4], [0.14, 0.02, 0.09], [x, 0.02, z], [0, index * 1.3, 0])),
    box(pink, [0.6, 0.02, 0.1], [0, 0.04, 0.05], [0, 0.7, 0]),
  ])

export const bleachers = () =>
  buildProp([
    ...[0, 1, 2].flatMap((step) => [
      box(step % 2 ? stand : standDark, [2.4, 0.45 * (step + 1), 0.45], [0, 0.225 * (step + 1), 0.45 - step * 0.45]),
      box(plank, [2.45, 0.1, 0.5], [0, 0.45 * (step + 1) + 0.05, 0.45 - step * 0.45]),
    ]),
    ...[-1.1, 1.1].map((x) => box(iron, [0.1, 2.3, 0.1], [x, 1.15, -0.65])),
    box(iron, [2.3, 0.07, 0.07], [0, 2.2, -0.65]),
    ...[-0.75, -0.25, 0.25, 0.75].map((x, index) => cone([mint, pink, gold, violet][index], 0.2, 0.42, [x, 1.95, -0.62], [Math.PI, 0, 0], 3)),
    ...[-0.7, 0.7].map((x) => glow(box(lamp, [0.28, 0.12, 0.04], [x, 0.22, 0.7]))),
  ])

export const lightTower = () =>
  buildProp([
    ...[-0.55, 0.55].flatMap((x) => [-0.4, 0.4].map((z) => box(iron, [0.14, 3.4, 0.14], [x * 0.85, 1.7, z]))),
    ...[0.8, 1.9, 3].map((y) => box(stand, [1.15, 0.1, 0.95], [0, y, 0])),
    box(standDark, [1.9, 0.7, 0.5], [0, 3.75, 0]),
    ...[-0.6, 0, 0.6].map((x, index) => glow(box(index === 1 ? glowMint : lamp, [0.4, 0.42, 0.08], [x, 3.75, 0.28]))),
  ])

export const sideFloat = () =>
  buildProp([
    box(standDark, [2.2, 0.7, 1.6], [0, 0.35, 0]),
    box(pink, [2.3, 0.2, 1.7], [0, 0.78, 0]),
    ...[-2, -1, 0, 1, 2].flatMap((step) => frond([step * 0.3, 0.85, -0.45], Math.PI / 2 * Math.sign(step), Math.abs(step) * 0.28, 2 - Math.abs(step) * 0.25, step % 2 ? mint : violet)),
    ...[-0.7, 0, 0.7].map((x) => glow(gem(lamp, [0.12, 0.16, 0.08], [x, 0.42, 0.84]))),
  ])

export const featherDrum = () => {
  const drum = buildProp([
    tube('#e07038', 0.9, 0.72, 1.15, [0, 0, 0], undefined, 10),
    ...[-0.55, 0.55].map((y) => tube('#f0e8d8', 0.97 + y * 0.08, 0.97 + y * 0.08, 0.14, [0, y, 0], undefined, 10)),
    ...[0, 1, 2, 3, 4, 5, 6].map((index) => box('#f0e8d8', [0.08, 1.15, 0.06], [Math.sin(index * 0.898) * 0.84, 0, Math.cos(index * 0.898) * 0.84], [0, index * 0.898, 0.42])),
    tube('#c8862c', 0.76, 0.76, 0.06, [0, 0.64, 0], undefined, 10),
    ...[0, 1, 2, 3, 4].map((index) => glow(gem('#ffb040', [0.09, 0.07, 0.09], [Math.sin(index * 1.256) * 0.52, 0.7, Math.cos(index * 1.256) * 0.52]))),
    glow(gem('#ffd060', [0.18, 0.14, 0.18], [0, 0.72, 0])),
  ])
  for (const geometry of [drum.solid, drum.glow]) geometry?.rotateX(0.55).translate(0, 0.9, 0)
  const rest = buildProp([
    box(standDark, [1.5, 0.3, 0.9], [0, 0.15, -0.1]),
    ...[-0.75, -0.3, 0.3, 0.75].map((x, index) => cone(index % 2 ? '#f0e8d8' : '#ffd84a', 0.2, 1.3, [x * 1.15, 1.8 - Math.abs(x) * 0.4, -0.75], [-0.25, 0, -x * 0.9], 4)),
  ])
  return { solid: mergeGeometries([drum.solid!, rest.solid!]), glow: drum.glow }
}
