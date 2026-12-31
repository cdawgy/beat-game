import { createBattle, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { breakCellWall, canBreakWall } from 'SRC/world/captive'
import { strike } from 'SRC/world/combat'
import { createEnemy, livingBosses } from 'SRC/world/creatures'
import { mapOf, roomAt } from 'SRC/world/mapOf'
import { createEvents } from 'SRC/world/state'
import { isInside, landStrikes } from 'SRC/world/strikes'
import { circle, line } from 'SRC/world/strikeShapes'
import { smokeCat } from 'SRC/bosses/smokeCat/rules'
import { itemsUnlockedBy } from 'SRC/profile/deeds'
import { currentProfile } from 'SRC/profile/profile'
import { recordRun } from 'SRC/profile/recordRun'

const step = 1 / 30
const barsPerStep = 0.022

let failures = 0
const check = (label: string, isRight: boolean, detail: unknown = '') => {
  if (!isRight) failures += 1
  console.log(`${isRight ? 'ok  ' : 'FAIL'} ${label}${detail === '' ? '' : `: ${detail}`}`)
}

const start = (realmIndex: number, seed = 'SPOT1', hero = 'remy', isAtBoss = false) => {
  const player = createPlayer()
  const battle: any = createBattle(0, player, { levelId: 'midnightQuarter', realmIndex, isAtBoss, seed, hero } as any)
  return { battle, player, bar: 0 }
}

type Game = ReturnType<typeof start>

const tick = (game: Game) => {
  const { battle, player } = game
  game.bar += barsPerStep
  movePlayer(player, battle, { x: 0, z: 0 }, step)
  const events = updateBattle(battle, player, game.bar, step)
  battle.health = battle.fullHealth
  if (battle.outcome === 'defeated') battle.outcome = 'undecided'
  return events
}

const emptyTick = (game: Game) => {
  if (game.battle.stage === 'travelling') game.battle.enemies = []
  return tick(game)
}

const tickUntil = (game: Game, isThere: () => boolean, mostBars = 200) => {
  for (let passed = 0; passed < mostBars && !isThere(); passed += barsPerStep) emptyTick(game)
  if (!isThere()) throw new Error('waited too long')
}

const hitFor = (game: Game) => {
  const enemy = createEnemy('crusher', { x: 0, z: 0 }, 0)
  const before = enemy.health
  const luck = Math.random
  Math.random = () => 0.99
  strike(game.battle, enemy, { x: 1, z: 0 }, 10, 0, createEvents())
  Math.random = luck
  return +(before - enemy.health).toFixed(2)
}

const land = (game: Game, shape: ReturnType<typeof circle>) => {
  const { battle, player } = game
  battle.shaveLeft = 0
  battle.strikes = [{ ...shape, damage: 10, kind: null, source: null, callBar: 0, hitBar: 1, hasLanded: false }]
  const isHit = isInside(battle.strikes[0], player.position)
  landStrikes(battle, player.position, 1, step, createEvents())
  battle.strikes = []
  return { isHit, isShaved: battle.shaveLeft > 0 }
}

const closeShave = () => {
  const game = start(0)
  const { battle, player } = game
  battle.loadout = {}
  const { x, z } = player.position
  const plain = hitFor(game)
  const at = (distance: number) => land(game, circle('slam', { x: x + distance, z }, 4))
  check('a slam 1.5 units short is a near miss', at(5.5).isShaved)
  check('a slam 3 units short is not', !at(7).isShaved)
  const hit = at(3)
  check('a slam that hits is not', hit.isHit && !hit.isShaved)
  const beam = (aside: number, length = 30) => land(game, line('beam', { x: x + aside, z: z - 10 }, { x: 0, z: 1 }, length, 2))
  check('a beam that passes 1.5 units off is', beam(2.5).isShaved)
  check('a beam that passes 3 units off is not', !beam(4).isShaved)
  check('a beam that ends 1.5 units short is', beam(0, 8.5).isShaved)
  at(5.5)
  check('Remy then does half as much damage again', Math.abs(hitFor(game) - plain * 1.5) < 0.01, `${hitFor(game)} against ${plain}`)
  for (let bars = 0; bars < 0.9; bars += barsPerStep) emptyTick(game)
  check('it lasts most of a bar', hitFor(game) > plain)
  for (let bars = 0; bars < 0.2; bars += barsPerStep) emptyTick(game)
  check('and ends after one bar', hitFor(game) === plain)
  const other = start(0, 'SPOT1', 'wanderer')
  Object.assign(other.player.position, { x, z })
  check('no other hero gains it', !land(other, circle('slam', { x: x + 5.5, z }, 4)).isShaved)
}

const offTheLights = (game: Game, within: number) => {
  const { battle, player } = game
  const map = mapOf(battle)
  const { wall } = battle.captive.cell
  let best = { point: { ...player.position }, score: -Infinity }
  for (let distance = 4; distance <= within; distance += 3) {
    for (let turn = 0; turn < 24; turn++) {
      const point = { x: wall.x + Math.sin((turn / 24) * Math.PI * 2) * distance, z: wall.z + Math.cos((turn / 24) * Math.PI * 2) * distance }
      if (roomAt(map, point) < 1) continue
      const clear = Math.min(...battle.twist.lights.map((light: any) => Math.hypot(light.position.x - point.x, light.position.z - point.z) - light.radius))
      const score = Math.min(clear, 8) - Math.hypot(point.x - player.position.x, point.z - player.position.z) * 0.1
      if (score > best.score) best = { point, score }
    }
  }
  return best.point
}

const hiddenWall = () => {
  const game = start(3)
  const { battle, player } = game
  const open = () => canBreakWall(battle, player.position)
  check('the hero is hidden in the Rooftop Club only', battle.captive?.hero === 'remy' && !start(2).battle.captive && !start(4).battle.captive)
  check('the wall is shut to begin with', !open())
  const { wall, facing } = battle.captive.cell
  const stand = (distance: number) => Object.assign(player.position, { x: wall.x + facing.x * distance, z: wall.z + facing.z * distance })
  const isLitAt = ({ x, z }: { x: number; z: number }) => battle.twist.lights.some((light: any) => Math.hypot(light.position.x - x, light.position.z - z) <= light.radius + 1.5)
  const waitFar = (bars: number) => {
    for (let passed = 0; passed < bars; passed += barsPerStep) {
      stand(45)
      for (let distance = 45; isLitAt(player.position); distance += 8) stand(distance)
      emptyTick(game)
    }
  }
  const waitBars = (bars: number) => {
    for (let passed = 0; passed < bars; passed += barsPerStep) {
      if (Math.hypot(player.position.x - wall.x, player.position.z - wall.z) > 30 || isLitAt(player.position)) Object.assign(player.position, offTheLights(game, 28))
      emptyTick(game)
    }
  }
  waitFar(30)
  check('waiting further than 30 units does nothing', !battle.twist.searchUntil)
  waitBars(6)
  check('6 bars near the wall are not enough', !battle.twist.searchUntil)
  Object.assign(player.position, battle.twist.lights[0].position)
  emptyTick(game)
  waitBars(6)
  check('stepping into a light starts the wait again', !battle.twist.searchUntil)
  for (let passed = 0; passed < 40 && !battle.twist.searchUntil; passed += barsPerStep) waitBars(barsPerStep)
  check('8 bars off every light send them looking', Boolean(battle.twist.searchUntil))
  check('the wall stays shut while they travel', !open())
  stand(10)
  tickUntil(game, open, 4)
  const offWall = battle.twist.lights.map((light: any) => Math.hypot(light.position.x - wall.x, light.position.z - wall.z))
  check('all three lights rest on his wall', offWall.every((distance: number) => distance < 5), offWall.map((distance: number) => distance.toFixed(1)).join(' '))
  const rest = () => {
    let bars = 0
    for (; open() && bars < 30; bars += barsPerStep) emptyTick(game)
    return bars
  }
  const rested = rest()
  check('they rest there 16 bars', rested > 15.5 && rested < 16.5, rested.toFixed(2))
  breakCellWall(battle, wall, createEvents())
  check('a shut wall cannot be broken', !battle.captive.isWallBroken)
  waitBars(20)
  tickUntil(game, open, 20)
  Object.assign(player.position, wall)
  breakCellWall(battle, player.position, createEvents())
  check('a second wait opens it again and it breaks', battle.captive.isWallBroken)
  Object.assign(player.position, battle.captive.cell.centre)
  for (let bars = 0; bars < 2.5; bars += barsPerStep) emptyTick(game)
  check('two bars beside him free him', battle.captive.isFree && battle.heroesFreed.includes('remy'))
}

const solo = (isStruck: boolean) => {
  const game = start(0)
  const { battle, player } = game
  for (let t = 0; t < 30 && !battle.quest.stepsDone; t += step) {
    if (isStruck && !battle.twist.hitThisStep) battle.twist.hitThisStep = true
    Object.assign(player.position, battle.twist.lights[0].position)
    battle.twist.applause += 1
    emptyTick(game)
  }
  return battle
}

const feat = () => {
  check('a solo without a hit gives cleanSolo', solo(false).feats.includes('cleanSolo'))
  const struck = solo(true)
  check('a hit takes it', struck.quest.stepsDone > 0 && !struck.feats.includes('cleanSolo'))
  const before = currentProfile()
  const locked = itemsUnlockedBy(before)
  check("Shadow Twin and Wanderer's Cloak start locked", !locked.includes('shadowTwin') && !locked.includes('wanderersCloak'))
  check('slaying the Bandleader unlocks the Shadow Twin', itemsUnlockedBy({ ...before, slain: { bandleader: 1 } }).includes('shadowTwin'))
  check("cleanSolo unlocks the Wanderer's Cloak", itemsUnlockedBy({ ...before, feats: ['cleanSolo'] }).includes('wanderersCloak'))
  const { hero, gold, slain, itemsSeen, evolved, loadout, levelId, realmIndex } = start(0).battle
  const unlocked = recordRun({ hero, gold, slain: { ...slain, bandleader: 1 }, itemsSeen, evolved, loadout, feats: ['cleanSolo'], journey: { levelId, realmIndex, secondsSurvived: 60, isVictory: false } })
  check('a run records both', unlocked.includes('shadowTwin') && unlocked.includes('wanderersCloak'), unlocked.join(' '))
}

const lastRing = () => {
  const boss = createEnemy('smokeCat', { x: 0, z: 20 }, 0)
  const centre = { x: 0, z: 0 }
  const rings = [0, 1, 2, 3, 4].map((note) => smokeCat.phrases[1](boss, centre, note, 5))
  const isSafe = (point: { x: number; z: number }) => rings.flat().every((shape) => !isInside(shape as any, point))
  const around = Array.from({ length: 64 }, (_, turn) => ({ x: Math.sin(turn / 10.2) * 1.5, z: Math.cos(turn / 10.2) * 1.5 }))
  check('1.5 units round the middle of the smoke rings are safe from all five', isSafe(centre) && around.every(isSafe))
}

const chests = () => {
  const found: string[] = []
  let isAllReachable = true
  for (let realm = 0; realm < 4; realm++) {
    for (const seed of ['SPOT1', 'SPOT2', 'SPOT3']) {
      const game = start(realm, seed, 'remy', true)
      const { battle, player } = game
      Object.assign(player.position, mapOf(battle).arena.position)
      tickUntil(game, () => livingBosses(battle).length > 0, 40)
      for (let bars = 0; bars < 24; bars += barsPerStep) emptyTick(game)
      livingBosses(battle).forEach((boss) => {
        boss.health = 0
        Object.assign(player.position, { x: boss.position.x + 9, z: boss.position.z })
      })
      emptyTick(game)
      const chest = battle.pickups.find(({ kind }: any) => kind === 'enhancement')
      const room = chest ? roomAt(mapOf(battle), chest.position) : -1
      isAllReachable &&= room >= 0.6
      found.push(room.toFixed(1))
    }
  }
  check('a boss leaves its chest on open ground', isAllReachable, found.join(' '))
}

export const main = async () => {
  const begin = performance.now()
  closeShave()
  hiddenWall()
  feat()
  lastRing()
  chests()
  console.log(failures ? `${failures} FAILED` : 'all passed', `in ${Math.round((performance.now() - begin) / 1000)} s`)
  if (failures) process.exitCode = 1
}
