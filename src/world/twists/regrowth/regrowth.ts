import { isBoss, traits } from '../../creatures'
import { canHover } from '../../hovering'
import { kindAt, mapOf } from '../../mapOf'
import type { Point } from '../../maths'
import { currentRealm } from '../../progress'
import type { Battle } from '../../state'
import { wading } from '../../walking'
import { tickClock, waitClock, type Cycle } from '../phraseClock'
import type { Twist, TwistMoment } from '../twist'
import { bloomReadyFields } from './blooming'
import { creepOnBarLine } from './creep'
import { distanceToField, nearestFirst, shareOfPart, unbloomedParts } from './fields'
import { bossDamageShare, enterFight, floodsAtHalf, tendFight } from './fight'
import { rulesOfRealm } from './realmRules'
import { seedFromKill } from './seeding'
import { colours, patchAt } from './sheet'
import { ashSpawnPoint } from './spawn'
import { watchThinGround } from './thinGround'
import { createState, isGreen, regrowthOf, type RegrowthState } from './state'

export const cycle: Cycle = { bars: 32, phases: [{ name: 'rest', bar: 1, kind: 'quiet' }, { name: 'creep', bar: 9, kind: 'build' }, { name: 'bloom', bar: 17, kind: 'drop' }] }

const paceOnGreen = 1.15
const paceOnAsh = 0.9
const enemyPaceOnGreen = 0.8
const barsOfDryHint = 2
const secondsOfGreening = 4
const crowdNearFields = { reach: 25, pressure: 1.15 }

const isResting = (battle: Battle) => battle.stage === 'travelling' && battle.quest.isComplete

const advance = (moment: TwistMoment) => {
  const { battle, player, from, to } = moment
  const state = regrowthOf(battle)
  Object.assign(state.player, player.position)
  if (battle.stage === 'fightingBoss' && !state.isFighting) enterFight(moment, state)
  const { beats } = tickClock(state.clock, cycle, moment)
  if (battle.stage === 'bossDefeated') return void Object.assign(state, { marked: [], floodBar: null })
  if (battle.mood) battle.mood.blooms = state.fields.reduce((count, field) => count + Number(field.isBloomed), 0)
  if (state.isFighting) return tendFight(moment, state)
  if (isResting(battle)) return void (state.marked.length && (state.marked = []))
  if (Math.floor(to) > Math.floor(from)) bloomReadyFields(moment, state)
  const rules = rulesOfRealm(currentRealm(battle))
  for (const { bar, beat } of beats) if (beat === 1 && bar > 0 && !battle.quest.isComplete) creepOnBarLine(state, rules, bar, cycle.bars)
  watchThinGround(moment, state)
}

const paceOfHero = (battle: Battle, point: Point) => {
  const { patches, countable } = regrowthOf(battle)
  const patch = patchAt(point)
  if (patch < 0) return 1
  if (isGreen(patches, patch)) return !canHover(battle) && kindAt(mapOf(battle), point) === 'shallowWater' ? paceOnGreen / wading : paceOnGreen
  return patches[patch] === colours.ash && countable[patch] ? paceOnAsh : 1
}

const hintOf = (battle: Battle, state: RegrowthState) => {
  if (state.isFighting) return state.floodBar !== null ? 'The ash is coming for the floor' : 'Green floor hurts the boss more'
  if (isResting(battle)) return ''
  if (state.dryBar !== null && battle.previousBar < state.dryBar + barsOfDryHint) return 'No ash here: move to the ash'
  if (state.marked.length) return 'The ash is creeping back'
  return state.clock.phase?.kind === 'drop' ? 'The bloom: push out' : 'Fight on the dead field'
}

export const regrowth: Twist = {
  begin: createState,
  advance,
  paceAt: paceOfHero,
  enemyPaceAt: (battle, enemy) => (!traits[enemy.kind].flies && isGreen(regrowthOf(battle).patches, patchAt(enemy.position)) ? enemyPaceOnGreen : 1),
  spawnPoint: (battle, player) => ashSpawnPoint(battle, regrowthOf(battle), player),
  spawnPressure: (battle) => {
    const { fields, player } = regrowthOf(battle)
    return fields.some((field) => !field.isBloomed && distanceToField(field, player) <= crowdNearFields.reach) ? crowdNearFields.pressure : 1
  },
  damageShare: (battle, enemy) => (regrowthOf(battle).isFighting && isBoss(enemy) ? bossDamageShare(regrowthOf(battle)) : 1),
  whenSlain: (battle, enemy, events) => seedFromKill(battle, regrowthOf(battle), enemy, events),
  opensCell: (battle) => battle.previousBar < (regrowthOf(battle).thinGround?.openUntilBar ?? 0),
  secondsBeforeResult: (battle) => (battle.stage === 'bossDefeated' && floodsAtHalf[currentRealm(battle).boss] ? secondsOfGreening : 0),
  targets: (battle, player) => nearestFirst(unbloomedParts(regrowthOf(battle).fields), player).map((part) => ({ position: part.centre, kind: 'landmark' })),
  tally: (battle) => {
    const { fields, patches, player } = regrowthOf(battle)
    const field = nearestFirst(fields.filter((each) => !each.isBloomed), player)[0]
    if (!field) return `${fields.length} of ${fields.length} fields in bloom`
    const open = field.parts.filter((each) => !each.isBloomed)
    const stretch = field.parts.length > 1 ? `, part ${field.parts.length - open.length + 1} of ${field.parts.length}` : ''
    return `Field ${Math.min(fields.length, battle.quest.stepsDone + 1)} of ${fields.length}${stretch}: ${Math.floor(shareOfPart(nearestFirst(open, player)[0], patches) * 100)}% green`
  },
  hint: (battle) => hintOf(battle, regrowthOf(battle)),
  waitOut: (battle, bars) => {
    const state = regrowthOf(battle)
    waitClock(state.clock, bars)
    if (state.floodBar !== null) state.floodBar += bars
    if (state.dryBar !== null) state.dryBar += bars
    if (state.thinGround) state.thinGround.openUntilBar += bars
  },
}
