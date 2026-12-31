import { IcosahedronGeometry } from 'three'
import { coralCathedral } from '../creatures/models/coralCathedral'
import { createRing, glowsAt, inward, type Dressing } from '../world/arenaDressing'
import { atmosphere } from '../world/atmosphere'
import { scatterProp } from '../world/instances'
import { ball, buildProp, dome, glow, tube } from '../world/parts'
import { boulderStack } from '../world/peaks'
import { brainCoral, coralArch, organPipes, pearlShell, seaFan, stagCoral, stainedSpire } from '../world/props/coralCathedralProps'
import { scatter } from '../world/themes'
import type { Look } from './look'

const choirLoft: Dressing = (map, materials) => {
  const ring = createRing(map)
  const pipes = ring({ reach: 3, count: 14, southSize: 0.35 })
  const spires = ring({ reach: 8, count: 18, from: 0.17, size: 1.3, wobble: 3, facesIn: false })
  return {
    pieces: [
      scatterProp(organPipes(), materials, pipes),
      scatterProp(stainedSpire(), materials, spires),
      scatterProp(pearlShell(), materials, ring({ reach: 0.6, count: 20, from: 0.11, size: 1.2 })),
      scatterProp(coralArch(), materials, ring({ reach: 1.2, count: 5, from: 0.63 })),
    ],
    glows: [...glowsAt(inward(map, pipes.filter((_, index) => index % 2 === 0), 3), 4.5, '#30e0d0'), { x: map.arena.position.x, z: map.arena.position.z, radius: 18, hex: '#c040a0' }],
    windows: [{ x: -13, z: -8 }, { x: 13, z: -8 }, { x: -13, z: 8 }, { x: 13, z: 8 }].map(({ x, z }) => ({ x: map.arena.position.x + x, z: map.arena.position.z + z })),
  }
}

const coralBud = () =>
  buildProp([
    dome('#8a2c78', 0.9, 0.4, [0, 0, 0]),
    tube('#ff70b8', 0.24, 0.34, 0.7, [0, 0.65, 0]),
    ...[0, 1.26, 2.51, 3.77, 5.03].flatMap((angle) => [
      ball('#ff8cc8', [0.34, 0.6, 0.34], [Math.sin(angle) * 0.55, 1.15, Math.cos(angle) * 0.55]),
      glow(ball('#ffe0f0', [0.14, 0.14, 0.14], [Math.sin(angle) * 0.66, 1.75, Math.cos(angle) * 0.66])),
    ]),
    glow(ball('#60fff0', [0.42, 0.5, 0.42], [0, 1.4, 0])),
  ])

export const coralCathedralLook: Look = {
  theme: {
    surface: 'moss',
    tiles: { path: '#153a48', patch: '#1a4c58', accent: '#8a3a70', hill: '#3a6c84', rock: '#2a1644', crest: '#6a5a9a', shore: '#1e6468', bed: '#247a78', arena: '#2e2050', arenaPatch: '#3e2a60' },
    water: { style: 'clear', deep: '#0a1a40', deepGlint: '#ff9ad8', shallow: '#38d8cc', foam: '#ffe4f4', splash: '#b8fff4' },
    large: [coralArch, organPipes, stagCoral],
    small: [brainCoral],
    scenery: [
      scatter(seaFan, 'open', 0.012, [0.7, 1.1]),
      scatter(pearlShell, 'open', 0.004, [0.8, 1.1]),
      scatter(brainCoral, 'shore', 0.05, [0.7, 1.2]),
      scatter(seaFan, 'shore', 0.04, [0.8, 1.3]),
      scatter(stagCoral, 'wall', 0.14, [0.8, 1.2]),
      scatter(stainedSpire, 'crag', 0.07, [0.9, 1.4]),
      scatter(organPipes, 'crag', 0.05, [1, 1.4]),
      scatter(stagCoral, 'crag', 0.1, [1.2, 1.8]),
      scatter(() => boulderStack('#5a3478', '#38204e'), 'crag', 0.14, [0.8, 1.2]),
    ],
    backdrop: { kind: 'earth', level: -3, deep: '#10082a', bright: '#1c4450' },
    motes: { hex: '#ffb0e4', size: 0.34, rise: 0.6, drift: 0.9, ceiling: 9, count: 300 },
    stone: { body: '#6a5a9a', trim: '#ff7ac0' },
  },
  atmosphere: {
    road: atmosphere('#141438', 38, 82, '#a8f0f0', '#4a1a58', 1.5, '#ffb8e0', 1.6),
    arena: atmosphere('#1e1040', 40, 90, '#e8a8ff', '#104850', 1.6, '#ffd0ec', 1.9),
  },
  arena: { dress: choirLoft, groundBeyondEdge: 0.5 },
  creatures: coralCathedral,
  breakable: { model: coralBud, shard: () => new IcosahedronGeometry(0.34).scale(0.7, 1.2, 0.7), shardColours: ['#ff8cc8', '#ff70b8', '#60fff0', '#ffe0f0'], light: '#ff9ad8' },
}
