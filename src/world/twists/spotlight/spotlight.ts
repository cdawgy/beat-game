import { distanceBetween } from '../../maths'
import { mapOf } from '../../mapOf'
import { tickClock, waitClock, type ClockBeat } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import type { Battle } from '../../state'
import type { QuestTarget } from '../../quests/questTargets'
import { isBoss, livingBosses } from '../../creatures'
import { applaud, boo, neededClaps, playEncore, takeBow } from './applause'
import { dimAtQuarters, enterFight } from './fight'
import { isDark, isDimmed, isOver, isResting, lightsOf, litBy, moveShare, nearestLight } from './lights'
import { arenaPlace, firstPlace, nextPlace, strollOn } from './marks'
import { isOnWall, isSearching, keepWaiting } from './search'
import { cycle, movesOf, rulesOfBoss, rulesOfRealm } from './rules'
import { besideTheLight } from './spawn'
import { createState, spotlightOf, type SpotlightState } from './state'

const crowdInLight = 1.3
const farFromLight = 12
const lostDistance = 45
const edgeOfStage = 3

const stepOf = (bar: number, every: number) => ((bar % every) + every) % every

const callMove = ({ battle, player, events }: TwistMoment, state: SpotlightState, at: number) => {
  const isFight = battle.stage === 'fightingBoss'
  if (!isFight && rulesOfRealm(battle).stroll && distanceBetween(state.place.mark, player.position) <= lostDistance) return
  state.next = isFight ? arenaPlace(battle, livingBosses(battle)[0]?.position) : nextPlace(battle, state.place.mark, player.position)
  events.cues.push({ voice: 'spot', bar: at + 0.25, step: 4 })
}

const onBarLine = (moment: TwistMoment, state: SpotlightState, { at, bar }: ClockBeat) => {
  const { battle, events } = moment
  if (bar === 0 || isResting(battle)) return
  if (isSearching(state)) return boo(battle, state, events)
  const time = Math.round(at - (state.clock.start ?? 0))
  const { every, at: moveAt, lead, glide } = movesOf(battle)
  if (stepOf(time, every) === moveAt && state.next) Object.assign(state, { from: state.place, place: state.next, next: null, movedAt: time, moveBars: glide })
  if (stepOf(time + lead, every) === moveAt) callMove(moment, state, at)
  if (battle.stage === 'travelling') boo(battle, state, events)
}

const stroll = ({ battle, seconds }: TwistMoment, state: SpotlightState) => {
  const { stroll: pace } = rulesOfRealm(battle)
  if (!pace || battle.stage !== 'travelling' || isSearching(state) || moveShare(state) < 1) return
  strollOn(mapOf(battle), state.place, pace * seconds)
}

const advance = (moment: TwistMoment) => {
  const { battle, player } = moment
  const state = spotlightOf(battle)
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(moment, state)
  const { beats } = tickClock(state.clock, cycle, moment)
  if (battle.stage === 'bossDefeated') return void Object.assign(state, { lights: [], next: null, isHeroInside: false })
  if (!isResting(battle)) stroll(moment, state)
  beats.forEach((beat) => onBarLine(moment, state, beat))
  if (state.isFighting) dimAtQuarters(moment, state)
  state.lights = lightsOf(battle, state)
  playEncore(moment, state)
  const boss = state.isFighting && !rulesOfBoss(battle).fleesBoss ? livingBosses(battle)[0] : undefined
  state.isBossUnlit = Boolean(boss) && !litBy(state.lights, boss!.position).length
  if (isResting(battle)) {
    state.next = null
    state.isHeroInside = false
    state.isHeroOnStage = false
    return
  }
  state.isHeroInside = litBy(state.lights, player.position).length > 0
  state.isHeroOnStage = litBy(state.lights, player.position, edgeOfStage).length > 0
  if (state.isHeroInside) state.outsideSinceBar = state.clock.time
  if (battle.stage !== 'travelling') return
  takeBow(moment, state)
  keepWaiting(moment, state)
}

const isMoving = (state: SpotlightState) => state.next !== null || moveShare(state) < 1

const phaseHint = (battle: Battle, state: SpotlightState) => {
  const { radius, reach, stroll: pace } = rulesOfRealm(battle)
  const phase = state.clock.phase?.name
  if (phase === 'build' && !radius) return 'The light tightens'
  if (phase === 'build' && reach === undefined) return 'The gold light swings wider'
  return phase === 'drop' && pace ? 'The drop: stay with the light' : ''
}

const hintOf = (battle: Battle, state: SpotlightState) => {
  if (isDimmed(state)) return isDark(state) ? 'The light is out' : 'The light is going out'
  if (state.isBossUnlit) return 'Draw the boss into the light'
  if (isMoving(state)) return 'The light is moving on'
  if (battle.stage === 'travelling' && phaseHint(battle, state)) return phaseHint(battle, state)
  const real = state.lights.filter(({ isFalse }) => !isFalse)
  if (real.some(({ counts }) => !counts)) return 'Stand in the gold light'
  if (real.length > 2) return 'Three lights: trade between them'
  return real.length > 1 ? 'Two lights: trade between them' : 'Fight in the spotlight'
}

export const spotlight: Twist = {
  begin: (battle, map) => {
    const state = createState(firstPlace(battle, map))
    state.lights = lightsOf(battle, state)
    return state
  },
  advance,
  opensCell: (battle) => isOnWall(spotlightOf(battle)),
  damageShare: (battle, enemy) => {
    const state = spotlightOf(battle)
    if (isOver(battle, state)) return 1
    const isShut = isBoss(enemy) && !state.isHeroOnStage
    return litBy(state.lights, enemy.position).length && !isShut ? 1.6 : 0.7
  },
  spawnPressure: (battle) => (spotlightOf(battle).isHeroInside ? crowdInLight : 1),
  spawnPoint: (battle, player) => besideTheLight(battle, spotlightOf(battle), player),
  targets: (battle, player) => {
    if (isResting(battle)) return []
    const { lights, next } = spotlightOf(battle)
    const light = nearestLight(lights, player)
    const here: QuestTarget[] = light && distanceBetween(light.position, player) > farFromLight ? [{ position: { ...light.position }, kind: 'landmark' }] : []
    return next ? [...here, { position: { ...next.mark }, kind: 'nextMark' }] : here
  },
  tally: (battle) => `${Math.floor(spotlightOf(battle).applause)} of ${neededClaps(battle)} applause`,
  hint: (battle) => (isResting(battle) ? '' : hintOf(battle, spotlightOf(battle))),
  whenSlain: (battle, enemy, events) => {
    if (!isResting(battle)) applaud(battle, spotlightOf(battle), enemy, events)
  },
  whenHurt: (battle) => {
    spotlightOf(battle).hitThisStep = true
  },
  waitOut: (battle, bars) => waitClock(spotlightOf(battle).clock, bars),
}
