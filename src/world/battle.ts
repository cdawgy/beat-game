import { noBoosts, type Boosts } from '../profile/boosts'
import { canImprove, countEnhancementUpgrades, drawUpgradeChoices, findEvolution, firstItems, ownedItems, weaponNearestEvolution, type ItemId, type Loadout, type WeaponId } from './arsenal'
import { isBoss, isMiniBoss, livingBosses, traits } from './creatures'
import { restBeforeNextElite, sendElite } from './elites'
import { keepEnemiesApart, moveEnemies, shove, spawnNewcomers } from './enemies'
import { currentRealm, nextRealm, settleRealm, travel } from './journey'
import { dropBossGold, dropEnemyGold, earnGold } from './gold'
import { grooveOf } from './grooves'
import { isKeeper, openSlab, tellCaptiveOfDeath, tendCaptive } from './captive'
import { countShave } from './closeShave'
import { lastWaveBeforeSlab } from './climb/climbMap'
import { crumbleSummit } from './climb/summitCrumble'
import { callInPickups, dropWhatStood, isGone, isOnSlab, solidGroundAhead } from './climb/whatStoodThere'
import { enemiesInCircle, heal, strike } from './combat'
import { alwaysOpenTo, firstHero, heroes, startingLoadoutOf, type HeroId, heroOf } from './heroes'
import { canHover, painOfDeepWater } from './hovering'
import { restInShallows } from './seaLegs'
import { freezeAround } from './coldComfort'
import type { LevelId } from './levels'
import { mapOf } from './mapOf'
import { clamp, distanceBetween, smoothstep, type Point } from './maths'
import { collectPickups, drawInTreasure, dropPickup } from './pickups'
import { gemValue } from './ripening'
import type { Player } from './player'
import { beatAfter, gainPower, hasAegis, noPowers, spendPowers, waitForNextBeat } from './powers'
import { replaceBreakables } from './breakables'
import { completeQuest, createQuest } from './quests/questLine'
import { damageTakenShare, dodgeChance, drainChance, healingPerSecond, learningGain, risingShare, safetyGain, thornDamage, worthGain } from './relics'
import { healthShareAfterRising } from './resurrection'
import { noAids, slotsWith, spendSkip, type RunAids } from './runAids'
import { barsBetweenVariations, varyRhythms, writeRhythms } from './rhythm'
import { countStillness, standFastShare } from './standFast'
import { createEvents, type Battle, type BattleEvents, type Enemy } from './state'
import { breakBosses, waitOutBosses } from './bossCalls'
import { callAttacks, landStrikes } from './strikes'
import { twistOf } from './twists/twistList'
import { advanceCrafts, announceAttacks, attackOnRhythm, fadeHolyGround, flyArrows, spreadShockwaves, swingAxes } from './weapons'

export type StartingPoint = { levelId: LevelId; realmIndex: number; isAtBoss: boolean; seed: string; hero?: HeroId; heroesFreed?: HeroId[]; unlocked?: ItemId[]; loadout?: Loadout; aids?: RunAids }

export type Enhancement = { isLight: boolean } & ({ evolution: WeaponId } | { upgrades: ItemId[] })

const protectionSeconds = 0.55
const potionChance = 0.0014
const secondsBetweenPotions = 45
const potionHealing = 30
const drainedHealth = 2
const dodgeSeconds = 0.35
const risingSeconds = 2.5
const risingReach = 12
const thornReach = 6
const beatsPerBar = 4
const miniBossWorth = 14
const soundLeadBars = 0.05
const spaceBeforeCorridor = 8
const painOfFalling = 20
const secondsSafeAfterFall = 1.5
const levelsPerRealmHeadStart = 5
const experienceShareOfSkipping = 0.15

export const createBattle = (barPosition: number, player: Player, { levelId, realmIndex, isAtBoss, seed, hero = firstHero.id, heroesFreed = [], unlocked = firstItems, loadout = startingLoadoutOf(heroes[hero]), aids = noAids }: StartingPoint, boosts: Boosts = noBoosts): Battle => {
  const { health, hoverSeconds } = heroes[hero]
  const map = mapOf({ seed, levelId, realmIndex })
  const realm = currentRealm({ levelId, realmIndex })
  const groove = grooveOf(realm, 0, false)
  const battle: Battle = {
    seed,
    hero,
    heroesFreed,
    captive: null,
    hoverLeft: hoverSeconds ?? 0,
    barsStill: 0,
    barsMoving: 0,
    shaveLeft: 0,
    comfortReadyAtBar: 0,
    quest: createQuest(map),
    climb: null,
    twist: null,
    mood: null,
    levelId,
    realmIndex,
    stage: 'travelling',
    slainInZone: 0,
    secondsInZone: 0,
    enemies: [], strikes: [], enemyShots: [], shockwaves: [], arrows: [], flyers: [], placed: [], echoes: [], attacksMade: {}, souls: 0, hasRisen: false, hasSeenFirstLight: false, holyGround: [], pickups: [], breakables: [], smashed: 0, nextPowerAt: 0, powersLeft: noPowers(), blast: null,
    loadout,
    unlocked: [...new Set([...unlocked, ...alwaysOpenTo(heroes[hero])])],
    evolved: [],
    axeAngle: 0,
    axeSurge: 0,
    boosts,
    health: health * boosts.health,
    fullHealth: health * boosts.health,
    gold: 0,
    slain: {},
    itemsSeen: Object.keys(loadout) as ItemId[],
    feats: [],
    kills: 0,
    level: 1,
    experience: 0,
    levelUpsWaiting: 0,
    aids,
    aidsLeft: { ...aids.uses },
    banished: [],
    risesAtBar: null,
    enhancementsWaiting: 0,
    lightChestsWaiting: 0,
    nextEliteAt: 0,
    elitesSent: 0,
    secondsSurvived: 0,
    secondsProtected: 0,
    nextPotionAt: secondsBetweenPotions,
    secondsSinceHurt: 0,
    spawnsOwed: 0,
    groove,
    rhythms: writeRhythms(realm, groove),
    previousBar: barPosition,
    outcome: 'undecided',
  }
  settleRealm(battle)
  giveHeadStart(battle, (realmIndex + (isAtBoss ? 1 : 0)) * levelsPerRealmHeadStart)
  if (isAtBoss) completeQuest(battle)
  Object.assign(player.position, isAtBoss ? { x: map.corridorEntrance.x, z: map.corridorEntrance.z + (map.climb ? -spaceBeforeCorridor : spaceBeforeCorridor) } : map.start)
  return battle
}

const gainItem = (battle: Battle, item: ItemId) => {
  battle.loadout = { ...battle.loadout, [item]: (battle.loadout[item] ?? 0) + 1 }
  if (!battle.itemsSeen.includes(item)) battle.itemsSeen = [...battle.itemsSeen, item]
}

const giveHeadStart = (battle: Battle, levels: number) => {
  for (let gained = 0; gained < levels; gained++) {
    const [item] = drawUpgradeChoices(battle.loadout, battle.unlocked, undefined, { slots: slotsWith(battle.aids) })
    if (item) gainItem(battle, item)
    battle.level += 1
  }
  battle.enhancementsWaiting = battle.realmIndex
  while (battle.enhancementsWaiting > 0) openEnhancement(battle)
}

export const experienceNeeded = (level: number) => Math.round(24 + (level - 1) * 75 + (level - 1) ** 2 * 9)

const gainExperience = (battle: Battle, amount: number) => {
  battle.experience += amount * battle.boosts.experience * learningGain(battle.loadout) * worthGain(battle.loadout)
  while (battle.experience >= experienceNeeded(battle.level)) {
    battle.experience -= experienceNeeded(battle.level)
    battle.level += 1
    battle.levelUpsWaiting += 1
  }
}

const refreshRhythms = (battle: Battle, from: number, to: number) => {
  if (Math.floor(to / barsBetweenVariations) > Math.floor(from / barsBetweenVariations)) battle.rhythms = varyRhythms(battle.rhythms, currentRealm(battle), battle.groove)
}

const claimVictory = (battle: Battle, events: BattleEvents) => {
  battle.outcome = 'victorious'
  const lying = battle.pickups.filter(({ kind }) => kind === 'coin').reduce((sum, { value }) => sum + value, 0)
  events.goldCollected += earnGold(battle, currentRealm(battle).bossGold + lying)
  battle.pickups = battle.pickups.filter(({ kind }) => kind !== 'coin')
}

const concludeBossFight = (battle: Battle, position: Point, events: BattleEvents) => {
  events.bossFell = position
  battle.stage = 'bossDefeated'
  battle.enemies = []
  battle.strikes = []
  battle.enemyShots = []
  drawInTreasure(battle)
  if (!nextRealm(battle)) claimVictory(battle, events)
  else {
    const ground = mapOf(battle)
    const within = battle.climb && isGone(ground, position) ? solidGroundAhead(ground, battle.climb.wavesFallen, position) : (twistOf(battle)?.dropSpot?.(battle, position) ?? position)
    dropPickup(battle, 'enhancement', within, 1)
    dropBossGold(battle, within)
  }
}

const recordKill = (battle: Battle, enemy: Enemy) => {
  const creature = isBoss(enemy) ? enemy.kind : `${currentRealm(battle).id}.${enemy.kind}`
  battle.slain[creature] = (battle.slain[creature] ?? 0) + 1
}

const isPotionDue = (battle: Battle) => {
  if (battle.secondsSurvived < battle.nextPotionAt || Math.random() > potionChance) return false
  battle.nextPotionAt = battle.secondsSurvived + secondsBetweenPotions
  return true
}

const slakeThirst = (battle: Battle, slain: number) => {
  const { thirst } = heroOf(battle)
  if (thirst) heal(battle, (Math.floor(battle.kills / thirst.kills) - Math.floor((battle.kills - slain) / thirst.kills)) * thirst.heals)
}

const removeDefeated = (battle: Battle, events: BattleEvents) => {
  const defeated = battle.enemies.filter((enemy) => enemy.health <= 0)
  if (!defeated.length) return
  battle.enemies = battle.enemies.filter((enemy) => enemy.health > 0)
  battle.kills += defeated.length
  slakeThirst(battle, defeated.length)
  battle.slainInZone += battle.stage === 'travelling' ? defeated.length : 0
  const twist = twistOf(battle)
  for (const enemy of defeated) {
    twist?.whenSlain?.(battle, enemy, events)
    recordKill(battle, enemy)
    tellCaptiveOfDeath(battle, enemy)
    if (Math.random() < drainChance(battle.loadout)) heal(battle, drainedHealth)
    events.deaths.push({ position: enemy.position, kind: enemy.kind })
    if (isBoss(enemy)) {
      if (!livingBosses(battle).length) concludeBossFight(battle, enemy.position, events)
    } else {
      dropPickup(battle, 'gem', enemy.position, Math.round(traits[enemy.kind].worth * currentRealm(battle).gemWorth * (isMiniBoss(enemy) ? miniBossWorth : 1)))
      dropEnemyGold(battle, enemy)
      if (isMiniBoss(enemy) && !isKeeper(battle, enemy)) dropPickup(battle, 'lightChest', enemy.position, 1)
      if (enemy.isElite) restBeforeNextElite(battle)
      if (enemy.isWarden || isPotionDue(battle)) dropPickup(battle, 'potion', enemy.position, 1)
    }
  }
  if (battle.climb) callInPickups(battle, mapOf(battle))
}

const gatherPickups = (battle: Battle, player: Player, seconds: number, events: BattleEvents) => {
  for (const pickup of collectPickups(battle, player, seconds)) {
    if (pickup.kind === 'gem') {
      const value = gemValue(battle, pickup)
      gainExperience(battle, value)
      events.gemsCollected.push(value)
    } else if (pickup.kind === 'coin') events.goldCollected += earnGold(battle, pickup.value)
    else if (pickup.kind === 'potion') {
      heal(battle, potionHealing * (heroOf(battle).thirst?.potionShare ?? 1))
      events.hasDrunkPotion = true
    } else if (pickup.power) gainPower(battle, pickup.power, battle.previousBar, events)
    else if (pickup.kind === 'lightChest') battle.lightChestsWaiting += 1
    else battle.enhancementsWaiting += 1
  }
}

const riseAgain = (battle: Battle, player: Point, share: number, events: BattleEvents) => {
  events.hasRisen = true
  battle.health = battle.fullHealth * share
  battle.secondsProtected = risingSeconds
  enemiesInCircle(battle, player, risingReach).forEach((enemy) => shove(enemy, player, 40))
}

const riseWhenCalled = (battle: Battle, player: Point, bar: number, events: BattleEvents) => {
  if (battle.risesAtBar === null || bar < battle.risesAtBar) return
  battle.risesAtBar = null
  riseAgain(battle, player, healthShareAfterRising, events)
}

const loseHealth = (battle: Battle, player: Point, damage: number, events: BattleEvents) => {
  const suffered = damage * damageTakenShare(battle.loadout) * (twistOf(battle)?.damageTakenShare?.(battle, player) ?? 1)
  battle.health = Math.max(0, battle.health - suffered)
  battle.secondsSinceHurt = 0
  events.damageTaken = suffered
}

const fallOrRise = (battle: Battle, player: Point, events: BattleEvents) => {
  if (battle.health > 0) return
  const feather = battle.hasRisen ? 0 : risingShare(battle.loadout)
  const dawn = battle.hasSeenFirstLight ? 0 : (heroes[battle.hero].firstLight ?? 0)
  if (feather) {
    battle.hasRisen = true
    riseAgain(battle, player, feather, events)
  } else if (dawn) {
    battle.hasSeenFirstLight = true
    riseAgain(battle, player, dawn, events)
  } else battle.outcome = 'defeated'
}

const sufferHit = (battle: Battle, player: Point, damage: number, events: BattleEvents) => {
  if (Math.random() < dodgeChance(battle.loadout)) {
    events.hasDodged = true
    battle.secondsProtected = dodgeSeconds
    return
  }
  loseHealth(battle, player, damage * standFastShare(battle), events)
  twistOf(battle)?.whenHurt?.(battle, player, events, damage)
  freezeAround(battle, player, events)
  battle.secondsProtected = protectionSeconds + safetyGain(battle.loadout)
  enemiesInCircle(battle, player, 5).forEach((enemy) => shove(enemy, player, 24))
  const thorns = thornDamage(battle.loadout)
  if (thorns) enemiesInCircle(battle, player, thornReach).forEach((enemy) => strike(battle, enemy, player, thorns, 24, events))
  fallOrRise(battle, player, events)
}

const sufferDeepWater = (battle: Battle, player: Point, damage: number, events: BattleEvents) => {
  loseHealth(battle, player, damage, events)
  if (battle.climb) battle.climb.hasFallen = true
  fallOrRise(battle, player, events)
}

const sufferSting = (battle: Battle, player: Point, events: BattleEvents) => {
  const sting = twistOf(battle)?.sting?.(battle) ?? 0
  if (!sting || hasAegis(battle) || battle.outcome !== 'undecided') return
  const alreadyTaken = events.damageTaken
  loseHealth(battle, player, sting, events)
  events.damageTaken += alreadyTaken
  fallOrRise(battle, player, events)
}

const moveToGroundAhead = (battle: Battle, player: Player, wave: number) => {
  Object.assign(player.position, solidGroundAhead(mapOf(battle), wave, player.position))
  Object.assign(player.velocity, { x: 0, z: 0 })
}

const fallWithTheGround = (battle: Battle, player: Player, wave: number, events: BattleEvents) => {
  const ground = mapOf(battle)
  dropWhatStood(battle, ground, wave)
  removeDefeated(battle, events)
  callInPickups(battle, ground)
  const isLeftOnSlab = wave === lastWaveBeforeSlab && isOnSlab(ground, player.position)
  if (isLeftOnSlab && battle.captive) return openSlab(battle, events)
  if (!isLeftOnSlab && (canHover(battle) || !isGone(ground, player.position))) return
  events.playerFell = { ...player.position }
  if (battle.climb) battle.climb.hasFallen = true
  moveToGroundAhead(battle, player, wave)
  if (!hasAegis(battle)) loseHealth(battle, player.position, painOfFalling, events)
  battle.secondsProtected = Math.max(battle.secondsProtected, secondsSafeAfterFall)
  fallOrRise(battle, player.position, events)
}

const canBeHurt = (battle: Battle) => !hasAegis(battle) && battle.secondsProtected <= 0 && battle.outcome === 'undecided'

const canBeTolled = (battle: Battle, events: BattleEvents) => {
  if (hasAegis(battle) || battle.outcome !== 'undecided') return false
  if (Math.random() >= dodgeChance(battle.loadout)) return true
  events.hasDodged = true
  return false
}

export const updateBattle = (battle: Battle, player: Player, barPosition: number, seconds: number): BattleEvents => {
  const events = createEvents()
  const from = battle.previousBar
  const to = clamp(barPosition, from, from + 0.5)
  battle.previousBar = Math.max(from, barPosition)
  battle.secondsSurvived += seconds
  battle.secondsSinceHurt += seconds
  battle.secondsProtected = Math.max(0, battle.secondsProtected - seconds)

  riseWhenCalled(battle, player.position, to, events)
  countStillness(battle, player.velocity, to - from)
  countShave(battle, to - from)
  refreshRhythms(battle, from, to)
  announceAttacks(battle, from + soundLeadBars, to + soundLeadBars, events)
  callAttacks(battle, player.position, from + soundLeadBars, to + soundLeadBars, events)
  attackOnRhythm(battle, player, from, to, events)
  spawnNewcomers(battle, player.position, (to - from) * 4)
  sendElite(battle, player.position, events)
  replaceBreakables(battle, player.position)
  spendPowers(battle, player.position, to, soundLeadBars, seconds, events)
  moveEnemies(battle, player.position, from, to, seconds)
  keepEnemiesApart(battle.enemies)
  spreadShockwaves(battle, to, seconds, events)
  flyArrows(battle, seconds, events)
  swingAxes(battle, player, from, to, seconds, events)
  fadeHolyGround(battle, seconds)
  removeDefeated(battle, events)
  advanceCrafts({ battle, player, from, to, seconds, events })
  heal(battle, healingPerSecond(battle.loadout) * seconds)
  restInShallows(battle, player.position, seconds)
  twistOf(battle)?.advance({ battle, map: mapOf(battle), player, from, to, seconds, events })
  breakBosses(battle, to, events)
  const damage = landStrikes(battle, player.position, to, seconds, seconds / Math.max(1e-6, to - from), events)
  if (damage > 0 && canBeHurt(battle)) sufferHit(battle, player.position, damage, events)
  const pain = painOfDeepWater(battle, player.position, from, to, seconds)
  if (pain > 0 && canBeHurt(battle)) sufferDeepWater(battle, player.position, pain, events)
  sufferSting(battle, player.position, events)
  const toll = twistOf(battle)?.toll?.(battle) ?? 0
  if (toll > 0 && canBeTolled(battle, events)) sufferDeepWater(battle, player.position, toll, events)
  tendCaptive(battle, player, from, to, events)
  if (events.carriedOff && battle.climb) moveToGroundAhead(battle, player, battle.climb.wavesFallen)
  gatherPickups(battle, player, seconds, events)
  if (battle.outcome === 'undecided') travel(battle, player, from, to, seconds, events)
  crumbleSummit(battle, from, to, events)
  if (events.groundFell !== null) fallWithTheGround(battle, player, events.groundFell, events)
  return events
}

export const waitOutPause = (battle: Battle, barPosition: number) => {
  const waited = barPosition - battle.previousBar
  battle.previousBar = barPosition
  battle.strikes.forEach((strike) => {
    strike.callBar += waited
    strike.hitBar += waited
  })
  battle.shockwaves.forEach((wave) => (wave.startsAtBar += waited))
  battle.placed.forEach((each) => (each.startsAtBar += waited))
  battle.echoes.forEach((echo) => (echo.bar += waited))
  battle.enemies.forEach((enemy) => (enemy.rootedUntilBar += waited))
  waitOutBosses(battle, waited)
  for (const pickup of battle.pickups) if (pickup.droppedAtBar !== undefined) pickup.droppedAtBar += waited
  battle.comfortReadyAtBar += waited
  if (battle.risesAtBar !== null) battle.risesAtBar = beatAfter(barPosition)
  waitForNextBeat(battle, barPosition)
  twistOf(battle)?.waitOut?.(battle, waited)
  if (battle.quest.drumCall) battle.quest.drumCall.startsAtBeat += waited * beatsPerBar
  if (battle.climb && battle.climb.summitFallsAtBar !== null) battle.climb.summitFallsAtBar += waited
}

export const takeUpgrade = (battle: Battle, item: ItemId | 'rest' | 'skip') => {
  battle.levelUpsWaiting -= 1
  battle.secondsProtected = Math.max(battle.secondsProtected, 0.6)
  if (item === 'rest') battle.health = Math.min(battle.fullHealth, battle.health + 8)
  else if (item === 'skip') {
    spendSkip(battle)
    gainExperience(battle, experienceNeeded(battle.level) * experienceShareOfSkipping)
  } else gainItem(battle, item)
}

export const hasChestWaiting = ({ enhancementsWaiting, lightChestsWaiting }: Battle) => enhancementsWaiting + lightChestsWaiting > 0

export const openEnhancement = (battle: Battle): Enhancement => {
  const isLight = battle.enhancementsWaiting === 0
  if (isLight) battle.lightChestsWaiting -= 1
  else battle.enhancementsWaiting -= 1
  battle.secondsProtected = 1
  const evolution = findEvolution(battle.loadout, battle.evolved)
  if (evolution) {
    battle.evolved = [...battle.evolved, evolution]
    return { isLight, evolution }
  }
  const upgrades: ItemId[] = []
  for (let remaining = isLight ? 1 : countEnhancementUpgrades(battle.loadout); remaining > 0; remaining--) {
    const improvable = ownedItems(battle.loadout).filter((id) => canImprove(id, battle.loadout))
    if (!improvable.length) break
    const item = (isLight && weaponNearestEvolution(battle.loadout)) || improvable[Math.floor(Math.random() * improvable.length)]
    gainItem(battle, item)
    upgrades.push(item)
  }
  if (!upgrades.length) heal(battle, isLight ? potionHealing : battle.fullHealth)
  return { isLight, upgrades }
}

export const crowdPressure = (battle: Battle, player: Point) => {
  if (battle.outcome !== 'undecided') return 0
  if (battle.stage === 'fightingBoss') return 1
  return smoothstep(6, 70, battle.enemies.filter((enemy) => distanceBetween(enemy.position, player) < 22).length)
}

export const bossHealthShare = (battle: Battle) => {
  const bosses = livingBosses(battle)
  if (!bosses.length) return null
  const { kind } = bosses[0]
  const full = traits[kind].health * traits[kind].mostAtOnce
  return { kind, share: bosses.filter((boss) => boss.kind === kind).reduce((sum, boss) => sum + boss.health, 0) / full }
}
