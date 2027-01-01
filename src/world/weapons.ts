import { attackSteps, ownedWeapons, weapons, weaponStats, type WeaponId } from './arsenal'
import { strike, type CraftMoment } from './combat'
import { kindAt, mapOf } from './mapOf'
import { distanceBetween, type Point } from './maths'
import type { Player } from './player'
import { smashAround } from './breakables'
import { strikePrison } from './captive'
import { frenzyHits } from './powers'
import { echoChance, extrasOnStep, mirroringOf } from './relics'
import { stepsPerBar } from './rhythm'
import { repeatForSecondSelf } from './secondSelf'
import type { Battle, BattleEvents } from './state'
import { steadyShare } from '../weapons/spiritAxes/rules'

const shockwaveSeconds = 0.26
const arrowSpeed = 42
const axeDistance = 4.6
const surgeRate = 13

const stepsBeforeEcho = 2
const echoStrength = 0.6

const attackWith = (weapon: WeaponId, battle: Battle, player: Player, step: number, events: BattleEvents, strength = 1) => {
  const { loadout, evolved } = battle
  const withinBar = step % stepsPerBar
  const stats = weaponStats(weapon, loadout, evolved)
  stats.damage *= strength
  weapons[weapon].attack({ battle, player, stats, step: withinBar, bar: step / stepsPerBar, isEvolved: evolved.includes(weapon), extras: extrasOnStep(loadout, withinBar), events })
}

export const attackOnRhythm = (battle: Battle, player: Player, from: number, to: number, events: BattleEvents) => {
  const { loadout, evolved } = battle
  for (let step = Math.floor(from * stepsPerBar) + 1; step <= to * stepsPerBar; step++) {
    const echoing = battle.echoes.filter((echo) => echo.bar <= step / stepsPerBar)
    battle.echoes = battle.echoes.filter((echo) => echo.bar > step / stepsPerBar)
    echoing.forEach(({ weapon, strength = echoStrength }) => attackWith(weapon, battle, player, step, events, strength))
    for (const weapon of ownedWeapons(loadout)) {
      if (!attackSteps(weapon, loadout, evolved, battle.groove, frenzyHits(battle)).includes(step % stepsPerBar)) continue
      attackWith(weapon, battle, player, step, events)
      smashAround(battle, player.position, events)
      strikePrison(battle, weapon, player.position, events)
      repeatForSecondSelf(battle, weapon, step)
      if (Math.random() < echoChance(loadout)) battle.echoes.push({ weapon, bar: (step + stepsBeforeEcho) / stepsPerBar })
    }
  }
}

export const advanceCrafts = (moment: Omit<CraftMoment, 'stats'>) => {
  const { loadout, evolved } = moment.battle
  ownedWeapons(loadout).forEach((weapon) => weapons[weapon].advance?.({ ...moment, stats: weaponStats(weapon, loadout, evolved) }))
}

export const announceAttacks = (battle: Battle, from: number, to: number, events: BattleEvents) => {
  for (let step = Math.floor(from * stepsPerBar) + 1; step <= to * stepsPerBar; step++) {
    const withinBar = step % stepsPerBar
    for (const weapon of ownedWeapons(battle.loadout)) {
      const steps = attackSteps(weapon, battle.loadout, battle.evolved, battle.groove, frenzyHits(battle))
      if (!steps.includes(withinBar)) continue
      events.cues.push({ voice: weapon, bar: step / stepsPerBar, step: withinBar, level: battle.loadout[weapon], isEvolved: battle.evolved.includes(weapon), isLeading: withinBar === steps[0] })
    }
  }
}

export const spreadShockwaves = (battle: Battle, bar: number, seconds: number, events: BattleEvents) => {
  for (const wave of battle.shockwaves) {
    if (bar < wave.startsAtBar) continue
    wave.radius += (wave.reach / shockwaveSeconds) * seconds
    for (const enemy of battle.enemies) {
      if (wave.struck.has(enemy) || distanceBetween(enemy.position, wave.origin) > Math.min(wave.radius, wave.reach) + 0.6) continue
      wave.struck.add(enemy)
      strike(battle, enemy, wave.origin, wave.damage, 12, events)
    }
  }
  battle.shockwaves = battle.shockwaves.filter((wave) => wave.radius < wave.reach)
}

export const flyArrows = (battle: Battle, seconds: number, events: BattleEvents) => {
  const map = mapOf(battle)
  for (const arrow of battle.arrows) {
    arrow.position.x += arrow.heading.x * arrowSpeed * seconds
    arrow.position.z += arrow.heading.z * arrowSpeed * seconds
    arrow.secondsLeft = kindAt(map, arrow.position) === 'mountain' ? 0 : arrow.secondsLeft - seconds
    if (arrow.secondsLeft <= 0) continue
    for (const enemy of battle.enemies) {
      if (arrow.hitsLeft <= 0) break
      if (enemy.health <= 0 || arrow.struck.has(enemy) || distanceBetween(enemy.position, arrow.position) > 0.6 * arrow.size + 0.6) continue
      arrow.struck.add(enemy)
      arrow.hitsLeft -= 1
      strike(battle, enemy, { x: enemy.position.x - arrow.heading.x, z: enemy.position.z - arrow.heading.z }, arrow.damage, 4, events)
    }
  }
  battle.arrows = battle.arrows.filter((arrow) => arrow.hitsLeft > 0 && arrow.secondsLeft > 0)
}

export const axePositions = (battle: Battle, player: Player, bar: number): Point[] => {
  if (!battle.loadout.spiritAxes) return []
  const stats = weaponStats('spiritAxes', battle.loadout, battle.evolved)
  const count = stats.shots + Math.ceil(mirroringOf(battle.loadout) / 3)
  const reach = axeDistance * stats.size * (battle.evolved.includes('spiritAxes') ? 1.35 - 0.8 * Math.cos(bar * Math.PI * 2) : 1)
  return Array.from({ length: count }, (_, index) => {
    const angle = battle.axeAngle + (index / count) * Math.PI * 2
    return { x: player.position.x + Math.sin(angle) * reach, z: player.position.z + Math.cos(angle) * reach }
  })
}

export const swingAxes = (battle: Battle, player: Player, from: number, to: number, seconds: number, events: BattleEvents) => {
  if (!battle.loadout.spiritAxes) return
  const stats = weaponStats('spiritAxes', battle.loadout, battle.evolved)
  const surge = battle.axeSurge * (1 - Math.exp(-surgeRate * seconds))
  battle.axeSurge -= surge
  battle.axeAngle += surge + (to - from) * Math.PI * Math.min(8, stats.hitsPerBar + frenzyHits(battle)) * steadyShare
  for (const axe of axePositions(battle, player, to)) {
    for (const enemy of battle.enemies) {
      if (enemy.axeReadyAtBar > to || distanceBetween(axe, enemy.position) > 1.2 * stats.size + 0.4) continue
      enemy.axeReadyAtBar = to + 0.2
      strike(battle, enemy, player.position, stats.damage, 7, events)
    }
  }
}

export const fadeHolyGround = (battle: Battle, seconds: number) => {
  battle.holyGround = battle.holyGround.filter((ground) => (ground.secondsLeft -= seconds) > 0)
}
