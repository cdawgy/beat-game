import { Group } from 'three'
import type { HiddenCell } from '../../world/hiddenCell'
import { sealedMapOf } from '../../world/mapOf'
import { nextRealm } from '../../world/progress'
import type { RealmMap } from '../../world/realmMap'
import type { Frame, SceneLayer } from '../frame'
import { createRealm } from './createRealm'
import { disposeAll } from './disposal'

export const createWorld = (): SceneLayer => {
  const group = new Group()
  let shownMap: RealmMap | undefined
  let shownCell: HiddenCell | undefined
  let realm: ReturnType<typeof createRealm> | undefined

  const showRealm = (map: RealmMap, cell: HiddenCell | undefined, frame: Frame) => {
    if (realm) {
      group.remove(realm.group)
      disposeAll(realm.group)
    }
    shownMap = map
    shownCell = cell
    realm = createRealm(map, nextRealm(frame.battle), frame.battle.quest, cell)
    group.add(realm.group)
  }

  return {
    group,
    update(frame: Frame) {
      const map = sealedMapOf(frame.battle)
      const cell = frame.battle.captive?.cell
      if (map !== shownMap || cell !== shownCell) showRealm(map, cell, frame)
      realm?.update(frame)
    },
  }
}
