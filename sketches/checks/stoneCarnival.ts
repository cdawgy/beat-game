import { createBattle, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { breakCellWall, canBreakWall } from 'SRC/world/captive'
import { createEnemy, livingBosses } from 'SRC/world/creatures'
import { strike } from 'SRC/world/combat'
import { heroes } from 'SRC/world/heroes'
import { mapOf, roomAt } from 'SRC/world/mapOf'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { createEvents } from 'SRC/world/state'
import { twistOf } from 'SRC/world/twists/twistList'
import { itemsUnlockedBy } from 'SRC/profile/deeds'
import { currentProfile } from 'SRC/profile/profile'
import { recordRun } from 'SRC/profile/recordRun'

const step = 1 / 30
const barsPerSecond = 131 / 240
const realmCount = 5

let failures = 0
const check = (label: string, isRight: boolean, detail: unknown = '') => {
  if (!isRight) failures += 1
  console.log(`${isRight ? 'ok  ' : 'FAIL'} ${label}${detail === '' ? '' : `: ${detail}`}`)
}

const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }

const start = (realmIndex: number, hero = 'ixa', seed = 'CARNIVAL1') => {
  seedRandom(seed.length * 977 + realmIndex * 31 + Number(seed.slice(-1)))
  const player = createPlayer()
  const battle: any = createBattle(0, player, { levelId: 'stoneCarnival', realmIndex, isAtBoss: false, seed, hero } as any)
  return { battle, player, bar: 0 }
}

type Game = ReturnType<typeof start>

const tick = (game: Game, direction = { x: 0, z: 0 }) => {
  game.bar += barsPerSecond * step
  movePlayer(game.player, game.battle, direction, step)
  const events = updateBattle(game.battle, game.player, game.bar, step)
  game.battle.health = game.battle.fullHealth
  if (game.battle.outcome === 'defeated') game.battle.outcome = 'undecided'
  return events
}

const distance = (a: any, b: any) => Math.hypot(a.x - b.x, a.z - b.z)
const around = (centre: any, radius: number, angle: number) => ({ x: centre.x + Math.sin(angle) * radius, z: centre.z + Math.cos(angle) * radius })

const lineRound = (game: Game, centre: any, radius: number, count: number) => {
  const { battle, player } = game
  const gap = (Math.PI * 2) / (count + 1)
  Object.assign(player.position, around(centre, radius, 0))
  battle.twist.line = Array.from({ length: count }, (_, index) => ({ position: around(centre, radius, -(index + 1) * gap), facing: 0, look: 0, wokeAt: -9, footprints: [] }))
  Object.assign(battle.twist, { lastRingAt: -10, closing: null, statues: [], stareAt: null })
  battle.enemies = []
  battle.strikes = []
}

const tickUntilStruck = (game: Game, hold: () => void = () => {}) => {
  const { twist } = game.battle
  const before = twist.struck
  for (let frame = 0; frame < 90 && twist.struck === before; frame++) {
    hold()
    tick(game)
  }
}

const ixaHerself = () => {
  const hero = heroes.ixa
  check('Ixa has 85 health, is 12% faster, starts with the Raven Flock and cannot hover', hero.health === 85 && hero.pace === 1.12 && hero.startsWith === 'ravenFlock' && hero.hoverSeconds === null)
  const hits = (who: string) => {
    const { battle } = start(0, who)
    const enemy = createEnemy('footman' as any, { x: 0, z: 0 }, 0)
    enemy.health = enemy.fullHealth = 1000
    Math.random = () => 0.99
    const taken = [0, 1].map(() => {
      const before = enemy.health
      strike(battle, enemy, { x: 1, z: 1 }, 10, 0, createEvents())
      return Math.round((before - enemy.health) * 100) / 100
    })
    return taken.join(' then ')
  }
  check("Ixa's first hit on an unhurt enemy is double", hits('ixa') === '20 then 10', hits('ixa'))
  check('the others hit once', hits('wanderer') === '10 then 10', hits('wanderer'))
}

const hiddenWall = (seed: string) => {
  const game = start(2, 'wanderer', seed)
  const { battle, player } = game
  check(`${seed}: she is hidden in the Feather Avenue only`, battle.captive?.hero === 'ixa' && [0, 1, 3, 4].every((realm) => !start(realm, 'wanderer', seed).battle.captive))
  const { wall, centre } = battle.captive.cell
  const open = () => canBreakWall(battle, player.position)
  check('the wall is shut to begin with', !open())
  const lost = (size: number, away: number, ago: number) => {
    battle.twist.wholeLineLostAt = { at: battle.twist.now - ago, position: { x: wall.x + away, z: wall.z }, size }
    return open()
  }
  check('a line lost 26 from her wall does nothing', !lost(12, 26, 0))
  check('a line lost 24 from her wall cracks it', lost(12, 24, 0))
  check('it shuts after 16 bars', lost(12, 24, 15.9) && !lost(12, 24, 16))
  battle.twist.wholeLineLostAt = null
  breakCellWall(battle, wall, createEvents())
  check('a shut wall cannot be broken', !battle.captive.isWallBroken)

  let field: any, fieldFor = ''
  const walkTo = (goal: any, close: number) => {
    if (distance(goal, player.position) < close) return { x: 0, z: 0 }
    if (distance(goal, player.position) < 6) return { x: (goal.x - player.position.x) / distance(goal, player.position), z: (goal.z - player.position.z) / distance(goal, player.position) }
    const key = `${Math.round(goal.x / 4)},${Math.round(goal.z / 4)}`
    if (key !== fieldFor) { field = createFlowField(mapOf(battle), goal, 260); fieldFor = key }
    return headingToGoal(field, player.position, goal)
  }
  const beside = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((turn) => [6, 10, 14].map((away) => around(wall, away, turn * Math.PI / 4))).find((point) => roomAt(mapOf(battle), point) > 2)!
  let isGathering = true, lost10 = 0, losses = 0, opened = -1, biggest = 0, last = { x: 0, z: 0 }, stuck = 0, sidestep = 0
  for (let t = 0; t < 420 && opened < 0; t += step) {
    const state = battle.twist
    const statue = state.statues.filter((each: any) => each.canWakeAt <= state.now + 0.3).sort((a: any, b: any) => distance(a.position, player.position) - distance(b.position, player.position))[0]
    if (state.line.length >= 11) isGathering = false
    if (state.line.length < 10 && distance(beside, player.position) > 12) isGathering = true
    let direction = isGathering && statue ? walkTo(statue.position, 0.5) : walkTo(beside, 1.5)
    stuck = Math.hypot(player.position.x - last.x, player.position.z - last.z) < 0.05 && Math.hypot(direction.x, direction.z) > 0 ? stuck + 1 : 0
    if (stuck > 15) { sidestep = t + 0.6; stuck = 0 }
    if (t < sidestep) direction = { x: direction.z, z: -direction.x }
    last = { ...player.position }
    const before = state.wholeLineLostAt
    for (const event of tick(game, direction).twist) if (event.kind === 'stoned') { losses += 1; biggest = Math.max(biggest, event.value!) }
    if (state.wholeLineLostAt !== before) lost10 += 1
    battle.levelUpsWaiting = 0
    if (open()) opened = t
  }
  check(`${seed}: a bot that leads 10 dancers to her wall and waits opens it`, opened >= 0, `after ${Math.round(opened)} s, ${losses} cuts, biggest ${biggest}, whole lines of 10+ lost ${lost10}`)
  if (opened < 0) return
  breakCellWall(battle, wall, createEvents())
  check('the open wall can be broken', battle.captive.isWallBroken)
  Object.assign(player.position, centre)
  battle.enemies = []
  for (let bar = 0; bar < 2.5; bar += barsPerSecond * step) {
    battle.enemies = []
    tick(game)
  }
  check('two bars beside her free her', battle.captive.isFree && battle.heroesFreed.includes('ixa'))
}

const grandRing = () => {
  const kills = (count: number) => {
    const game = start(1, 'wanderer')
    tick(game)
    const centre = around(game.battle.twist.stones[0].position, 30, 1)
    lineRound(game, centre, 3.5, 9)
    tick(game)
    const creatures = Array.from({ length: count }, (_, index) => {
      const enemy = createEnemy('footman' as any, around(centre, 2, index), 0)
      Object.assign(enemy, { health: 60, fullHealth: 60, rootedUntilBar: 1e9 })
      return enemy
    })
    game.battle.loadout = {}
    game.battle.enemies = [...creatures]
    tickUntilStruck(game, () => creatures.forEach((enemy, index) => Object.assign(enemy.position, around(centre, 2, index))))
    return { dead: game.battle.twist.lastRing.kills, has: game.battle.feats.includes('grandRing') }
  }
  const seven = kills(7), eight = kills(8)
  check('a ring that kills 7 is no feat', !seven.has, seven.dead)
  check('a ring that kills 8 is grandRing', eight.has, eight.dead)
}

const condorChest = () => {
  for (const seed of ['CARNIVAL1', 'CARNIVAL2', 'CARNIVAL3']) {
    const game = start(0, 'wanderer', seed)
    const { battle, player } = game
    tick(game)
    battle.stage = 'fightingBoss'
    const { arena } = mapOf(battle)
    let reached = 0, moved = 0
    for (let turn = 0; turn < 16; turn++) {
      const out = around(arena.position, arena.radius + 10, (turn / 16) * Math.PI * 2)
      out.z = Math.min(out.z, mapOf(battle).arenaEntrance.z - 1)
      const spot = twistOf(battle)!.dropSpot!(battle, out)
      if (roomAt(mapOf(battle), spot) >= 0.7) reached += 1
      if (distance(spot, out) > 0) moved += 1
    }
    Object.assign(player.position, arena.position)
    check(`${seed}: the Condor's chest lands on the land from 16 places past the rim`, reached === 16, `${reached} reached, ${moved} moved`)
  }
}

const winRealm = (game: Game) => {
  const { battle, player } = game
  tick(game)
  for (let turn = 0; turn < 12 && !battle.quest.isComplete; turn++) {
    const stone = battle.twist.stones.find((each: any) => !each.isSinging)
    const count = Math.max(stone.need + 1, Math.ceil(((stone.radius + 1.2) * Math.PI * 2) / 2.2))
    lineRound(game, stone.position, Math.max(stone.radius + 1.2, (count * 2.2) / (Math.PI * 2)), count)
    tickUntilStruck(game)
  }
  if (!battle.quest.isComplete) throw new Error(`realm ${battle.realmIndex + 1}: quest not done`)
  Object.assign(player.position, mapOf(battle).arena.position)
  for (let t = 0; t < 30 && battle.stage !== 'fightingBoss'; t += step) tick(game)
  livingBosses(battle).forEach((each) => (each.health = 0))
  tick(game)
  if (battle.realmIndex === realmCount - 1) return
  const next = battle.realmIndex + 1
  for (let t = 0; t < 60 && battle.realmIndex !== next; t += step) {
    battle.enhancementsWaiting = 0
    battle.levelUpsWaiting = 0
    battle.pickups = []
    if (battle.stage === 'bossDefeated') Object.assign(player.position, mapOf(battle).exit)
    tick(game)
  }
}

const wholeRun = () => {
  const before = currentProfile()
  const locked = itemsUnlockedBy(before)
  check("Raven Flock and Hunter's Eye start locked", !locked.includes('ravenFlock') && !locked.includes('huntersEye'))
  check('slaying the Silent King unlocks the Raven Flock', itemsUnlockedBy({ ...before, slain: { silentKing: 1 } }).includes('ravenFlock'))
  check("grandRing unlocks the Hunter's Eye", itemsUnlockedBy({ ...before, feats: ['grandRing'] }).includes('huntersEye'))
  const game = start(0, 'wanderer')
  const { battle } = game
  for (let realm = 0; realm < realmCount; realm++) winRealm(game)
  check('the run is won from realm 1 to 5', battle.outcome === 'victorious' && battle.realmIndex === realmCount - 1, battle.outcome)
  const { hero, gold, slain, itemsSeen, evolved, loadout, feats, levelId, realmIndex, secondsSurvived } = battle
  const unlocked = recordRun({ hero, gold, slain, itemsSeen, evolved, loadout, feats, journey: { levelId, realmIndex, secondsSurvived, isVictory: true } })
  const record = currentProfile().levelRecords.stoneCarnival
  check('the win is recorded', record?.wins === 1 && record.furthestRealm === realmCount - 1)
  check('the run unlocks the Raven Flock', unlocked.includes('ravenFlock'), unlocked.join(' '))
}

export const main = async ([part = 'all']: string[] = []) => {
  const begin = performance.now()
  if (part === 'all') {
    ixaHerself()
    grandRing()
    condorChest()
    wholeRun()
  }
  if (part === 'all' || part === 'wall') for (const seed of ['CARNIVAL1', 'CARNIVAL2', 'CARNIVAL3', 'CARNIVAL4', 'CARNIVAL5']) hiddenWall(seed)
  console.log(failures ? `${failures} FAILED` : 'all passed', `in ${Math.round((performance.now() - begin) / 1000)} s`)
  if (failures) process.exitCode = 1
}
