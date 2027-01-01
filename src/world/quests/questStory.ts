import { isMorning } from '../carriedLight/daylight'
import type { ClimbPhase } from '../climb/climbClock'
import { currentLevel, currentRealm, nextRealm } from '../progress'
import type { QuestEntry } from '../quest'
import type { Battle } from '../state'
import { twistOf } from '../twists/twistList'
import { slainGoal, slainStillNeeded } from './horde'

const hintOfClimb: Record<ClimbPhase, string> = { holding: 'Hold your ground', cracking: 'The ground is cracking', falling: 'Run' }

const tallyOf = (battle: Battle): string => {
  const { quest } = battle
  const steps = `${quest.stepsDone} of ${quest.stepsNeeded}`
  if (quest.kind === 'thinTheHorde') return quest.isComplete ? 'The horde is broken' : `${slainGoal(battle) - slainStillNeeded(battle)} of ${slainGoal(battle)} slain`
  if (quest.kind === 'twist') return twistOf(battle)?.tally?.(battle) ?? `${steps} done`
  if (quest.kind === 'climbTheStair') return `Island ${Math.min(quest.stepsNeeded, quest.stepsDone + 1)} of ${quest.stepsNeeded}`
  return { lightTheBeacons: `${steps} lit`, huntTheWardens: `${steps} slain`, guideTheWisp: `${steps} resting places`, soundTheWarDrums: `${steps} sounded` }[quest.kind]
}

const hintOf = (battle: Battle): string => {
  const { quest, climb } = battle
  if (quest.kind === 'twist') return twistOf(battle)?.hint?.(battle) ?? ''
  if (climb) return hintOfClimb[climb.phase]
  if (quest.kind === 'thinTheHorde') return `Wave ${quest.stepsDone + 1} of ${quest.stepsNeeded}`
  if (quest.kind === 'lightTheBeacons') return quest.beacons.some(({ isBurning }) => isBurning) ? 'Hold the circle' : 'Stand in a beacon circle'
  if (quest.kind === 'huntTheWardens') return 'Their attacks are called. Listen'
  if (quest.kind === 'guideTheWisp') return quest.wisp?.isWaiting ? 'The wisp is waiting for you' : 'Keep enemies away from it'
  if (!quest.drumCall) return 'Step into a drum circle'
  return quest.drumCall.phase === 'calling' ? 'Watch the order' : 'Run over the drums in that order'
}

const lowerThe = (name: string) => name.replace(/^The /, 'the ')

const describeStage = (battle: Battle): Pick<QuestEntry, 'objective' | 'tally' | 'hint'> => {
  const realm = currentRealm(battle)
  if (battle.stage === 'fightingBoss') return { objective: `Defeat ${lowerThe(realm.bossName)}`, tally: '', hint: (battle.quest.kind === 'twist' && twistOf(battle)?.hint?.(battle)) || '' }
  if (isMorning(battle)) return { objective: 'Watch the sun rise', tally: '', hint: '' }
  if (battle.stage === 'bossDefeated' && !nextRealm(battle)) return { objective: currentLevel(battle).victory, tally: '', hint: '' }
  if (battle.stage === 'bossDefeated') return { objective: 'Step through the door', tally: '', hint: '' }
  if (battle.quest.isComplete) return { objective: `Enter ${lowerThe(realm.arenaName)}`, tally: 'The way is open', hint: (battle.quest.kind === 'twist' && twistOf(battle)?.hint?.(battle)) || '' }
  return { objective: realm.quest.objective, tally: tallyOf(battle), hint: hintOf(battle) }
}

export const describeQuest = (battle: Battle): QuestEntry => {
  const { name, quest } = currentRealm(battle)
  return { realmName: name, story: quest.story, ...describeStage(battle), ...(battle.stage === 'travelling' && twistOf(battle)?.keepsHintInView && { keepsHintInView: true as const }) }
}
