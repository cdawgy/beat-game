import type { RealmMap } from '../../world/realmMap'
import { useGroundOf } from './ground'
import { bakeTerrain } from './heightTexture'

export const showTerrain = (map: RealmMap) => {
  useGroundOf(map)
  bakeTerrain(map)
}
