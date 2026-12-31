import { box, buildProp, cone, gem, glow, rock, tube, type Part, type Triple } from '../parts'

const deep = '#252a5a'
const slab = '#363c78'
const ice = '#4c6cae'
const iceLit = '#6c90c4'
const rim = '#8aa8cc'
const mint = '#7affb0'
const violet = '#c08aff'

const shard = (hex: string, width: number, height: number, [x, y, z]: Triple, lean: Triple = [0, 0, 0]): Part => cone(hex, width, height, [x, y + height / 2, z], lean, 4)

export const pressureRidge = () =>
  buildProp([
    rock(deep, [1.6, 0.45, 1.45], [0, 0.2, 0]),
    box(slab, [2, 1.6, 0.45], [-0.35, 0.95, -0.55], [-0.35, 0.3, 0.55]),
    box(ice, [1.8, 1.2, 0.4], [0.55, 0.85, 0.2], [0.3, -0.5, -0.65]),
    box(iceLit, [1.3, 0.9, 0.35], [-0.55, 0.65, 0.65], [0.6, 0.7, 0.35]),
    box(rim, [1.15, 0.12, 0.42], [-0.7, 1.82, -0.6], [-0.35, 0.3, 0.55]),
    box(slab, [0.9, 1.5, 0.35], [0.85, 0.9, -0.7], [0.1, 0.9, -0.3]),
    glow(box(mint, [0.9, 0.06, 0.05], [0.2, 0.55, 0.85], [0.3, -0.5, -0.65])),
  ])

export const frozenWave = () =>
  buildProp([
    rock(deep, [1.55, 0.35, 1.4], [0, 0.18, 0]),
    box(slab, [2.5, 1.5, 1.2], [0, 0.85, -0.5], [-0.2, 0, 0]),
    box(ice, [2.5, 0.9, 1.1], [0, 1.95, -0.35], [0.35, 0, 0]),
    box(iceLit, [2.45, 0.55, 1], [0, 2.4, 0.4], [0.85, 0, 0]),
    box(rim, [2.3, 0.14, 0.3], [0, 2.2, 0.85], [0.85, 0, 0]),
    ...[-0.95, 0.7].map((x, index) => cone(rim, 0.14, 0.4 + index * 0.3, [x, 1.8 - index * 0.15, 0.95], [Math.PI, 0, 0], 4)),
    ...[-0.75, 0.65].map((x) => glow(box(violet, [0.4, 0.07, 0.05], [x, 0.9, 0.2], [-0.2, 0, 0]))),
  ])

export const frostFern = () =>
  buildProp([
    rock(deep, [0.6, 0.14, 0.6], [0, 0.06, 0]),
    ...[-2, -1, 0, 1, 2].flatMap((step) => [
      shard(step % 2 ? ice : iceLit, 0.1, 1.1 - Math.abs(step) * 0.18, [step * 0.16, 0, 0], [0, 0, -step * 0.38]),
      ...(step ? [shard(rim, 0.05, 0.4, [step * 0.38, 0.45, 0.05], [0, 0, -step * 0.9])] : []),
    ]),
    glow(gem(mint, [0.06, 0.09, 0.06], [0, 1.15, 0])),
  ])

export const iceSteps = () =>
  buildProp([
    rock(deep, [0.75, 0.2, 0.75], [0, 0.08, 0]),
    ...[
      [0.55, 0.35, 0.2],
      [0.4, 0.65, 0.58],
      [0.27, 0.95, 1.02],
    ].map(([radius, height, y], index) => tube([slab, ice, iceLit][index], radius, radius * 1.1, height * 0.55, [0, y + 0.08, 0], [0, index * 0.6, 0], 6)),
    shard(rim, 0.12, 0.6, [0, 1.3, 0]),
    glow(gem(violet, [0.09, 0.16, 0.09], [0.3, 0.95, 0.2])),
  ])

export const snowHummock = () =>
  buildProp([
    rock(deep, [1.35, 0.6, 0.85], [0, 0.3, 0]),
    rock(ice, [0.9, 0.45, 0.65], [-0.45, 0.75, 0]),
    rock(slab, [0.75, 0.5, 0.6], [0.6, 0.72, 0.1], [0, 0.7, 0]),
    rock(rim, [0.55, 0.12, 0.45], [-0.45, 1.15, 0]),
    ...[0.1, 0.8].map((x, index) => shard(iceLit, 0.14, 0.7 - index * 0.2, [x, 0.8, -0.15], [0, 0, -x * 0.3])),
  ])

export const iceSpire = () =>
  buildProp([
    rock(deep, [1.5, 0.7, 1.4], [0, 0.35, 0]),
    tube(slab, 0.45, 0.85, 3, [0, 2, 0], [0.04, 0, 0.07], 5),
    cone(iceLit, 0.45, 1.4, [-0.2, 4.15, 0.1], [0.04, 0, 0.07], 5),
    shard(ice, 0.45, 2.4, [0.8, 0.3, 0.3], [0, 0, -0.22]),
    shard(ice, 0.35, 1.8, [-0.85, 0.3, 0.1], [0, 0, 0.26]),
    ...[1.5, 2.5].map((y) => glow(box(mint, [0.08, 0.6, 0.05], [-0.04 * y, y, 0.66 - y * 0.07], [0, 0, 0.07]))),
  ])

export const mirrorPost = () =>
  buildProp([
    rock(deep, [0.55, 0.2, 0.55], [0, 0.1, 0]),
    box(slab, [0.22, 1.3, 0.22], [0, 0.75, 0], [0, 0.5, 0]),
    box(iceLit, [0.7, 0.1, 0.1], [0, 1.45, 0]),
    ...[-0.3, 0.3].map((x) => shard(rim, 0.08, 0.35, [x, 1.5, 0])),
    glow(gem(mint, [0.12, 0.2, 0.12], [0, 1.95, 0])),
    glow(gem(violet, [0.09, 0.12, 0.09], [0, 1.25, 0.16])),
  ])

export const iceRange = () =>
  buildProp([
    box(deep, [10, 0.8, 2.4], [0, 0.4, 0]),
    ...[-4, -2.2, 0, 2, 4.1].flatMap((x, index) => {
      const height = [3.2, 5, 6.8, 4.4, 3.4][index]
      return [cone(index % 2 ? slab : deep, 1.5, height, [x, height / 2 + 0.6, 0], [0, index * 0.7, 0], 5), cone(iceLit, 0.5, height * 0.34, [x, height * 0.85 + 0.6, 0], [0, index * 0.7, 0], 5)]
    }),
    ...[-3, -0.9, 1.1, 3].map((x, index) => glow(box(index % 2 ? violet : mint, [0.14, 1.1, 0.1], [x, 1.5 + (index % 2) * 0.6, 1.35]))),
  ])

export const frostBloom = () =>
  buildProp([
    tube('#2c8c80', 0.13, 0.22, 1.1, [0, 0.55, 0], undefined, 6),
    ...[0.6, 2.7, 4.8].map((angle) => box('#2c8c80', [0.62, 0.08, 0.28], [Math.sin(angle) * 0.4, 0.14, Math.cos(angle) * 0.4], [0, angle - Math.PI / 2, 0])),
    cone('#8ca8d0', 0.55, 0.5, [0, 1.3, 0], [Math.PI, 0, 0], 8),
    ...Array.from({ length: 8 }, (_, index) => {
      const angle = (index / 8) * Math.PI * 2
      return gem(index % 2 ? '#a8c4e4' : '#c0d4f0', [0.27, 0.72, 0.1], [Math.sin(angle) * 0.6, 1.95 + (index % 2) * 0.1, Math.cos(angle) * 0.6], [0.28, angle, 0])
    }),
    glow(gem('#ffb040', [0.28, 0.42, 0.28], [0, 1.95, 0])),
    ...[1, 3.1, 5.2].map((angle) => glow(gem('#ffe0a0', [0.07, 0.12, 0.07], [Math.sin(angle) * 0.22, 2.45, Math.cos(angle) * 0.22]))),
  ])
