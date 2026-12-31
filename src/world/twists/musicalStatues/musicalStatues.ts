import { sealedMapOf } from '../../mapOf'
import { currentRealm } from '../../progress'
import { isBoss } from '../../creatures'
import { tickClock, waitClock, type ClockBeat } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { rulesOfBoss } from './bossRules'
import { enterFight, fightBarLine, soundSpotCall, stopBeams } from './fight'
import { planHedges } from './hedgePlans'
import { crownsNeeded, endHush, hushBeat, startHush } from './hush'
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

const rest = (state: MusicalStatuesState) => Object.assign(state, { isHushed: false, lanternHall: null, coming: null, walls: noWalls, spots: [] })

const advance = (moment: TwistMoment) => {
  const { battle } = moment
  const state = statuesOf(battle)
  state.toll = 0
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(moment, state)
  const { beats } = tickClock(state.clock, songOf(battle), moment)
  if (battle.stage === 'bossDefeated') return void rest(state)
  beats.forEach((beat) => onBeat(moment, state, beat))
  if (state.isHushed) battle.spawnsOwed = 0
  if (state.isFighting) stopBeams(battle, state.walls)
  else playFalseStop(moment, state)
}

const hints: Record<string, string> = { dance: 'Dance', crown: 'Find the crown lantern', lastCall: 'Choose where to stop', hush: 'Do not move' }

export const musicalStatues: Twist = {
  begin: (battle, map) => createState(planHedges(map, battle.captive?.cell)),
  advance,
  ground: (battle, map) => {
    const { walls } = statuesOf(battle)
    return walls.length ? walledMap(map, walls) : map
  },
  enemyPaceAt: (battle) => (statuesOf(battle).isHushed ? 0 : 1),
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
  damageShare: (battle, enemy) => (statuesOf(battle).isHushed && isBoss(enemy) ? (rulesOfBoss(enemy.kind).damageShareInHush ?? 1) : 1),
  targets: (battle) => {
    const { lanternHall } = statuesOf(battle)
    return lanternHall ? [{ position: lanternHall, kind: 'landmark' }] : []
  },
  tally: (battle) => {
    const needed = crownsNeeded(battle)
    return `${statuesOf(battle).stepCrowns} of ${needed} ${needed === 1 ? 'crown' : 'crowns'}`
  },
  hint: (battle) => {
    const { clock } = statuesOf(battle)
    const isWarned = clock.phase?.kind !== 'hush' && battle.mood?.next === 'hush' && battle.mood.barsLeft <= 1
    if (isWarned) return hints.lastCall
    const name = clock.phase?.name ?? 'dance'
    const hasNoCrown = battle.stage === 'fightingBoss' || battle.quest.isComplete
    return hasNoCrown && (name === 'dance' || name === 'crown') ? '' : hints[name]
  },
  waitOut: (battle, bars) => {
    const state = statuesOf(battle)
    waitClock(state.clock, bars)
    state.hushStartBar += bars
  },
}
