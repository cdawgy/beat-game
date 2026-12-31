import { advanceClimb, beginClimb, finishClimb } from '../climb/climbClock'
import { mapOf } from '../mapOf'
import { currentRealm } from '../progress'
import type { Quest, QuestKind } from '../quest'
import type { RealmMap } from '../realmMap'
import type { Battle } from '../state'
import { lightTheBeacons, placeBeacons } from './beacons'
import { thinTheHorde } from './horde'
import type { QuestMoment } from './questStep'
import { raiseDrums, soundTheWarDrums } from './warDrums'
import { huntTheWardens, summonWardens } from './wardens'
import { guideTheWisp, wakeWisp } from './wisp'

const stepsPerQuest = 3

const advanceOf: Record<QuestKind, (moment: QuestMoment) => void> = { thinTheHorde, lightTheBeacons, huntTheWardens, guideTheWisp, soundTheWarDrums, climbTheStair: advanceClimb, twist: () => {} }

export const createQuest = (map: RealmMap): Quest => {
  const { kind } = map.realm.quest
  return {
    kind, stepsDone: 0, stepsNeeded: stepsPerQuest, progressInStep: 0, isComplete: false,
    landmarksDone: map.landmarks.map(() => false),
    beacons: kind === 'lightTheBeacons' ? placeBeacons(map.landmarks) : [],
    wisp: kind === 'guideTheWisp' ? wakeWisp(map) : null,
    drums: kind === 'soundTheWarDrums' ? raiseDrums(map.landmarks) : [],
    drumCall: null,
  }
}

export const beginQuest = (battle: Battle) => {
  const map = mapOf(battle)
  battle.quest = createQuest(map)
  battle.climb = map.climb ? beginClimb() : null
  if (battle.quest.kind === 'huntTheWardens') battle.enemies.push(...summonWardens(map.landmarks, currentRealm(battle).miniBossHealth))
}

export const completeQuest = (battle: Battle) => {
  const { quest, climb } = battle
  if (climb) finishClimb(climb)
  Object.assign(quest, { stepsDone: quest.stepsNeeded, progressInStep: 0, isComplete: true, landmarksDone: quest.landmarksDone.map(() => true) })
  quest.beacons.forEach((beacon) => Object.assign(beacon, { charge: 1, isLit: true }))
  quest.drums.forEach((drum) => (drum.isSounded = true))
  battle.enemies = battle.enemies.filter(({ isWarden }) => !isWarden)
}

export const advanceQuest = (moment: QuestMoment) => {
  const { quest } = moment.battle
  if (!quest.isComplete) advanceOf[quest.kind](moment)
}
