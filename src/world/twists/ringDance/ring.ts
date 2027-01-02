import { isBoss, isMiniBoss } from '../../creatures'
import { bodyOf, strike } from '../../combat'
import { distanceBetween, type Point } from '../../maths'
import { stepsPerBar } from '../../rhythm'
import { finishStep } from '../../quests/questStep'
import type { Enemy } from '../../state'
import type { TwistVoice } from '../../../music/twistVoices'
import type { TwistMoment } from '../twist'
import { isQuestOpen } from '../questOpen'
import { closingSize, isCaughtBy, isWithin, loopOf } from './loop'
import { sizeStones } from './stones'
import type { Ring, RingDanceState } from './state'

export const touchReach = 2.4
const litReach = 5
export const barsBetweenRings = 2
export const ringReach = 6
const barsBetweenBossRings = 8
const bossShare = 0.05
const barsStopped = 1
const baseDamage = 30
const damagePerDancer = 8
const dropStrength = 1.5
const miniBossStrength = 2
const push = 6
const grandKills = 8

export const soundAhead = ({ events }: TwistMoment, voice: TwistVoice, bar: number) =>
  events.cues.push({ voice, bar, step: ((Math.round(bar * stepsPerBar) % stepsPerBar) + stepsPerBar) % stepsPerBar })

const stoneTooMany = ({ battle }: TwistMoment, { stones }: RingDanceState, points: Point[], size: number) =>
  isQuestOpen(battle) ? stones.find((stone) => !stone.isSinging && size < stone.need && isWithin(points, stone.position)) : undefined

export const closeRing = (moment: TwistMoment, state: RingDanceState) => {
  const hero = moment.player.position
  const isResting = state.closing !== null || state.now - state.lastRingAt < barsBetweenRings
  const near = isResting ? 0 : closingSize(hero, state.line, litReach)
  state.lit = -1
  if (!near) return
  const size = closingSize(hero, state.line, touchReach)
  if (!size) {
    state.lit = near - 1
    return
  }
  const points = loopOf(hero, state.line, size)
  const stone = stoneTooMany(moment, state, points, size)
  if (stone) {
    const isLine = state.line.length < stone.need
    state.short = { by: stone.need - (isLine ? state.line.length : size), isLine, at: state.now }
    return
  }
  state.short = null
  state.closing = { points, size }
  state.lastRingAt = state.now
  state.barsWithoutRing = 0
  soundAhead(moment, 'ring', Math.ceil(moment.to * 4) / 4)
}

const ringBoss = ({ battle, to, events }: TwistMoment, state: RingDanceState, boss: Enemy) => {
  if (state.now - state.lastBossRingAt < barsBetweenBossRings) return false
  state.lastBossRingAt = state.now
  state.stoppedUntil = state.now + barsStopped
  const damage = boss.fullHealth * bossShare
  boss.health -= damage
  boss.secondsFlashing = 0.3
  boss.rootedUntilBar = to + barsStopped
  Object.assign(boss, { dash: null, attack: undefined, ride: undefined, isAloft: false })
  battle.strikes = battle.strikes.filter(({ source, hasLanded }) => hasLanded || source !== boss)
  events.hits.push({ position: { ...boss.position }, damage, isCritical: true })
  events.twist.push({ kind: 'stopped', position: { ...boss.position } })
  return true
}

const singStone = (moment: TwistMoment, state: RingDanceState, { points, size }: Ring) => {
  const { battle, events } = moment
  if (battle.stage !== 'travelling' || battle.quest.isComplete) return
  const index = state.stones.findIndex((stone) => !stone.isSinging && size >= stone.need && isWithin(points, stone.position))
  if (index < 0) return
  state.stones[index].isSinging = true
  const stayed = state.line.splice(0, size)
  state.revellers.push(...stayed.map(({ look }, place) => ({ stone: index, angle: (place / stayed.length) * Math.PI * 2, look })))
  if (state.line[0]) state.line[0].footprints.length = 0
  events.twist.push({ kind: 'sang', position: { ...state.stones[index].position } })
  soundAhead(moment, 'sing', Math.ceil(moment.to * 4) / 4)
  finishStep(moment, index)
  sizeStones(battle, state)
}

export const strikeRing = (moment: TwistMoment, state: RingDanceState, isDrop: boolean) => {
  const ring = state.closing
  if (!ring) return
  const { battle, player, events } = moment
  const { points, size } = ring
  const damage = (baseDamage + damagePerDancer * size) * (isDrop ? dropStrength : 1)
  let kills = 0
  for (const enemy of battle.enemies) {
    if (enemy.health <= 0 || !isCaughtBy(points, enemy.position, ringReach)) continue
    if (isBoss(enemy) && isWithin(points, enemy.position) && ringBoss(moment, state, enemy)) continue
    strike(battle, enemy, player.position, damage * (isMiniBoss(enemy) ? miniBossStrength : 1), push, events)
    if (enemy.health <= 0) kills += 1
  }
  state.lastRing = { size, kills }
  if (kills >= grandKills && !battle.feats.includes('grandRing')) battle.feats.push('grandRing')
  state.struck = { ...ring, at: state.now }
  state.closing = null
  events.twist.push({ kind: 'ring', position: { ...points[0] }, value: size })
  singStone(moment, state, ring)
}

export const brush = ({ battle, events }: TwistMoment, { line }: RingDanceState, damage: number) => {
  if (!line.length) return
  for (const enemy of battle.enemies) {
    if (enemy.health <= 0) continue
    const reach = 1.5 + bodyOf(enemy)
    let touching = 0
    let from = line[0].position
    for (const { position } of line) {
      if (distanceBetween(position, enemy.position) >= reach) continue
      touching += 1
      from = position
    }
    if (touching) strike(battle, enemy, from, damage * touching, 0, events)
  }
}
