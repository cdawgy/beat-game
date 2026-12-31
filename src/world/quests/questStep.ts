import { dropStepGold } from '../gold'
import type { Point } from '../maths'
import { drawInTreasure } from '../pickups'
import type { RealmMap } from '../realmMap'
import type { Battle, BattleEvents } from '../state'
import type { TwistMoment } from '../twists/twist'

export type QuestMoment = { battle: Battle; map: RealmMap; player: Point; from: number; to: number; seconds: number; events: BattleEvents }

export const finishStep = ({ battle, map, player, events }: QuestMoment | TwistMoment, landmark: number | null) => {
  const { quest } = battle
  if (landmark !== null) quest.landmarksDone[landmark] = true
  quest.stepsDone += 1
  quest.progressInStep = 0
  quest.isComplete = quest.stepsDone >= quest.stepsNeeded
  battle.slainInZone = 0
  battle.secondsInZone = 0
  events.questStepDone = quest.stepsDone
  dropStepGold(battle, 'position' in player ? player.position : player)
  drawInTreasure(battle)
  if (!quest.isComplete) return
  events.questFinished = true
  events.gateOpened = { ...map.corridorEntrance }
}
