import { Group } from 'three'
import { sealedMapOf } from '../../world/mapOf'
import type { Quest } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import type { BattleEvents } from '../../world/state'
import type { Frame, ReactiveLayer } from '../frame'
import { disposeAll } from '../world/disposal'
import { createPropMaterials, type PropMaterials } from '../world/instances'
import { createBeacons } from './beacons'
import { createDrums } from './drums'
import type { QuestPiece } from './questPiece'
import { createWardenMarks } from './wardenMarks'
import { createWisp } from './wisp'

const piecesOf = (map: RealmMap, quest: Quest, materials: PropMaterials) => {
  const pieces: QuestPiece[] = []
  if (quest.beacons.length) pieces.push(createBeacons(map, quest.beacons, materials))
  if (quest.wisp) pieces.push(createWisp(map, quest.wisp, materials))
  if (quest.drums.length) pieces.push(createDrums(map, quest.drums, materials))
  if (quest.kind === 'huntTheWardens') pieces.push(createWardenMarks(map))
  return pieces
}

export const createQuestPieces = (): ReactiveLayer => {
  const group = new Group()
  const materials = createPropMaterials()
  let shownQuest: Quest | undefined
  let shownMap: RealmMap | undefined
  let shownDrums: Quest['drums'] | undefined
  let pieces: QuestPiece[] = []

  const show = (map: RealmMap, quest: Quest) => {
    for (const piece of pieces) {
      group.remove(piece.group)
      disposeAll(piece.group)
    }
    shownMap = map
    shownQuest = quest
    shownDrums = quest.drums
    pieces = piecesOf(map, quest, materials)
    for (const piece of pieces) group.add(piece.group)
  }

  return {
    group,
    react(events: BattleEvents, frame: Frame) {
      for (const piece of pieces) piece.react?.(events, frame)
    },
    update(frame: Frame) {
      const map = sealedMapOf(frame.battle)
      const { quest } = frame.battle
      if (map !== shownMap || quest !== shownQuest || quest.drums !== shownDrums) show(map, quest)
      materials.glow.color.setScalar(0.85 + frame.beatPulse * 0.5)
      for (const piece of pieces) piece.update(frame)
    },
  }
}
