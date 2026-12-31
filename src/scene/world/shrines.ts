import { Group } from 'three'
import { heightAt } from '../../world/mapOf'
import type { RealmMap } from '../../world/realmMap'
import { createGroundGlows } from './groundGlows'
import { scatterProp, type PropMaterials } from './instances'
import { box, buildProp, gem, glow, tube } from './parts'
import type { Theme } from './themes'

const altarBehind = 1.6

const createShrine = ({ stone }: Theme) =>
  buildProp([
    tube(stone.trim, 1.9, 2.1, 0.2, [0, 0.1, 0], undefined, 8),
    box(stone.body, [1.4, 0.8, 0.9], [0, 0.6, 0]),
    box(stone.trim, [1.8, 0.22, 1.2], [0, 1.1, 0]),
    glow(gem('#ffdc80', [0.28, 0.55, 0.28], [0, 2, 0])),
    ...[-1, 1].flatMap((side) => [tube(stone.body, 0.16, 0.24, 1.9, [side * 1.6, 0.95, -0.4]), glow(gem('#ffb850', [0.17, 0.3, 0.17], [side * 1.6, 2.15, -0.4]))]),
  ])

export const createShrines = (map: RealmMap, theme: Theme, materials: PropMaterials) => {
  const altars = scatterProp(createShrine(theme), materials, map.shrines.map(({ x, z }) => ({ x, y: heightAt(map, { x, z: z - altarBehind }), z: z - altarBehind })))
  const pools = createGroundGlows(map.shrines.map(({ x, z }) => ({ x, z, radius: 6.5, hex: '#ffc860' })))
  return {
    group: new Group().add(altars, pools.mesh),
    update(beatPulse: number) {
      pools.uniforms.brightness.value = 0.22 + beatPulse * 0.14
    },
  }
}
