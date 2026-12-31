import { distanceBetween, type Point } from '../maths'
import type { QuestTarget } from '../quests/questTargets'
import { finishStep } from '../quests/questStep'
import type { TwistMoment } from '../twists/twist'
import { isDialSounded } from './bursts'
import { dialRuneCount, type Dial, type RunesState } from './state'

export const settleDials = (state: RunesState, moment: TwistMoment) => {
  const { quest, stage } = moment.battle
  if (stage !== 'travelling' || quest.kind !== 'twist') return
  for (const [index, dial] of state.dials.entries()) {
    if (quest.isComplete || dial.isDone || !isDialSounded(dial)) continue
    dial.isDone = true
    moment.events.twist.push({ kind: 'dialSet', position: { ...dial.centre } })
    finishStep(moment, index)
  }
}

const nextRed = ({ runes, lastTouched }: Dial, player: Point) => {
  const isStarted = runes.some(({ isGold }) => isGold)
  if (!isStarted) return runes.reduce((best, rune) => (distanceBetween(player, rune.position) < distanceBetween(player, best.position) ? rune : best))
  return runes.map((_, index) => runes[(lastTouched + 1 + index) % runes.length]).find(({ isGold }) => !isGold)
}

export const dialTargets = (state: RunesState, player: Point): QuestTarget[] => {
  const open = state.dials.filter(({ isDone }) => !isDone)
  const near = state.atDial === null ? null : state.dials[state.atDial]
  if (near && !near.isDone) return [{ position: nextRed(near, player)?.position ?? near.centre, kind: 'landmark' }]
  return open.sort((a, b) => distanceBetween(player, a.centre) - distanceBetween(player, b.centre)).map(({ centre }) => ({ position: centre, kind: 'landmark' }))
}

export const dialTally = (state: RunesState) => {
  const done = `${state.dials.filter(({ isDone }) => isDone).length} of ${state.dials.length} dials`
  if (state.atDial === null || state.dials[state.atDial].isDone) return done
  return `${done}, ${state.dials[state.atDial].runes.filter(({ isGold }) => isGold).length} of ${dialRuneCount} runes gold`
}

export const dialHint = (state: RunesState) => {
  const dial = state.atDial === null ? null : state.dials[state.atDial]
  if (!dial || dial.isDone) return 'Red runes burst. Walk over one and it is yours'
  const gold = dial.runes.filter(({ isGold }) => isGold).length
  if (!gold) return 'Turn all eight runes of the dial gold'
  return gold < dialRuneCount ? 'Walk the ring. Every rune must be gold' : 'Hold it while the line sounds them'
}
