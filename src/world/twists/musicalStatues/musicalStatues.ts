import { sealedMapOf } from '../../mapOf'
import { currentRealm } from '../../progress'
import { isBoss } from '../../creatures'
import type { Battle } from '../../state'
import { tickClock, waitClock, type ClockBeat } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { rulesOfBoss } from './bossRules'
import { enterFight, fightBarLine, soundSpotCall, stopBeams } from './fight'
import { planHedges } from './hedgePlans'
import { endHush, hushBeat, startHush } from './hush'
import type { MusicPart } from './objectives/objective'
import { objectiveOf } from './objectives/objectiveList'
import { rulesOfRealm } from './realmRules'
import { isBellAt, isHushNear, songOf } from './song'
import { createState, noWalls, statuesOf, type MusicalStatuesState } from './state'
import { travelBarLine } from './travel'
import { reachableInArena, walledMap } from './walls'

const falseStopFrom = 0.75

const ringBell = ({ battle, events }: TwistMoment, { clock }: MusicalStatuesState, { at }: ClockBeat) => {
  const nextBarLine = at + 0.25
  if (clock.start !== null && isBellAt(battle, clock, Math.round(nextBarLine - clock.start))) events.cues.push({ voice: 'bell', bar: nextBarLine, step: 0 })
}

const onBeat = (moment: TwistMoment, state: MusicalStatuesState, beat: ClockBeat) => {
  if (beat.bar === 0) return
  const isHush = beat.phase.kind === 'hush'
  if (beat.beat === 1) {
    if (state.isHushed && !isHush) endHush(moment, state)
    if (isHush && !state.isHushed) startHush(moment, state, beat)
    if (state.isFighting) fightBarLine(moment, state, beat)
    else if (!isHush) travelBarLine(moment, state, beat)
  }
  if (isHush && state.isHushed) hushBeat(moment, state, beat)
  if (beat.beat !== 4) return
  ringBell(moment, state, beat)
  if (state.isFighting) soundSpotCall(moment, beat)
}

const playFalseStop = ({ battle }: TwistMoment, { clock }: MusicalStatuesState) => {
  const { falseStopBar } = rulesOfRealm(currentRealm(battle))
  const through = clock.time - Math.floor(clock.time)
  if (clock.bar !== falseStopBar || through < falseStopFrom) return
  battle.mood = { kind: 'hush', progress: 0, barsLeft: 1 - through, next: 'drop', nextBars: 1 }
}

const rest = (state: MusicalStatuesState) => Object.assign(state, { isHushed: false, coming: null, walls: noWalls, spots: [] })

const advance = (moment: TwistMoment) => {
  const { battle } = moment
  const state = statuesOf(battle)
  state.toll = 0
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(moment, state)
  if (battle.stage === 'travelling') state.objective ??= objectiveOf(battle).begin(battle, moment.player)
  const { beats } = tickClock(state.clock, songOf(battle), moment)
  if (battle.stage === 'bossDefeated') return void rest(state)
  beats.forEach((beat) => onBeat(moment, state, beat))
  if (state.isHushed) battle.spawnsOwed = 0
  if (state.isFighting) stopBeams(battle, state.walls)
  else {
    objectiveOf(battle).advance?.(moment)
    playFalseStop(moment, state)
  }
}

const hintsOfMusic: Record<MusicPart, string> = { dance: '', lastCall: 'Choose where to stop', hush: 'Do not move' }

const musicNow = (battle: Battle): MusicPart => {
  const { clock } = statuesOf(battle)
  const isWarned = clock.phase?.kind !== 'hush' && battle.mood?.next === 'hush' && battle.mood.barsLeft <= 1
  return isWarned ? 'lastCall' : ((clock.phase?.name ?? 'dance') as MusicPart)
}

const isSearching = (battle: Battle) => battle.stage === 'travelling' && !battle.quest.isComplete && Boolean(statuesOf(battle).objective)

export const musicalStatues: Twist = {
  begin: (battle, map) => createState(planHedges(map, battle.captive?.cell)),
  advance,
  ground: (battle, map) => {
    const { walls } = statuesOf(battle)
    return walls.length ? walledMap(map, walls) : map
  },
  enemyPaceAt(battle, enemy) {
    if (statuesOf(battle).isHushed) return 0
    return isSearching(battle) ? (objectiveOf(battle).enemyPace?.(battle, enemy) ?? 1) : 1
  },
  enemyPush: (battle, enemy) => (isSearching(battle) ? (objectiveOf(battle).enemyPush?.(battle, enemy) ?? null) : null),
  mayCall: (battle, callBar) => !isHushNear(battle, statuesOf(battle).clock, callBar),
  mayTouch: (battle) => !statuesOf(battle).isHushed,
  toll: (battle) => statuesOf(battle).toll,
  opensCell: (battle) => statuesOf(battle).openSongs > 0,
  holdsStill: (battle) => statuesOf(battle).isHushed,
  dropSpot: (battle, point) => reachableInArena(sealedMapOf(battle), point),
  silentBarsAfterVictory: (battle) => rulesOfRealm(currentRealm(battle)).silentBarsAfterVictory ?? 0,
  spawnPressure: (battle) => {
    const { clock, isHushed } = statuesOf(battle)
    if (isHushed) return 0
    return clock.phase?.name === 'lastCall' ? 0.7 : 1.1
  },
  damageShare(battle, enemy) {
    if (isBoss(enemy)) return statuesOf(battle).isHushed ? (rulesOfBoss(enemy.kind).damageShareInHush ?? 1) : 1
    return isSearching(battle) ? (objectiveOf(battle).damageShare?.(battle, enemy) ?? 1) : 1
  },
  targets: (battle) => (isSearching(battle) ? objectiveOf(battle).targets(battle) : []),
  keepsHintInView: true,
  tally: (battle) => (isSearching(battle) ? objectiveOf(battle).tally(battle) : ''),
  hint(battle) {
    const music = musicNow(battle)
    return isSearching(battle) ? objectiveOf(battle).hint(battle, music) : hintsOfMusic[music]
  },
  waitOut: (battle, bars) => {
    const state = statuesOf(battle)
    waitClock(state.clock, bars)
    state.hushStartBar += bars
    if (state.objective) objectiveOf(battle).waitOut?.(battle, bars)
  },
}
