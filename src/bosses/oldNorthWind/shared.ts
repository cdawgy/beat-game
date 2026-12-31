import { arc, bothSides, part } from '../../scene/creatures/parts'
import { block, limb, mirror, orb, ringOf, rock, spike } from '../../scene/creatures/shapes'

export const cloud = '#8890b0'
export const cloudDark = '#565e88'
export const cloudDeep = '#343a64'
export const cloudLit = '#a4acc8'
export const icicle = '#8cc4e8'
export const icicleLit = '#c8dcf4'
export const skin = '#9ca4c4'
export const dark = '#20244c'
export const pale = '#e8f4ff'
export const blue = '#6ab8ff'
export const size = 0.98

export const storm = () => [
  spike([0, 2.1, 0], [0, 0, 0], 1.2, cloudDeep, 1, 7),
  ...[
    [0.9, 0.9, 0.55],
    [1.6, 1.9, 0.7],
    [2.3, 2.9, 0.85],
  ].flatMap(([radius, y, puff], row) => ringOf(5 + row, (angle, index) => rock(puff, (index + row) % 2 ? cloudDeep : cloudDark, [Math.sin(angle + row) * radius, y + (index % 2) * 0.25, Math.cos(angle + row) * radius], [1.25, 0.65, 1.25]))),
  ...[
    [1.5, 1.1],
    [2.5, 2.1],
  ].map(([radius, y]) => part(arc(radius, 0.08, Math.PI * 1.4, 12), blue, { at: [0, y, 0], turn: [Math.PI / 2, y, 0], glow: 1.5 })),
]

export const headParts = (y: number, z: number, eyeGlow: number) => [
  rock(1.1, skin, [0, y, z], [1, 1.05, 0.95]),
  block([1.75, 0.34, 0.6], cloudLit, [0, y + 0.42, z + 0.75], [0.1, 0, 0]),
  spike([0, y + 0.3, z + 0.9], [0, y - 0.55, z + 1.6], 0.28, skin),
  block([0.65, 0.2, 0.2], dark, [0, y - 0.65, z + 0.98]),
  ...bothSides((side) => [
    block([0.36, 0.18, 0.14], pale, mirror(side, [0.46, y + 0.12, z + 0.98]), [0, side * 0.2, side * -0.2], eyeGlow),
    spike(mirror(side, [0.15, y - 0.45, z + 1]), mirror(side, [1.55, y - 1.45, z + 0.7]), 0.3, cloudLit),
    spike(mirror(side, [0.9, y + 0.55, z]), mirror(side, [2.05, y + 0.9, z - 0.55]), 0.4, cloud),
    spike(mirror(side, [0.8, y, z - 0.2]), mirror(side, [1.8, y - 0.6, z - 0.9]), 0.42, cloudLit),
  ]),
  ...[-0.6, -0.2, 0.2, 0.6].map((x) => spike([x, y + 0.9, z - 0.1], [x * 1.7, y + 1.95 - Math.abs(x) * 0.6, z - 0.6], 0.22, icicle, 1.2)),
  orb(0.2, blue, [0, y + 0.72, z + 0.95], [1, 1.4, 0.6], 2.2),
]

export const beard = (top: number, from: number, to: number) => {
  const strands = [
    [-0.75, 0.75, 0.3],
    [0, 1, 0],
    [0.75, 0.75, 0.3],
  ]
  return strands.flatMap(([x, share, back], index) => {
    const middle: [number, number, number] = [x * 1.25, top * 0.55, (from + to) / 2 - back]
    return [
      limb([x * 0.6, top, from - back], middle, 0.55, 0.42, index === 1 ? icicleLit : cloudLit, 1, 5),
      spike(middle, [x * 1.5, top * (1 - share) * 0.9 + 0.05, to - back], 0.46, index === 1 ? icicle : icicleLit),
      spike([x * 0.9, top * 0.72, from + 0.1 - back], [x * 1.9, top * 0.25, from + 0.5 - back], 0.2, icicle, 1.2),
    ]
  })
}
