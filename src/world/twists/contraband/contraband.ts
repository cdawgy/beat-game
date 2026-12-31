import { distanceBetween } from '../../maths'
import { currentRealm } from '../../progress'
import { tickClock, waitClock, type ClockBeat } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { aheadOfPlayer } from './ahead'
import { cycleOf, fightHours, isAwaited, isLit, realmBurnBar, realmShowBar, stageOf } from './cycle'
import { deliver } from './deliver'
import { dropMissedNotes, enterFight, lightEdgeLamp, pocketSack } from './fight'
import { flightPush, isMagpie, takeBack, tendMagpies } from './magpies'
import { chooseLamps, pointAlong } from './places'
import { neededSongs, rulesOfRealm } from './realmRules'
import { crowdWith, damageWith, leastLoad, paceWith, sackSize } from './sack'
import { postSearchers } from './searchers'
import { gatherSongs, payForSlain, scatterSack } from './songs'
import { contrabandOf, createState, type ContrabandState } from './state'

const cartSpeed = 4
const dareReach = 14
const beatBars = 0.25
const quietStart = { until: 4, pressure: 0.8 }
const drop = { from: 21, until: 28, pressure: 1.2 }

const isResting = (battle: TwistMoment['battle']) => battle.stage === 'travelling' && battle.quest.isComplete

const soundHorn = ({ events }: TwistMoment, { isFighting }: ContrabandState, at: number, bar: number, beat: number) => {
  const calledAt = isFighting ? fightHours.callBar : realmShowBar
  if (beat === 4 && bar === calledAt - 1) events.cues.push({ voice: 'horn', bar: at + beatBars, step: 0 })
}

const showLamps = (moment: TwistMoment, state: ContrabandState) => {
  const { battle, player } = moment
  const rules = rulesOfRealm(currentRealm(battle))
  state.lamps = chooseLamps(battle, player.position, rules, state.lastLandmarks, realmShowBar, realmBurnBar)
  state.lastLandmarks = state.lamps.slice(-1).map(({ landmark }) => landmark)
  if (rules.isGuarded) postSearchers(moment, state, state.lamps[0])
}

const onBeat = (moment: TwistMoment, state: ContrabandState, { at, bar, beat }: ClockBeat) => {
  const { battle, player, events } = moment
  if (bar === 0 || isResting(battle)) return
  soundHorn(moment, state, at, bar, beat)
  if (beat === 1 && bar === 1) {
    state.lamps = []
    if (state.isFighting) lightEdgeLamp(battle, state)
  }
  if (beat === 1 && bar === realmShowBar && !state.isFighting) showLamps(moment, state)
  for (const lamp of [...state.lamps]) {
    if (beat === 1 && bar === lamp.outBar) {
      events.twist.push({ kind: 'out', position: { ...lamp.position } })
      if (!lamp.wasEntered && state.sack >= sackSize && distanceBetween(player.position, lamp.position) <= dareReach) state.isDared = true
    }
    if (isLit(lamp, bar) && distanceBetween(player.position, lamp.position) <= lamp.radius) deliver(moment, state, lamp)
  }
}

const tendLamps = (moment: TwistMoment, state: ContrabandState) => {
  const { player, seconds } = moment
  for (const lamp of state.lamps) {
    const stage = stageOf(lamp, state.clock.bar)
    if (stage === 'burning' && lamp.path.length > 1) {
      lamp.travelled += cartSpeed * seconds
      lamp.position = pointAlong(lamp.path, lamp.travelled)
    }
    if (stage === 'burning' && distanceBetween(player.position, lamp.position) <= lamp.radius) lamp.wasEntered = true
  }
}

const rest = (state: ContrabandState) => Object.assign(state, { sack: 0, owed: 0, songs: [], lamps: [], thieves: [], searchers: [], isDared: false })

const advance = (moment: TwistMoment) => {
  const { battle, player, to, events } = moment
  const state = contrabandOf(battle)
  state.toll = 0
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(state)
  const { beats } = tickClock(state.clock, cycleOf(battle), moment)
  if (battle.stage === 'bossDefeated') return void rest(state)
  beats.forEach((beat) => onBeat(moment, state, beat))
  tendLamps(moment, state)
  gatherSongs(state, player.position, to, events)
  if (state.isFighting) dropMissedNotes(moment, state)
  tendMagpies(moment, state)
  if (state.sack < sackSize) state.isDared = false
}

const hintOfSong = (state: ContrabandState) => {
  const stages = state.lamps.map((lamp) => stageOf(lamp, state.clock.bar))
  const least = state.isFighting ? leastLoad.boss : leastLoad.realm
  if (state.lamps.some((lamp) => isLit(lamp, state.clock.bar))) {
    if (state.sack < least) return `The lamp wants ${least} songs`
    return !state.isFighting && state.sack >= sackSize ? 'Deliver: a full sack counts double' : 'Deliver the songs'
  }
  if (stages.includes('called')) return 'The lamp will burn there'
  return stages.includes('dying') || (!state.isFighting && state.clock.bar >= realmShowBar + 8) ? 'The lamp is out' : state.isFighting ? 'Fill your sack' : `Fill your sack: ${sackSize} songs count double`
}

export const contraband: Twist = {
  begin: () => createState(),
  advance,
  paceAt: (battle) => paceWith(contrabandOf(battle).sack),
  damageShare: (battle) => damageWith(contrabandOf(battle).sack),
  spawnPressure: (battle) => {
    const { sack, clock } = contrabandOf(battle)
    const swing = clock.bar >= 1 && clock.bar <= quietStart.until ? quietStart.pressure : clock.bar >= drop.from && clock.bar <= drop.until ? drop.pressure : 1
    return crowdWith(sack) * swing
  },
  spawnPoint: (battle, player) => aheadOfPlayer(battle, contrabandOf(battle), player),
  mayTouch: (_, enemy) => !isMagpie(enemy),
  opensCell: (battle) => contrabandOf(battle).isDared,
  toll: (battle) => contrabandOf(battle).toll,
  enemyPush: (battle, enemy) => flightPush(contrabandOf(battle), enemy),
  targets: (battle) => {
    const { lamps, clock } = contrabandOf(battle)
    return lamps.filter((lamp) => isAwaited(lamp, clock.bar)).map(({ position }) => ({ position, kind: 'landmark' }))
  },
  tally: (battle) => `${contrabandOf(battle).stepDelivered} of ${neededSongs(rulesOfRealm(currentRealm(battle)), battle.quest.stepsDone)} songs delivered`,
  hint: (battle) => (isResting(battle) ? '' : hintOfSong(contrabandOf(battle))),
  whenSlain: (battle, enemy) => {
    const state = contrabandOf(battle)
    if (isResting(battle)) return
    takeBack({ battle }, state, enemy)
    payForSlain(battle, state, enemy)
  },
  whenHurt: (battle, player, events, damage) => {
    const state = contrabandOf(battle)
    if (battle.stage === 'fightingBoss' && pocketSack(battle, state, player, damage, events)) return
    scatterSack(battle, state, player, events)
  },
  waitOut: (battle, bars) => {
    const state = contrabandOf(battle)
    waitClock(state.clock, bars)
    state.songs.forEach((song) => Object.assign(song, { bornBar: song.bornBar + bars, readyBar: song.readyBar + bars, fadesBar: song.fadesBar + bars }))
    state.thieves.forEach((thief) => (thief.untilBar += bars))
    state.bitesReadyAt = new WeakMap()
  },
}
