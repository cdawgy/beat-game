import { heroOf } from '../../heroes'
import { canHover } from '../../hovering'
import { kindAt, mapOf } from '../../mapOf'
import type { Point } from '../../maths'
import { currentRealm } from '../../progress'
import type { QuestTarget } from '../../quests/questTargets'
import type { RealmMap } from '../../realmMap'
import type { Battle } from '../../state'
import { onward } from '../../strikeShapes'
import { wading } from '../../walking'
import { waitClock, type ClockBeat } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { bendCalls } from './calls'
import { iceGain, paceOfEnemy, windOnEnemy } from './creatures'
import { arenaObstacles, breakStones, clearOfStones, enterFight } from './fight'
import { across, along, gateStoneRadius, lane, offset, planGale } from './plan'
import { rulesOfRealm } from './realmRules'
import { boostBars, boostRide, needOf, trackRide, tryGate } from './ride'
import { fromUpwind, sendPack } from './spawn'
import { createState, galeOf, type NorthernGaleState } from './state'
import { angleBetween, blow, blowing, windowAngle } from './wind'

const hoverGain = 1.33
const crowd = { calm: 1.15, gale: 0.8 }
const barsBetweenPacks = 4
const mostDrifters = 3
const hitGain = 1.5
const secondsOfThaw = 6
const still: Point = { x: 0, z: 0 }

const isResting = (battle: Battle) => battle.stage === 'travelling' && battle.quest.isComplete

const boost = ({ battle, player, events, to }: TwistMoment, state: NorthernGaleState) => {
  if (!state.isFighting || battle.stage !== 'fightingBoss' || state.ride < boostRide) return
  state.ride = 0
  state.boostUntil = state.clock.time + boostBars
  events.twist.push({ kind: 'boost', position: { ...player.position } })
  const beat = Math.ceil(to * 4) / 4
  events.cues.push({ voice: 'windBoost', bar: beat, step: Math.round(beat * 16) % 16 })
}

const onBarLine = ({ battle, player }: TwistMoment, state: NorthernGaleState, { bar, phase }: ClockBeat) => {
  if (!rulesOfRealm(currentRealm(battle)).extraPacks || state.isFighting || isResting(battle)) return
  if (phase.name === 'gale' && (bar - phase.bar) % barsBetweenPacks === 0) sendPack(battle, state, player.position, 'swarmling')
}

const before: Point = { x: 0, z: 0 }

const advance = (moment: TwistMoment) => {
  const { battle, player } = moment
  const state = galeOf(battle)
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(moment, state)
  const bars = blow(moment, state)
  if (battle.stage === 'bossDefeated') return void Object.assign(state, { strength: 0, message: null, boostUntil: 0, crackingUntil: 0 })
  if (battle.quest.isComplete && state.gate < state.gates.length) {
    state.gates.forEach((gate) => (gate.isOpen = true))
    state.gate = state.gates.length
  }
  Object.assign(before, state.last ?? player.position)
  trackRide(moment, state)
  tryGate(moment, state, before)
  bars.forEach((bar) => onBarLine(moment, state, bar))
  bendCalls(moment, state)
  if (state.isFighting) breakStones(moment, state)
  boost(moment, state)
  if (state.message && state.clock.time >= state.message.until) state.message = null
  if (!battle.quest.isComplete && !state.isFighting) battle.quest.progressInStep = Math.min(1, state.ride / needOf(battle.quest.stepsDone))
}

const groundOf = (battle: Battle, map: RealmMap) => {
  const state = galeOf(battle)
  const known = state.ground
  if (known && known.base === map && known.isFighting === state.isFighting && known.stones === state.stones) return known.map
  const gateStones = state.gates.flatMap(({ position, axis }) => [-1, 1].map((side) => ({ position: offset(position, axis, 0, side * lane.halfWidth), radius: gateStoneRadius, isLarge: true, turn: 0 })))
  const arena = state.isFighting ? arenaObstacles(map, state.stones) : []
  state.ground = { base: map, isFighting: state.isFighting, stones: state.stones, map: { ...map, obstacles: [...map.obstacles, ...gateStones, ...arena] } }
  return state.ground.map
}

const push = (battle: Battle, point: Point) => {
  const state = galeOf(battle)
  if (state.strength <= 0 || state.inLee) return still
  const ice = kindAt(mapOf(battle), point) === 'shallowWater' ? iceGain : 1
  const speed = rulesOfRealm(currentRealm(battle)).push * blowing(state) * ice * (heroOf(battle).hoverSeconds === null ? 1 : hoverGain)
  state.push.x = state.heading.x * speed
  state.push.z = state.heading.z * speed
  return state.push
}

const isUpwind = (state: NorthernGaleState, player: Point, need: number) => {
  const gate = state.gates[state.gate]
  return along(gate.position, gate.axis, player) < -need && Math.abs(across(gate.position, gate.axis, player)) < lane.halfWidth
}

const isShutToWind = (state: NorthernGaleState) => angleBetween(state.heading, state.gates[state.gate].axis) >= windowAngle

const isBoosted = (state: NorthernGaleState) => state.isFighting && state.boostUntil > 0 && state.clock.time < state.boostUntil

const fightHint = (state: NorthernGaleState) => {
  if (state.crackingUntil) return 'A stone is breaking'
  if (isBoosted(state)) return 'Struck by the wind: hit now'
  if (state.strength > 0) return `Ride the wind: ${Math.floor(Math.min(state.ride, boostRide))} of ${boostRide}`
  return state.clock.phase?.name === 'build' ? 'The gale is coming' : 'Get upwind of your foe'
}

const questHint = (battle: Battle, state: NorthernGaleState, player: Point | null) => {
  if (state.message) return state.message.text
  if (state.isTurning) return 'The wind is turning'
  const need = needOf(battle.quest.stepsDone)
  const gate = state.gates[state.gate]
  if (state.strength <= 0) return player && isUpwind(state, player, need) ? 'Wait for the next gale' : 'Get upwind of the gate'
  if (isShutToWind(state)) return 'Wait for the next gale'
  return !player || along(gate.position, gate.axis, player) < 0 ? 'Ride through the gate' : 'Get upwind of the gate'
}

export const northernGale: Twist = {
  begin: createState,
  advance,
  planMap: planGale,
  ground: groundOf,
  push,
  paceAt: (battle, point) => (!canHover(battle) && !heroOf(battle).seaLegs && kindAt(mapOf(battle), point) === 'shallowWater' ? 1 / wading : 1),
  enemyPaceAt: (battle, enemy) => paceOfEnemy(battle, galeOf(battle), enemy),
  enemyPush: (battle, enemy) => windOnEnemy(battle, galeOf(battle), enemy),
  spawnPressure: (battle) => (isResting(battle) ? 1 : galeOf(battle).strength > 0 ? crowd.gale : crowd.calm),
  spawnPoint: (battle, player) => (galeOf(battle).strength > 0 ? fromUpwind(battle, galeOf(battle), player) : null),
  mostAtOnce: (_, role) => (role === 'drifter' ? mostDrifters : null),
  summonPoint: (battle, boss) => {
    const { nextHeading } = galeOf(battle)
    return onward(boss, Math.atan2(-nextHeading.x, -nextHeading.z), 6)
  },
  damageShare: (battle) => {
    const state = galeOf(battle)
    return isBoosted(state) ? hitGain : 1
  },
  secondsBeforeResult: (battle) => (battle.outcome === 'victorious' ? secondsOfThaw : 0),
  opensCell: (battle) => galeOf(battle).openGales > 0,
  dropSpot: (battle, point) => clearOfStones(mapOf(battle), galeOf(battle), point),
  targets: (battle, player) => {
    const state = galeOf(battle)
    const gate = state.gates[state.gate]
    if (!gate || isResting(battle)) return []
    const isRideTime = state.strength > 0 && !isShutToWind(state) && along(gate.position, gate.axis, player) < 0
    const target: QuestTarget = { position: isRideTime ? { ...gate.position } : offset(gate.position, gate.axis, -lane.start), kind: 'landmark' }
    return [target]
  },
  tally: (battle) => {
    const state = galeOf(battle)
    const { length } = state.gates
    if (state.gate >= length) return `${length} of ${length} gates open`
    const need = needOf(battle.quest.stepsDone)
    return `Gate ${state.gate + 1} of ${length}: ride ${Math.floor(Math.min(state.ride, need))} of ${need}`
  },
  hint: (battle) => {
    const state = galeOf(battle)
    if (state.isFighting) return fightHint(state)
    if (isResting(battle) || !state.gates[state.gate]) return ''
    return questHint(battle, state, state.last)
  },
  whenHurt: (battle) => {
    galeOf(battle).rideWasClean = false
  },
  waitOut: (battle, bars) => waitClock(galeOf(battle).clock, bars),
}
