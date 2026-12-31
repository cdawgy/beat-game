import { Group } from 'three'
import { sealedMapOf } from '../../world/mapOf'
import { currentRealm } from '../../world/progress'
import type { RealmMap } from '../../world/realmMap'
import type { Battle, BattleEvents } from '../../world/state'
import type { TwistId } from '../../world/twists/twistList'
import type { Frame, ReactiveLayer } from '../frame'
import { disposeAll } from '../world/disposal'
import { twistScenes } from './twistScenes'

const creatorOf = (twist: TwistId | undefined): (() => ReactiveLayer) | null => (twist ? twistScenes[twist] : null)

export const createTwistLayer = (): ReactiveLayer => {
  const group = new Group()
  let layer: ReactiveLayer | null = null
  let shownBattle: Battle | undefined
  let shownMap: RealmMap | undefined

  const follow = (battle: Battle) => {
    const map = sealedMapOf(battle)
    if (battle === shownBattle && map === shownMap) return
    shownBattle = battle
    shownMap = map
    if (layer) {
      group.remove(layer.group)
      disposeAll(layer.group)
    }
    layer = creatorOf(currentRealm(battle).twist)?.() ?? null
    if (layer) group.add(layer.group)
  }

  return {
    group,
    react(events: BattleEvents, frame: Frame) {
      follow(frame.battle)
      layer?.react(events, frame)
    },
    update(frame: Frame) {
      follow(frame.battle)
      layer?.update(frame)
    },
  }
}
