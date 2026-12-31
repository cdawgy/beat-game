import { clamp } from './maths'
import { levels, type Level } from './levels'
import { zonesPerRealm, type Realm } from './realms'
import type { Battle } from './state'

const patienceSeconds = 60

type Whereabouts = Pick<Battle, 'levelId' | 'realmIndex'>

export const currentLevel = ({ levelId }: Whereabouts): Level => levels[levelId]
export const currentRealm = (at: Whereabouts): Realm => currentLevel(at).realms[at.realmIndex]
export const nextRealm = (at: Whereabouts): Realm | undefined => currentLevel(at).realms[at.realmIndex + 1]

export const realmProgress = ({ stage, quest }: Battle) =>
  stage === 'travelling' ? Math.min(1, (quest.stepsDone + clamp(quest.progressInStep, 0, 1)) / quest.stepsNeeded) : 1

export const threatMinutes = (battle: Battle) =>
  (battle.realmIndex + realmProgress(battle)) * 3 + Math.max(0, battle.secondsInZone - patienceSeconds) / 90

export const currentZone = ({ quest }: Battle) => Math.min(zonesPerRealm - 1, quest.stepsDone)
