import { Group } from 'three'
import { heightAt } from '../../world/mapOf'
import type { RealmMap } from '../../world/realmMap'
import { looks } from '../looks'
import type { PropMaterials } from './instances'
import { createGroundGlows } from './groundGlows'
import { createStainedLight } from './stainedLight'

export const createArena = (map: RealmMap, materials: PropMaterials) => {
  const { pieces, glows, windows = [] } = looks[map.realm.id].arena.dress(map, materials)
  const pools = createGroundGlows(glows)
  const stainedLight = createStainedLight(windows)
  const raised = new Group().add(...pieces, stainedLight.mesh)
  raised.position.y = heightAt(map, map.arena.position)
  return {
    group: new Group().add(raised, pools.mesh),
    update(beatPulse: number) {
      stainedLight.update(beatPulse)
      pools.uniforms.brightness.value = 0.2 + beatPulse * 0.14
    },
  }
}
