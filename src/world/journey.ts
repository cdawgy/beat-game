import { createBoss } from './creatures'
import { awaitEliteOfRealm } from './elites'
import { dropShrineGold } from './gold'
import { mapOf } from './mapOf'
import { clamp, type Point } from './maths'
import { dropPickup } from './pickups'
import { scatterBreakables } from './breakables'
import { hideCaptive } from './captive'
import { followGroove } from './followGroove'
import { grooveOf } from './grooves'
import type { Player } from './player'
import { advanceQuest, beginQuest } from './quests/questLine'
import { describeQuest } from './quests/questStory'
import { currentRealm } from './progress'
import type { Battle, BattleEvents } from './state'
import { twistOf } from './twists/twistList'

export { currentLevel, currentRealm, currentZone, nextRealm, realmProgress, threatMinutes } from './progress'

const exitReach = 3.2
const healthRestoredBetweenRealms = 60

export const bossApproach = (battle: Battle, player: Point) => {
  if (battle.stage !== 'travelling') return 1
  if (!battle.quest.isComplete) return 0
  const { corridorEntrance, arenaEntrance } = mapOf(battle)
  return clamp((corridorEntrance.z - player.z) / (corridorEntrance.z - arenaEntrance.z), 0, 1)
}

const startBossFight = (battle: Battle, player: Player, events: BattleEvents) => {
  const { arena, arenaEntrance } = mapOf(battle)
  if (!battle.quest.isComplete || player.position.z > arenaEntrance.z - 2) return
  battle.stage = 'fightingBoss'
  battle.strikes = []
  battle.breakables = []
  battle.enemies = createBoss(currentRealm(battle).boss, arena.position)
  events.bossArrived = currentRealm(battle).boss
}

const stockShrine = (battle: Battle, shrine: Point) => {
  dropPickup(battle, 'potion', shrine, 1)
  dropShrineGold(battle, shrine)
  for (let gem = 0; gem < 10; gem++) {
    const angle = (gem / 10) * Math.PI * 2
    dropPickup(battle, 'gem', { x: shrine.x + Math.sin(angle) * 3, z: shrine.z + Math.cos(angle) * 3 }, 5 * (battle.realmIndex + 1))
  }
}

export const settleRealm = (battle: Battle) => {
  hideCaptive(battle)
  battle.mood = null
  battle.twist = twistOf(battle)?.begin(battle, mapOf(battle)) ?? null
  followGroove(battle, grooveOf(currentRealm(battle), 0, false))
  mapOf(battle).shrines.forEach((shrine) => stockShrine(battle, shrine))
  beginQuest(battle)
  awaitEliteOfRealm(battle)
  scatterBreakables(battle)
}

const enterNextRealm = (battle: Battle, player: Player, events: BattleEvents) => {
  const { exit } = mapOf(battle)
  if (Math.hypot(player.position.x - exit.x, player.position.z - exit.z) > exitReach) return
  const chest = battle.pickups.find(({ kind }) => kind === 'enhancement')
  if (chest) return void (chest.isChasing = true)
  Object.assign(battle, {
    realmIndex: battle.realmIndex + 1, stage: 'travelling', captive: null, climb: null, twist: null, slainInZone: 0, secondsInZone: 0, spawnsOwed: 0,
    enemies: [], strikes: [], enemyShots: [], shockwaves: [], arrows: [], flyers: [], placed: [], echoes: [], holyGround: [], pickups: [],
    health: Math.min(battle.fullHealth, battle.health + healthRestoredBetweenRealms),
  })
  Object.assign(player.position, mapOf(battle).start)
  Object.assign(player.velocity, { x: 0, z: 0 })
  settleRealm(battle)
  events.hasEnteredRealm = true
}

export const travel = (battle: Battle, player: Player, from: number, to: number, seconds: number, events: BattleEvents) => {
  if (battle.stage === 'travelling') {
    battle.secondsInZone += seconds
    advanceQuest({ battle, map: mapOf(battle), player: player.position, from, to, seconds, events })
    startBossFight(battle, player, events)
  } else if (battle.stage === 'bossDefeated') enterNextRealm(battle, player, events)
}

export const describeObjective = (battle: Battle) => describeQuest(battle).objective
