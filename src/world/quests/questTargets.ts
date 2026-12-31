import { mapOf } from '../mapOf'
import type { Point } from '../maths'
import { nextRealm } from '../progress'
import type { Battle } from '../state'
import { twistOf } from '../twists/twistList'
import { livingWardens } from './wardens'

export type QuestTarget = { position: Point; kind: 'landmark' | 'warden' | 'wisp' | 'corridor' | 'exit' | 'nextMark' }

const targetsOfQuest = (battle: Battle, player: Point): QuestTarget[] => {
  const { quest, stage, climb } = battle
  const { landmarks, corridorEntrance, exit, climb: plan } = mapOf(battle)
  if (stage === 'bossDefeated') return [{ position: exit, kind: 'exit' }]
  if (stage === 'fightingBoss') return []
  if (quest.isComplete) return player.z > corridorEntrance.z ? [{ position: corridorEntrance, kind: 'corridor' }] : []
  const aimed = quest.kind === 'twist' && twistOf(battle)?.targets?.(battle, player)
  if (aimed) return aimed
  if (climb && plan) return climb.phase === 'holding' ? [] : [{ position: [...plan.islands, plan.summit][climb.island + 1].centre, kind: 'landmark' }]
  if (quest.kind === 'huntTheWardens') return livingWardens(battle).map(({ position }) => ({ position, kind: 'warden' }))
  if (quest.wisp) return [{ position: quest.wisp.position, kind: 'wisp' }, { position: quest.wisp.restingPlaces[quest.wisp.nextPlace], kind: 'landmark' }]
  return landmarks.filter((_, index) => !quest.landmarksDone[index]).map(({ position }) => ({ position, kind: 'landmark' }))
}

export const questTargets = (battle: Battle, player: Point): QuestTarget[] => {
  if (battle.stage === 'bossDefeated' && !nextRealm(battle)) return []
  const isSearching = battle.stage === 'travelling' && !battle.quest.isComplete
  const detour = isSearching ? twistOf(battle)?.detour?.(battle, player) : null
  return detour ? [detour, ...targetsOfQuest(battle, player)] : targetsOfQuest(battle, player)
}
