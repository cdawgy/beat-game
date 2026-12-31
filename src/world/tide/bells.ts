import { distanceBetween, type Point } from '../maths'
import { finishStep } from '../quests/questStep'
import type { QuestTarget } from '../quests/questTargets'
import type { Landmark } from '../realmMap'
import type { Battle } from '../state'
import { isQuestOpen } from '../twists/questOpen'
import type { TwistMoment } from '../twists/twist'
import type { Bell, TideState } from './state'
import { isStinging } from './water'

export const barsToRing = 8

const beatsPerBar = 4

export const hangBells = (landmarks: Landmark[]): Bell[] =>
  landmarks.map(({ position, radius }) => ({ position: { ...position }, radius, charge: 0, isRung: false, isRinging: false }))

const ring = (bell: Bell, index: number, moment: TwistMoment) => {
  const { from, to, events } = moment
  const before = bell.charge
  bell.charge = Math.min(1, before + (to - from) / barsToRing)
  if (bell.charge < 1) {
    const isOnBeat = Math.floor(to * beatsPerBar) > Math.floor(from * beatsPerBar)
    if (isOnBeat && Math.floor(to * beatsPerBar) % beatsPerBar === 0) events.cues.push({ voice: 'tideChime', bar: Math.floor(to * beatsPerBar) / beatsPerBar, step: 0 })
    return
  }
  bell.isRung = true
  bell.isRinging = false
  finishStep(moment, index)
}

export const ringBells = (tide: TideState, moment: TwistMoment) => {
  const { battle, player } = moment
  const { quest } = battle
  tide.bells.forEach((bell, index) => {
    bell.isRung ||= quest.landmarksDone[index]
    bell.isRinging = battle.stage === 'travelling' && !bell.isRung && !tide.water && distanceBetween(player.position, bell.position) < bell.radius
    if (bell.isRinging) ring(bell, index, moment)
  })
  if (tide.bells.length && !quest.isComplete) quest.progressInStep = Math.max(...tide.bells.map(({ isRung, charge }) => (isRung ? 0 : charge)))
}

export const bellTargets = ({ bells, water }: TideState): QuestTarget[] => bells.filter(({ isRung }) => !isRung && !water).map(({ position }: { position: Point }) => ({ position, kind: 'landmark' }))

export const bellTally = ({ quest }: Battle) => `${quest.stepsDone} of ${quest.stepsNeeded} bells rung`

export const bellHint = (tide: TideState, battle: Battle) => {
  const ringing = tide.bells.find(({ isRinging }) => isRinging)
  if (isStinging(battle)) return 'The tide is stinging. Find dry ground'
  if (tide.coming) return 'The tide is turning. Make for high ground'
  if (!isQuestOpen(battle)) return tide.water ? 'Low ground is under water. Wait for the ebb' : ''
  if (ringing) return `The bell is ringing: ${Math.floor(ringing.charge * barsToRing)} of ${barsToRing} bars`
  if (tide.water) return 'The bells are under water. Wait for the ebb'
  return 'Stand by a bell while its ground is dry'
}
