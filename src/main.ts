import { createMenus } from './menus/createMenus'
import { createMenuTones } from './menus/menuTones'
import { createMenuBackdrop } from './menuBackdrop'
import { createWalkingInput } from './controls/walkingInput'
import { createInterface, type Choice } from './interface/createInterface'
import { brightenOnTheBeat } from './look/beat'
import { startMusic, type MusicPlayer, type MusicState } from './music/musicPlayer'
import { itemsUnlockedBy } from './profile/deeds'
import { changeProfile, currentProfile, currentSettings, onSettingsChange } from './profile/profile'
import { recordRun } from './profile/recordRun'
import type { Settings } from './profile/settings'
import { chosenHero, chosenLevel, freeHero, openHeroIds } from './profile/roster'
import { aidsNow, boostsNow, resurrectionsHeld, spendResurrection } from './profile/shop'
import { createStage } from './scene/stage'
import { ownedWeapons, passiveIds, passives, weaponIds, weapons, type ItemId, type Loadout } from './world/arsenal'
import { bossHealthShare, createBattle, crowdPressure, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from './world/battle'
import { followGroove } from './world/followGroove'
import { heroes } from './world/heroes'
import { bossApproach, currentLevel, currentRealm, currentZone, realmProgress } from './world/journey'
import { levels, type Level } from './world/levels'
import { mapOf } from './world/mapOf'
import { clamp, easeToward } from './world/maths'
import { createPlayStyle, observePlayStyle } from './world/playStyle'
import { createPlayer, movePlayer } from './world/player'
import { callRising } from './world/resurrection'
import { drawCards } from './world/runAids'
import { twistOf } from './world/twists/twistList'
import { inventSeed, tidySeed } from './world/seededRandom'
import type { Battle, BattleEvents } from './world/state'

const longestStepSeconds = 0.05
const silentBarsPerSecond = 0.35
const travelFadeMilliseconds = 700
const address = new URLSearchParams(location.search)
const requestedSeed = tidySeed(address.get('seed') ?? '')
const requestedLevel = Object.values<Level>(levels).find(({ id }) => id === address.get('level'))
if (requestedLevel && !requestedLevel.isUnfinished) changeProfile({ chosenLevel: requestedLevel.id })
const levelToRun = () => (requestedLevel?.isUnfinished ? requestedLevel : chosenLevel())
const startIn = ({ id, realms }: Level) => ({ levelId: id, realmIndex: clamp(Math.round(Number(address.get('realm')) || 1), 1, realms.length) - 1, isAtBoss: address.has('boss') })

const isTrial = address.has('unlock') || address.has('with')
const trialItems = (address.get('with') ?? '').split(',').filter((id): id is ItemId => id in weapons || id in passives)
const unlockedNow = () => (isTrial ? [...weaponIds, ...passiveIds] : itemsUnlockedBy(currentProfile()))
const trialLoadout = (): Loadout | undefined => (trialItems.length ? Object.fromEntries(trialItems.map((id) => [id, 1])) : undefined)
const nextRun = (seed: string) => ({ ...startIn(levelToRun()), seed, hero: chosenHero().id, heroesFreed: openHeroIds(), unlocked: unlockedNow(), loadout: trialLoadout(), aids: aidsNow() })

const drawSeed = () => requestedSeed || inventSeed()

const canvas = document.getElementById('stage') as HTMLCanvasElement
const stage = createStage(canvas)
const walkingDirection = createWalkingInput(canvas)
const screen = createInterface()
const player = createPlayer()
const playStyle = createPlayStyle()
let battle = createBattle(0, player, nextRun(drawSeed()))
const musicState: MusicState = { realm: currentRealm(battle), stage: 'travelling', progress: 0, zone: 0, approach: 0, bossHealth: 1, weaponCount: 1, intensity: 0, climb: null, ...playStyle }
let hasPlayed = false
let isEntering = false
let phase: 'waiting' | 'fighting' | 'paused' | 'finished' = 'waiting'
let music: MusicPlayer | undefined

const resumeFight = () => {
  phase = 'fighting'
  music?.setOpenness('open')
}

const prepareRun = () => {
  const seed = hasPlayed ? drawSeed() : battle.seed
  if (hasPlayed) music?.beginNewRun()
  hasPlayed = true
  Object.assign(player, createPlayer())
  battle = createBattle(music?.barPosition() ?? 0, player, nextRun(seed), boostsNow())
}

const beginRun = () => {
  screen.showSeed(battle.seed)
  screen.unrollQuest()
  screen.showBelongings(battle)
  screen.closeResult()
  resumeFight()
}

const soundVictory = () => {
  const silentBars = twistOf(battle)?.silentBarsAfterVictory?.(battle) ?? 0
  if (!silentBars || !music) return music?.playEvolution()
  const seconds = music.fallSilentUntil(Math.round(music.barPosition() + silentBars))
  const won = battle
  setTimeout(() => {
    if (battle === won && phase === 'finished') music?.playEvolution()
  }, seconds * 1000)
}

const finishRun = () => {
  phase = 'finished'
  const isVictory = battle.outcome === 'victorious'
  const { hero, gold, slain, itemsSeen, evolved, loadout, feats, secondsSurvived, levelId, realmIndex } = battle
  const level = currentLevel(battle)
  const { realmIndex: firstRealmIndex, isAtBoss } = startIn(level)
  const isWholeJourney = firstRealmIndex === 0 && !isAtBoss
  const unlocked = level.isUnfinished ? [] : recordRun({ hero, gold, slain, itemsSeen, evolved, loadout, feats, journey: isWholeJourney ? { levelId, realmIndex, secondsSurvived, isVictory } : null })
  music?.setOpenness(isVictory ? 'open' : 'defeated')
  if (isVictory) soundVictory()
  revealResult(battle, unlocked)
}

const revealResult = (ended: Battle, unlocked: Parameters<typeof screen.showResult>[1]) => {
  const seconds = twistOf(ended)?.secondsBeforeResult?.(ended) ?? 0
  if (!seconds) return screen.showResult(ended, unlocked)
  setTimeout(() => {
    if (battle === ended && phase === 'finished') screen.showResult(ended, unlocked)
  }, seconds * 1000)
}

const riseAgain = () => {
  spendResurrection()
  callRising(battle)
  resumeFight()
}

const meetTheEnd = () => {
  const held = resurrectionsHeld()
  if (battle.outcome !== 'defeated' || !held) return finishRun()
  pauseFight()
  screen.offerRising(held, riseAgain, finishRun)
}

const openMenu = () => {
  phase = 'waiting'
  screen.leaveGame()
  Object.assign(playStyle, createPlayStyle())
  music?.setOpenness('choosing')
  backdrop.open()
  menus.openMain()
}

const resolveRewards = () => {
  if (hasChestWaiting(battle)) revealEnhancement()
  else if (battle.levelUpsWaiting > 0) offerUpgrade()
  else if (phase === 'paused') resumeFight()
}

const pauseFight = () => {
  phase = 'paused'
  music?.setOpenness('choosing')
}

const revealEnhancement = () => {
  pauseFight()
  const enhancement = openEnhancement(battle)
  if (enhancement.isLight && !('evolution' in enhancement)) music?.playLevelUp()
  else music?.playEvolution()
  screen.showBelongings(battle)
  screen.showEnhancement(enhancement, battle, resolveRewards)
}

const offerUpgrade = () => {
  const drawn = drawCards(battle)
  if (!drawn.length) {
    takeUpgrade(battle, 'rest')
    resolveRewards()
    return
  }
  pauseFight()
  music?.playLevelUp()
  screen.offerChoices(drawn, battle, (choice: Choice) => {
    takeUpgrade(battle, choice)
    screen.showBelongings(battle)
    resolveRewards()
  })
}

const announceProgress = (events: BattleEvents) => {
  if (events.questStepDone) screen.celebrateQuestStep()
  const realm = currentRealm(battle)
  if (events.heroNamed) {
    screen.announce(`${heroes[events.heroNamed].name} is free`, 'Choose this hero before your next run')
  } else if (events.hasEnteredRealm) {
    screen.fadeFromBlack(travelFadeMilliseconds)
    screen.unrollQuest()
  } else if (events.bossArrived) screen.announce(realm.bossName, 'Listen for the call, then move')
  else if (events.eliteArrived && battle.elitesSent === 1) screen.announce(`Golden ${realm.enemyNames[events.eliteArrived]}`, 'Tough, and it carries a chest')
  else if (events.questFinished) screen.announce('The way is open', `Enter ${realm.arenaName.replace(/^The /, 'the ')}`)
  else if (events.bossFell && battle.outcome === 'undecided') screen.announce(`${realm.bossName} has fallen`, 'A door opens')
}

const playSounds = (activeMusic: MusicPlayer, events: BattleEvents) => {
  events.cues.forEach(activeMusic.playCue)
  if (events.hits.length) activeMusic.playEnemyHit(events.hits)
  if (events.deaths.length) activeMusic.playEnemyDeath(events.deaths)
  if (events.gemsCollected.length) activeMusic.playGems(events.gemsCollected)
  if (events.damageTaken) activeMusic.playPlayerHurt(events.damageTaken)
  if (events.hasDrunkPotion) activeMusic.playPotion()
  if (events.hasDodged) activeMusic.playDodge()
  if (events.hasRisen) activeMusic.playRising()
  if (events.questFinished) activeMusic.playQuestFinished()
  else if (events.questStepDone) activeMusic.playQuestStep()
  if (events.drumBeats.length) activeMusic.playDrumBeats(events.drumBeats)
  if (events.smashed.length) activeMusic.playSmash(currentRealm(battle).id)
  events.powersGained.forEach(activeMusic.playPower)
  if (events.blastCalledAtBar !== null) activeMusic.playBlast(events.blastCalledAtBar)
  if (events.wallBroken) activeMusic.playWallBreak()
  if (events.captiveStirred !== null) activeMusic.playChainStrain(events.captiveStirred)
  if (events.heroFreed) activeMusic.playRescue()
  if (events.goldCollected) activeMusic.playCoins(events.goldCollected)
  if (events.gateOpened || events.bossFell) activeMusic.playGateOpening()
  if (events.groundCracked !== null || events.summitCracked !== null) activeMusic.playGroundCracked()
  if (events.groundFell !== null) activeMusic.playGroundFell()
  if (events.playerFell) activeMusic.playPlayerFell()
}

const fight = (activeMusic: MusicPlayer, seconds: number) => {
  movePlayer(player, battle, walkingDirection(), seconds)
  followGroove(battle, activeMusic.groove())
  const events = updateBattle(battle, player, activeMusic.barPosition(), seconds)
  observePlayStyle(playStyle, battle, player, events, seconds)
  if (events.heroFreed) freeHero(events.heroFreed)
  playSounds(activeMusic, events)
  announceProgress(events)
  if (events.powersGained.length) screen.namePowers(events.powersGained)
  if (events.gemsCollected.length) screen.tintExperience(Math.max(...events.gemsCollected))
  stage.react(events)
  if (battle.outcome !== 'undecided') meetTheEnd()
  else if (hasChestWaiting(battle) || battle.levelUpsWaiting > 0) resolveRewards()
}

const shapeMusic = (activeMusic: MusicPlayer, seconds: number) => {
  Object.assign(musicState, playStyle, {
    mood: phase === 'fighting' || phase === 'paused' ? battle.mood : null,
    realm: currentRealm(battle),
    stage: battle.stage,
    progress: realmProgress(battle),
    zone: currentZone(battle),
    approach: bossApproach(battle, player.position),
    bossHealth: bossHealthShare(battle)?.share ?? 1,
    weaponCount: ownedWeapons(battle.loadout).length,
    intensity: easeToward(musicState.intensity, crowdPressure(battle, player.position), 1.2, seconds),
    climb: battle.climb && { ...battle.climb, heardAtBar: battle.previousBar, isHeld: phase !== 'fighting' },
  })
  activeMusic.update()
}

const applySettings = ({ masterVolume, musicVolume, weaponVolume, effectsVolume, showTimer }: Settings) => {
  music?.setVolumes({ master: masterVolume, music: musicVolume, weapons: weaponVolume, effects: effectsVolume })
  screen.showTimer(showTimer)
}

const enterGame = async () => {
  if (isEntering) return
  isEntering = true
  try {
    let level: Level
    do {
      level = levelToRun()
      musicState.realm = level.realms[startIn(level).realmIndex]
      music ??= await startMusic(musicState, level.realms)
      await music.prepareFor(level.realms)
    } while (level !== levelToRun())
  } catch (error) {
    console.error(error)
    menus.reportFailure()
    isEntering = false
    return
  }
  applySettings(currentSettings())
  prepareRun()
  music.setOpenness('open')
  drawGame(performance.now(), 0)
  menus.close()
  await backdrop.dive()
  backdrop.leave()
  screen.enterGame()
  beginRun()
  isEntering = false
  if (import.meta.env.DEV) Object.assign(window, { beatwalker: { player, music, musicState, battle: () => battle, phase: () => phase, map: () => mapOf(battle) } })
}

const backdrop = createMenuBackdrop()
const menus = createMenus(document.body, { onPlay: enterGame, onHeroChange: backdrop.dressHero, onScreenChange: backdrop.lookAt, ...createMenuTones() })
onSettingsChange(applySettings)
applySettings(currentSettings())
screen.onAgain(() => {
  prepareRun()
  beginRun()
})
screen.onLeave(openMenu)

const openPack = () => {
  if (phase !== 'fighting') return
  pauseFight()
  screen.pack.open(battle, resumeFight)
}

document.getElementById('belongings')!.addEventListener('click', openPack)
addEventListener('keydown', (event) => {
  if (!screen.pack.isKey(event) || (phase !== 'fighting' && !screen.pack.isOpen())) return
  event.preventDefault()
  if (event.repeat) return
  if (screen.pack.isOpen()) screen.pack.close()
  else openPack()
})
addEventListener('keydown', (event) => {
  if (event.code === 'KeyM' && !event.repeat) music?.toggleMute()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) music?.freeze()
  else music?.unfreeze()
})

const barPositionAt = (time: number) => music?.barPosition() ?? (time / 1000) * silentBarsPerSecond

const drawGame = (time: number, seconds: number) =>
  stage.render({
    battle,
    player,
    barPosition: barPositionAt(time),
    intensity: musicState.intensity,
    progress: realmProgress(battle),
    style: playStyle,
    elapsed: time / 1000,
    seconds,
  })

let previousTime = performance.now()
const step = (time: number) => {
  requestAnimationFrame(step)
  const seconds = Math.min(longestStepSeconds, Math.max(0, time - previousTime) / 1000)
  previousTime = time
  brightenOnTheBeat(barPositionAt(time))
  if (music) {
    if (phase === 'fighting') fight(music, seconds)
    else waitOutPause(battle, music.barPosition())
    shapeMusic(music, seconds)
    screen.show(battle, player.position)
  }
  if (backdrop.isShown()) backdrop.render(time / 1000, seconds, barPositionAt(time))
  else drawGame(time, phase === 'paused' ? 0 : seconds)
}

openMenu()
requestAnimationFrame(step)
