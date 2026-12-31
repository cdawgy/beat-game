import { distanceBetween } from '../maths'
import { finishStep } from '../quests/questStep'
import type { Battle } from '../state'
import { isQuestOpen } from '../twists/questOpen'
import type { TwistMoment } from '../twists/twist'
import { coilsOf, type CoilsState } from './state'

export const barsToWakeScale = 8

export const holdScales = (state: CoilsState, moment: TwistMoment) => {
  const { battle, map, player, from, to } = moment
  const { quest, stage } = battle
  const isWaking = quest.kind === 'twist' && stage === 'travelling' && !quest.isComplete
  state.heldScale = isWaking ? map.landmarks.findIndex(({ position, radius }, index) => !quest.landmarksDone[index] && distanceBetween(position, player.position) < radius) : -1
  if (state.heldScale < 0) return
  const held = state.heldScale
  state.barsHeld[held] += to - from
  quest.progressInStep = Math.min(1, state.barsHeld[held] / barsToWakeScale)
  if (state.barsHeld[held] < barsToWakeScale) return
  state.heldScale = -1
  finishStep(moment, held)
}

export const scaleTally = ({ quest }: Battle) => `${quest.stepsDone} of ${quest.stepsNeeded} coils woken`

export const scaleHint = (battle: Battle) => {
  const state = coilsOf(battle)
  if (!isQuestOpen(battle)) return ''
  if (!state || state.heldScale < 0) return 'Stand on a great scale'
  return `Hold the scale: ${Math.floor(state.barsHeld[state.heldScale])} of ${barsToWakeScale} bars`
}
