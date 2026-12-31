import { mapOf, roomAt } from '../../mapOf'
import { distanceBetween, type Point } from '../../maths'
import { currentRealm } from '../../progress'
import { bearing, onward } from '../../strikeShapes'
import type { Battle } from '../../state'
import { tickClock, waitClock, type ClockBeat, type Cycle } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { callStare, cutByAttacks, markDancers } from './attacks'
import { enterFight, tendSilence } from './fight'
import { followTheHero, turnToStone } from './line'
import { rulesOfRealm } from './realmRules'
import { brush, closeRing, soundAhead, strikeRing } from './ring'
import { nearestStatue, seedStatues, topUpStatues, touchStatues, wakeTouched } from './statues'
import { createState, ringDanceOf, type RingDanceState } from './state'
import { groundWithStones } from './stones'

export const cycle: Cycle = { bars: 32, phases: [{ name: 'gather', bar: 1, kind: 'quiet' }, { name: 'wind', bar: 9, kind: 'build' }, { name: 'parade', bar: 17, kind: 'drop' }] }

const crowd = { usual: 1.1, drop: 1.25 }
const brushDamage = { base: 4, perRealm: 2 }
const nearStone = 14
const tiringNotice = 2
const shortShownBars = 1.5
const silenceReach = 25
const barsCracked = 16
const chestRoom = 0.7

const isResting = (battle: Battle) => battle.stage === 'travelling' && battle.quest.isComplete

const tire = (moment: TwistMoment, state: RingDanceState) => {
  const { wildBars } = rulesOfRealm(currentRealm(moment.battle))
  if (!wildBars) return
  if (!state.line.length) return void (state.barsWithoutRing = 0)
  state.barsWithoutRing += 1
  if (state.barsWithoutRing === wildBars - tiringNotice) soundAhead(moment, 'silence', Math.ceil(moment.to * 4) / 4)
  if (state.barsWithoutRing < wildBars) return
  state.barsWithoutRing = 0
  turnToStone(state, new Set(state.line), moment.events)
}

const onBeat = (moment: TwistMoment, state: RingDanceState, beat: ClockBeat) => {
  strikeRing(moment, state, beat.phase.kind === 'drop')
  wakeTouched(state, moment.events)
  if (beat.bar === 0) return
  if (beat.beat === 1) {
    tire(moment, state)
    topUpStatues(moment.battle, state, moment.player.position, beat.bar)
  }
  if (!state.isFighting) callStare(moment, state, beat)
}

const strikeWithTheLine = (moment: TwistMoment, state: RingDanceState) => {
  const kind = state.clock.phase?.kind
  const halfBeats = Math.floor(state.clock.time * 8)
  const isNew = halfBeats > state.halfBeats
  state.halfBeats = halfBeats
  if (!isNew || state.clock.time < 0 || kind === 'quiet' || (kind === 'build' && halfBeats % 2 !== 0)) return
  const { strength } = rulesOfRealm(currentRealm(moment.battle))
  brush(moment, state, (brushDamage.base + brushDamage.perRealm * (moment.battle.realmIndex + 1)) * strength)
}

const letGo = (state: RingDanceState) => {
  state.freed.push(...state.line)
  Object.assign(state, { line: [], closing: null, short: null, lit: -1, silenceAt: null, stareAt: null })
}

const advance = (moment: TwistMoment) => {
  const { battle, player, from, to } = moment
  const state = ringDanceOf(battle)
  state.now += to - from
  if (battle.stage === 'fightingBoss' && !state.isFighting) {
    enterFight(moment, state)
    state.halfBeats = 0
  }
  const { beats } = tickClock(state.clock, cycle, moment)
  if (battle.stage === 'bossDefeated') return letGo(state)
  if (!state.isSeeded) seedStatues(battle, state, player.position)
  if (state.stareAt !== null && state.now >= state.stareAt) state.stareAt = null
  followTheHero(moment, state)
  if (touchStatues(state, player.position, state.clock.phase?.kind === 'quiet')) soundAhead(moment, 'wake', Math.ceil(to * 4) / 4)
  for (const beat of beats) onBeat(moment, state, beat)
  closeRing(moment, state)
  strikeWithTheLine(moment, state)
  if (state.isFighting) tendSilence(moment, state)
  markDancers(moment, state)
  cutByAttacks(moment, state)
}

export const nextStone = ({ stones }: RingDanceState) => stones.find(({ isSinging }) => !isSinging)

const wordOfPhase = { quiet: 'Quiet', build: 'Strike', drop: 'Drop', hush: 'Hush' }

const warningOf = (battle: Battle, state: RingDanceState) => {
  if (state.silenceAt !== null) return 'The King calls for silence'
  if (state.stareAt !== null) return 'Keep the line out of the stare'
  const { wildBars } = rulesOfRealm(currentRealm(battle))
  if (wildBars && state.barsWithoutRing >= wildBars - tiringNotice) return 'The dancers tire: close a ring'
}

const taskOf = (state: RingDanceState) => {
  if (state.isFighting) return state.line.length < 5 ? 'wake the dancers' : 'close the ring round your foe'
  if (state.short && state.now - state.short.at < shortShownBars) {
    const dancers = `${state.short.by} more dancer${state.short.by === 1 ? '' : 's'}`
    return state.short.isLine ? `${dancers} for this stone` : `take ${dancers} round this stone`
  }
  const stone = nextStone(state)
  if (!stone || state.line.length < stone.need) return 'wake the dancers'
  const isNear = state.stones.some((each) => !each.isSinging && state.line.some(({ position }) => distanceBetween(each.position, position) < nearStone))
  return isNear ? 'close the ring' : 'lead them round the stone'
}

const hintOf = (battle: Battle, state: RingDanceState) => {
  const warning = warningOf(battle, state)
  if (warning) return warning
  if (!state.isFighting && isResting(battle)) return ''
  return `${wordOfPhase[state.clock.phase?.kind ?? 'quiet']}: ${taskOf(state)}`
}

const isWallCracked = ({ captive, twist }: Battle) => {
  const { now, wholeLineLostAt: lost } = twist as RingDanceState
  return !!captive && !!lost && now - lost.at < barsCracked && distanceBetween(lost.position, captive.cell.wall) <= silenceReach
}

const chestSpot = (battle: Battle, point: Point) => {
  const map = mapOf(battle)
  const spot = { ...point }
  const towards = bearing(point, map.arena.position)
  for (let step = 0; step < 80 && roomAt(map, spot) < chestRoom; step++) Object.assign(spot, onward(spot, towards, 0.5))
  return spot
}

export const ringDance: Twist = {
  begin: createState,
  advance,
  ground: (battle, map) => groundWithStones(battle, ringDanceOf(battle), map),
  spawnPressure: (battle) => (isResting(battle) ? 1 : ringDanceOf(battle).clock.phase?.kind === 'drop' ? crowd.drop : crowd.usual),
  mayCall: (battle, callBar) => {
    const state = ringDanceOf(battle)
    if (state.now < state.stoppedUntil) return false
    return state.stareAt === null || !battle.strikes.some((strike) => !strike.hasLanded && strike.source && strike.callBar !== callBar)
  },
  targets: (battle, player) => {
    const state = ringDanceOf(battle)
    if (isResting(battle)) return []
    const silent = state.stones.filter(({ isSinging }) => !isSinging).sort((a, b) => distanceBetween(a.position, player) - distanceBetween(b.position, player))
    if (!silent.length) return []
    const statue = state.line.length < silent[0].need ? nearestStatue(state.statues, player) : null
    return [{ position: { ...(statue ?? silent[0]).position }, kind: 'landmark' }]
  },
  tally: (battle) => {
    const state = ringDanceOf(battle)
    const stone = nextStone(state)
    if (!stone) return `${state.stones.length} of ${state.stones.length} stones sing`
    const missing = stone.need - state.line.length
    const ask = missing > 0 ? `${missing} more dancer${missing === 1 ? '' : 's'}` : 'close the ring'
    return `Stone ${battle.quest.stepsDone + 1} of ${state.stones.length}: ${ask}`
  },
  hint: (battle) => hintOf(battle, ringDanceOf(battle)),
  opensCell: isWallCracked,
  dropSpot: chestSpot,
  waitOut: (battle, bars) => waitClock(ringDanceOf(battle).clock, bars),
}
