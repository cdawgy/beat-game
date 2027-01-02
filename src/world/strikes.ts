import { enemies } from '../enemies/enemyList'
import { callBoss, turnBosses } from './bossCalls'
import { callStrikes, eliteStrength } from './callStrikes'
import { isCloseShave, rewardShave } from './closeShave'
import { damageGrowth, isMiniBoss, livingBosses, traits } from './creatures'
import { callersNow } from './enemies'
import { distanceBetween, type Point } from './maths'
import { callerInBar, stepsPerBar } from './rhythm'
import { kindAt, mapOf } from './mapOf'
import type { Battle, BattleEvents, Strike } from './state'
import { keepOnLand } from './walking'
import { twistOf } from './twists/twistList'
import { distanceOutside } from './strikeShapes'

const bodyRadius = 0.55
const shotSpeed = 21
const shotSeconds = 2
const lingerBars = 0.12
const dashSeconds = 0.32
const shareOfGap = 0.9

export const callAttacks = (battle: Battle, player: Point, from: number, to: number, events: BattleEvents) => {
  for (let step = Math.floor(from * stepsPerBar) + 1; step <= to * stepsPerBar; step++) {
    const bar = Math.floor(step / stepsPerBar)
    const calling = livingBosses(battle)
    const kind = callerInBar(bar, callersNow(battle, player), calling.length > 0)
    if (!kind) continue
    if (kind === 'boss' && step % stepsPerBar === 0 && twistOf(battle)?.mayCall?.(battle, bar) !== false) turnBosses(calling, bar, events)
    const note = battle.rhythms[kind]?.indexOf(step % stepsPerBar) ?? -1
    if (note < 0) continue
    const callBar = step / stepsPerBar
    if (twistOf(battle)?.mayCall?.(battle, callBar) === false) continue
    if (kind === 'boss') {
      if (!callBoss(battle, calling, player, note, bar, callBar)) continue
    } else {
      const { reach, strike, strikeAsMiniBoss = strike } = enemies[kind].call
      const ready = battle.enemies
        .filter((enemy) => enemy.kind === kind && !enemy.dash && enemy.rootedUntilBar <= callBar && distanceBetween(enemy.position, player) < reach)
        .sort((a, b) => Number(isMiniBoss(b)) - Number(isMiniBoss(a)) || distanceBetween(a.position, player) - distanceBetween(b.position, player))
        .slice(0, battle.realmIndex >= 3 ? 2 : 1)
      if (!ready.length) continue
      ready.forEach((enemy) => callStrikes(battle, enemy, (isMiniBoss(enemy) ? strikeAsMiniBoss : strike)(enemy, player), callBar))
    }
    const sound = kind === 'boss' ? kind : enemies[kind].call.sound
    events.cues.push({ voice: `${sound}Call`, bar: callBar, step: step % stepsPerBar })
    events.cues.push({ voice: `${sound}Answer`, bar: callBar + 1, step: step % stepsPerBar })
  }
}

export const isInside = (strike: Strike, player: Point) => {
  if (strike.shape === 'circle') return distanceBetween(strike.centre, player) < strike.width + bodyRadius * 0.4
  if (strike.shape === 'arc') return distanceOutside(strike, player) < bodyRadius * 0.4
  const offsetX = player.x - strike.centre.x
  const offsetZ = player.z - strike.centre.z
  const along = offsetX * strike.heading.x + offsetZ * strike.heading.z
  const across = Math.abs(offsetX * strike.heading.z - offsetZ * strike.heading.x)
  return along > 0 && along < strike.length && across < strike.width / 2 + bodyRadius * 0.4
}

const startsAtEndOf = ({ centre, heading, length }: Strike, { shape, centre: start }: Strike) => shape === 'line' && distanceBetween(start, { x: centre.x + heading.x * length, z: centre.z + heading.z * length }) < 0.5

const dashSecondsOf = (battle: Battle, dash: Strike, secondsPerBar: number) => {
  const { source, hitBar } = dash
  const later = battle.strikes.filter((strike) => strike.source === source && (strike.effect === 'dash' || startsAtEndOf(dash, strike)) && strike.hitBar > hitBar + 0.01).map((strike) => strike.hitBar)
  return Math.min(dashSeconds, (Math.min(...later) - hitBar) * secondsPerBar * shareOfGap)
}

export const landStrikes = (battle: Battle, player: Point, bar: number, seconds: number, secondsPerBar: number, events: BattleEvents) => {
  let damage = 0
  let isShaved = false
  const map = mapOf(battle)
  battle.strikes = battle.strikes.filter((strike) => (!strike.source || strike.source.health > 0) && bar < strike.hitBar + lingerBars)
  for (const strike of battle.strikes) {
    if (strike.hasLanded || bar < strike.hitBar) continue
    strike.hasLanded = true
    events.landed.push(strike)
    if (strike.effect === 'shot') battle.enemyShots.push({ position: { ...strike.centre }, heading: strike.heading, damage: strike.damage, secondsLeft: shotSeconds })
    else if (strike.effect === 'dash' && strike.source) {
      if (strike.source.attack) strike.source.position = { ...strike.centre }
      strike.source.dash = { heading: strike.heading, distanceLeft: strike.length, speed: strike.length / (strike.source.attack ? dashSecondsOf(battle, strike, secondsPerBar) : dashSeconds), width: strike.width }
    } else if (isInside(strike, player)) damage = Math.max(damage, strike.damage)
    if (!isInside(strike, player)) isShaved ||= isCloseShave(battle, strike, player)
    if (strike.effect === 'leap' && strike.source) {
      strike.source.position = { ...strike.centre }
      keepOnLand(map, strike.source.position, 1)
    }
  }
  if (isShaved && !damage) rewardShave(battle)
  for (const shot of battle.enemyShots) {
    shot.position.x += shot.heading.x * shotSpeed * seconds
    shot.position.z += shot.heading.z * shotSpeed * seconds
    shot.secondsLeft = kindAt(map, shot.position) === 'mountain' ? 0 : shot.secondsLeft - seconds
    if (shot.secondsLeft <= 0) continue
    if (distanceBetween(shot.position, player) > 0.45 + bodyRadius) continue
    shot.secondsLeft = 0
    damage = Math.max(damage, shot.damage)
  }
  battle.enemyShots = battle.enemyShots.filter((shot) => shot.secondsLeft > 0)
  const twist = twistOf(battle)
  for (const enemy of battle.enemies) {
    if (enemy.ride || twist?.mayTouch?.(battle, enemy) === false) continue
    const reach = traits[enemy.kind].radius * (isMiniBoss(enemy) ? 1.4 : 1) + (enemy.dash ? enemy.dash.width / 4 : 0) + bodyRadius
    if (distanceBetween(enemy.position, player) > reach) continue
    damage = Math.max(damage, traits[enemy.kind][enemy.dash ? 'strikeDamage' : 'touchDamage'] * damageGrowth(battle) * (enemy.isElite ? eliteStrength : 1))
  }
  return damage
}
