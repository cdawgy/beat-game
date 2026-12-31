import type { Battle } from '../state'
import { finishStep, type QuestMoment } from './questStep'

const slainPerStep = [70, 140, 220]

export const slainStillNeeded = ({ quest, slainInZone }: Battle) => Math.max(0, slainPerStep[Math.min(quest.stepsDone, slainPerStep.length - 1)] - slainInZone)

export const slainGoal = ({ quest }: Battle) => slainPerStep[Math.min(quest.stepsDone, slainPerStep.length - 1)]

export const thinTheHorde = (moment: QuestMoment) => {
  const { battle } = moment
  battle.quest.progressInStep = Math.min(1, battle.slainInZone / slainGoal(battle))
  if (!slainStillNeeded(battle)) finishStep(moment, null)
}
