import { Group, Mesh, PointLight } from 'three'
import { sculpt, type Creature } from '../scene/creatures/creature'
import { goblinBody } from '../scene/creatures/models/goblinBody'
import { cone, part, tube } from '../scene/creatures/parts'
import { block, orb, rock } from '../scene/creatures/shapes'
import { createSkins } from '../scene/creatures/skins'
import { box, buildProp, cone as spire, gem, glow, hoop, tube as post, type Part } from '../scene/world/parts'
import { standProp } from './meshes'

const trader: Creature = {
  gait: { style: 'hop', height: 0 },
  build: () => [
    ...goblinBody('#7a2e5a'),
    part(tube(0.5, 0.82, 0.1, 9), '#c8822e', { at: [0, 1.68, 0.05], turn: [-0.1, 0, 0.08] }),
    part(cone(0.42, 0.62, 7), '#8a3a62', { at: [0, 2.02, 0], turn: [-0.15, 0, 0.12] }),
    orb(0.09, '#ffd96b', [0.05, 2.36, -0.05], [1, 1, 1], 2.6),
    rock(0.5, '#a8763a', [-0.5, 1.05, -0.4]),
    block([0.16, 0.16, 0.1], '#ffd96b', [0, 0.78, 0.45], [0, 0, 0.7], 1.8),
  ],
}

const wheel = (x: number, z: number): Part[] => [
  hoop('#c08a48', 0.55, 0.1, Math.PI * 2, [x, 0.55, z]),
  box('#8a5c32', [0.95, 0.09, 0.09], [x, 0.55, z]),
  box('#8a5c32', [0.09, 0.95, 0.09], [x, 0.55, z]),
]

const awning = (): Part[] =>
  [-3, -2, -1, 0, 1, 2, 3].map((strip) => box(strip % 2 ? '#e8c890' : '#b03a5a', [0.4, 0.09, 1.7], [strip * 0.4, 2.85 - Math.abs(strip) * 0.02, 0.05], [0.24, 0, 0]))

const goods = (): Part[] => [
  ...['#ff5a6a', '#5ad8ff', '#8aff8a'].map((hex, index) => glow(gem(hex, [0.13, 0.2, 0.13], [-0.9 + index * 0.4, 1.5, 0.55]))),
  post('#d0a050', 0.22, 0.28, 0.32, [0.5, 1.45, 0.4], undefined, 8),
  glow(gem('#ffd050', [0.1, 0.1, 0.1], [0.5, 1.68, 0.4])),
  box('#7a5030', [0.55, 0.4, 0.5], [0.95, 1.45, 0.15], [0, 0.4, 0]),
]

const cart = () =>
  buildProp([
    box('#8a5630', [2.8, 0.75, 1.3], [0, 0.9, 0]),
    box('#a86c3a', [3, 0.12, 1.5], [0, 1.3, 0]),
    ...wheel(-1, 0.76),
    ...wheel(1, 0.76),
    ...[-1.3, 1.3].map((x) => post('#6a4424', 0.07, 0.07, 1.6, [x, 2.05, -0.3])),
    ...awning(),
    ...goods(),
    spire('#6a4424', 0.1, 1.4, [-1.9, 0.75, 0], [0, 0, 1.2], 4),
    post('#4a3020', 0.05, 0.05, 0.3, [1.5, 2.55, 0.7]),
    glow(gem('#ffb850', [0.2, 0.3, 0.2], [1.5, 2.2, 0.7])),
    hoop('#4a3020', 0.22, 0.04, Math.PI, [1.5, 2.34, 0.7]),
  ])

export const createMerchant = () => {
  const group = new Group()
  const skins = createSkins()
  const goblin = new Mesh(sculpt(trader), skins.solid)
  goblin.position.set(-2.1, 0, 0.5)
  goblin.rotation.y = 0.45
  const lantern = new PointLight('#ffa850', 9, 8, 1.6)
  lantern.position.set(1.3, 2.2, 1.4)
  group.add(standProp(cart(), 1.9), goblin, lantern)

  return {
    group,
    update(barPosition: number, beat: number) {
      goblin.position.y = Math.abs(Math.sin(barPosition * Math.PI * 2)) * 0.07
      skins.uniforms.shine.value = 0.1 + beat * 0.3
      lantern.intensity = 8 + beat * 4
    },
  }
}
