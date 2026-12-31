import { bosses } from '../bosses/bossList'
import type { Boss } from '../bosses/boss'
import { enemies } from '../enemies/enemyList'
import { isCloseShave, rewardShave } from './closeShave'
import { createEnemy, damageGrowth, isMiniBoss, livingBosses, traits } from './creatures'
import { callersNow, raisePack } from './enemies'
import { distanceBetween, type Point } from './maths'
import { callerInBar, stepsPerBar } from './rhythm'
import { threatMinutes } from './progress'
import { kindAt, mapOf } from './mapOf'
import type { Battle, BattleEvents, Enemy, Strike } from './state'
import { keepOnLand } from './walking'
import { twistOf } from './twists/twistList'
import { nearby, type Shape } from './strikeShapes'

const bodyRadius = 0.55
const shotSpeed = 21
const shotSeconds = 2
const lingerBars = 0.12
const eliteStrength = 1.3

const callStrikes = (battle: Battle, source: Enemy, shapes: Shape[], callBar: number) => {
  source.rootedUntilBar = callBar + 1
  const damage = traits[source.kind].strikeDamage * damageGrowth(battle) * (source.isElite ? eliteStrength : 1)
  shapes.forEach((shape) => battle.strikes.push({ ...shape, damage, kind: source.kind, source, callBar, hitBar: callBar + 1, hasLanded: false }))
}

export const callAttacks = (battle: Battle, player: Point, from: number, to: number, events: BattleEvents) => {
  for (let step = Math.floor(from * stepsPerBar) + 1; step <= to * stepsPerBar; step++) {
    const bar = Math.floor(step / stepsPerBar)
    const calling = livingBosses(battle)
    const kind = callerInBar(bar, callersNow(battle, player), calling.length > 0)
    if (!kind) continue
    const note = battle.rhythms[kind]?.indexOf(step % stepsPerBar) ?? -1
    if (note < 0) continue
    const callBar = step / stepsPerBar
    if (twistOf(battle)?.mayCall?.(battle, callBar) === false) continue
    if (kind === 'boss') {
      const boss = calling[note % calling.length]
      const { phrases, belowHalf = [], guards, summons }: Boss = bosses[boss.kind]
      if (note === 0) boss.isBelowHalf = boss.health <= boss.fullHealth / 2
      const round = boss.isBelowHalf ? [...phrases, ...belowHalf] : phrases
      const phrase = round[Math.floor(bar / 2) % round.length]
      const shapes = phrase(boss, player, note, battle.rhythms.boss.length)
      callStrikes(battle, boss, shapes, callBar)
      const summoned = shapes.length ? summons?.find((summon) => summon.phrase === phrase) : undefined
      if (summoned) raisePack(battle, summoned.kind, twistOf(battle)?.summonPoint?.(battle, boss.position) ?? summoned.at(boss.position, player))
      if (guards && note === 0) {
        for (let guard = 0; guard < guards.count; guard++) battle.enemies.push(createEnemy(guards.kind, nearby(boss.position, 4), threatMinutes(battle)))
      }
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
  const offsetX = player.x - strike.centre.x
  const offsetZ = player.z - strike.centre.z
  const along = offsetX * strike.heading.x + offsetZ * strike.heading.z
  const across = Math.abs(offsetX * strike.heading.z - offsetZ * strike.heading.x)
  return along > 0 && along < strike.length && across < strike.width / 2 + bodyRadius * 0.4
}

export const landStrikes = (battle: Battle, player: Point, bar: number, seconds: number, events: BattleEvents) => {
  let damage = 0
  let isShaved = false
  const map = mapOf(battle)
  battle.strikes = battle.strikes.filter((strike) => (!strike.source || strike.source.health > 0) && bar < strike.hitBar + lingerBars)
  for (const strike of battle.strikes) {
    if (strike.hasLanded || bar < strike.hitBar) continue
    strike.hasLanded = true
    events.landed.push(strike)
    if (strike.effect === 'shot') battle.enemyShots.push({ position: { ...strike.centre }, heading: strike.heading, damage: strike.damage, secondsLeft: shotSeconds })
    else if (strike.effect === 'dash' && strike.source) strike.source.dash = { heading: strike.heading, distanceLeft: strike.length, speed: strike.length / 0.32, width: strike.width }
    else if (isInside(strike, player)) damage = Math.max(damage, strike.damage)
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
    if (twist?.mayTouch?.(battle, enemy) === false) continue
    const reach = traits[enemy.kind].radius * (isMiniBoss(enemy) ? 1.4 : 1) + (enemy.dash ? enemy.dash.width / 4 : 0) + bodyRadius
    if (distanceBetween(enemy.position, player) > reach) continue
    damage = Math.max(damage, traits[enemy.kind][enemy.dash ? 'strikeDamage' : 'touchDamage'] * damageGrowth(battle) * (enemy.isElite ? eliteStrength : 1))
  }
  return damage
}
