import { createEnemy, enemiesOf } from './creatures'
import { mapOf } from './mapOf'
import type { Point } from './maths'
import { currentRealm, threatMinutes } from './progress'
import { hasSpawning } from './quests/questPressure'
import { livingWardens } from './quests/wardens'
import { findSpawnPoint } from './spawning'
import type { Battle, BattleEvents, CallerRole } from './state'
import { twistOf } from './twists/twistList'
import { keepOnLand } from './walking'

const secondsBeforeFirstElite = 60
const secondsIntoRealm = 25
const secondsBetweenElites = 35
const eliteKinds: CallerRole[] = ['charger', 'crusher', 'shooter']
const bodyRadius = 1

export const restBeforeNextElite = (battle: Battle) => {
  battle.nextEliteAt = battle.secondsSurvived + secondsBetweenElites
}

export const awaitEliteOfRealm = (battle: Battle) => {
  battle.nextEliteAt = Math.max(secondsBeforeFirstElite, battle.secondsSurvived + secondsIntoRealm)
}

export const sendElite = (battle: Battle, player: Point, events: BattleEvents) => {
  if (battle.stage !== 'travelling' || battle.quest.isComplete || battle.secondsSurvived < battle.nextEliteAt) return
  if (twistOf(battle)?.mayCall?.(battle, battle.previousBar) === false) return
  if (!hasSpawning(battle, player) || livingWardens(battle).length || battle.enemies.some(({ isElite }) => isElite)) return
  const position = findSpawnPoint(battle, player)
  if (!position) return
  keepOnLand(mapOf(battle), position, bodyRadius)
  const realm = currentRealm(battle)
  const kinds = eliteKinds.filter((kind) => enemiesOf(realm).includes(kind))
  if (!kinds.length) return
  const kind = kinds[battle.elitesSent % kinds.length]
  const health = realm.miniBossHealth
  battle.enemies.push({ ...createEnemy(kind, position, threatMinutes(battle)), isElite: true, health, fullHealth: health })
  battle.elitesSent += 1
  events.eliteArrived = kind
}
