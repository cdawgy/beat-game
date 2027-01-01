import { createBattle, updateBattle } from 'SRC/world/battle'
import { createPlayer } from 'SRC/world/player'
import { breakCellWall, canBreakWall } from 'SRC/world/captive'
import { strike } from 'SRC/world/combat'
import { createEnemy, livingBosses } from 'SRC/world/creatures'
import { mapOf, roomAt, sealedMapOf } from 'SRC/world/mapOf'
import { createEvents } from 'SRC/world/state'
import { twistOf } from 'SRC/world/twists/twistList'
import { itemsUnlockedBy } from 'SRC/profile/deeds'
import { currentProfile } from 'SRC/profile/profile'
import { recordRun } from 'SRC/profile/recordRun'

const step = 0.05
const barsPerStep = 0.025
const realmCount = 5

let failures = 0
const check = (label: string, isRight: boolean, detail: unknown = '') => {
  if (!isRight) failures += 1
  console.log(`${isRight ? 'ok  ' : 'FAIL'} ${label}${detail === '' ? '' : `: ${detail}`}`)
}

const start = (realmIndex: number, hero = 'tansy', seed = 'REVEL1') => {
  const player = createPlayer()
  const battle: any = createBattle(0, player, { levelId: 'endlessRevel', realmIndex, isAtBoss: false, seed, hero } as any)
  return { battle, player, bar: 0 }
}

type Game = ReturnType<typeof start>

const tick = (game: Game) => {
  game.bar += barsPerStep
  const events = updateBattle(game.battle, game.player, game.bar, step)
  game.battle.health = game.battle.fullHealth
  game.battle.outcome = game.battle.outcome === 'defeated' ? 'undecided' : game.battle.outcome
  if (game.battle.stage === 'travelling') game.battle.enemies = game.battle.enemies.filter((enemy: any) => enemy.isWarden)
  return events
}

const tickFor = (game: Game, bars: number) => {
  for (let passed = 0; passed < bars; passed += barsPerStep) tick(game)
}

const tickUntil = (game: Game, isThere: () => boolean, mostBars = 100) => {
  for (let passed = 0; passed < mostBars && !isThere(); passed += barsPerStep) tick(game)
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

const momentum = () => {
  const game = start(0)
  game.battle.loadout = {}
  const plain = hitFor(game)
  const gains: number[] = []
  game.player.velocity.x = 10
  for (let bar = 1; bar <= 10; bar++) {
    tickFor(game, bar === 1 ? 1.05 : 1)
    gains.push(Math.round((hitFor(game) / plain - 1) * 100))
  }
  check('Tansy gains 4% a bar up to 32%', gains.join() === '4,8,12,16,20,24,28,32,32,32', gains.join(' '))
  game.player.velocity.x = 0
  tickFor(game, 0.15)
  check('a shorter stop than a beat keeps it', hitFor(game) > plain)
  tickFor(game, 0.15)
  check('one beat of standing still takes it all away', hitFor(game) === plain)
  const other = start(0, 'wanderer')
  other.battle.loadout = {}
  other.player.velocity.x = 10
  tickFor(other, 4)
  check('no other hero gains it', hitFor(other) === plain)
}

const danceHush = (game: Game, away: number, movingBeats = 4) => {
  const { battle, player } = game
  const { wall, facing } = battle.captive.cell
  tickUntil(game, () => !battle.twist.isHushed)
  Object.assign(player.position, { x: wall.x + facing.x * away, z: wall.z + facing.z * away })
  player.steering = 1
  tickUntil(game, () => battle.twist.isHushed)
  tickFor(game, movingBeats / 4 - 0.15)
  player.steering = 0
  tickUntil(game, () => !battle.twist.isHushed)
}

const hiddenWall = () => {
  const game = start(2)
  const { battle, player } = game
  const open = () => canBreakWall(battle, player.position)
  check('the hero is hidden in the Hedge Masque only', battle.captive?.hero === 'tansy' && !start(1).battle.captive && !start(3).battle.captive)
  check('the wall is shut to begin with', !open())
  danceHush(game, 25)
  check('dancing further than 20 units does nothing', !open())
  danceHush(game, 8, 3)
  check('three beats of the four do nothing', !open())
  danceHush(game, 18)
  check('all four beats within 20 units open it', open())
  tickUntil(game, () => battle.twist.isHushed)
  check('it is still open in the hush that ends the next song', open())
  tickUntil(game, () => !battle.twist.isHushed)
  tickUntil(game, () => battle.twist.isHushed)
  check('it is still open in the hush that ends the second song', open())
  tickUntil(game, () => !battle.twist.isHushed)
  check('it closes after the second song', !open())
  breakCellWall(battle, battle.captive.cell.wall, createEvents())
  check('a shut wall cannot be broken', !battle.captive.isWallBroken)
  danceHush(game, 8)
  Object.assign(player.position, battle.captive.cell.wall)
  breakCellWall(battle, player.position, createEvents())
  check('an open wall can be broken', battle.captive.isWallBroken)
  Object.assign(player.position, battle.captive.cell.centre)
  player.steering = 0
  tickFor(game, 2.5)
  check('two bars beside her free her', battle.captive.isFree && battle.heroesFreed.includes('tansy'))
}

const placeOf = (objective: any) => {
  if (objective.kind === 'crowns') return objective.lantern
  if (objective.kind === 'danceFloor') return objective.tiles.find((tile: any) => !tile.isLit)?.position
  if (objective.kind === 'impostor') return objective.isRevealed ? objective.guests[objective.impostor].position : objective.place
  if (objective.kind === 'waiters') return objective.waiter?.position
  return objective.isKnown ? objective.keys[objective.tune[objective.answered]].position : objective.place
}

const winObjective = (game: Game, isCaughtOnce: boolean) => {
  const { battle, player } = game
  tickUntil(game, () => {
    const { twist } = battle
    const place = twist.objective && placeOf(twist.objective)
    if (place && !twist.isHushed) Object.assign(player.position, place)
    if (twist.objective?.kind === 'waiters' && twist.objective.isOpen) twist.objective.waiter.health -= 50
    player.steering = isCaughtOnce && !twist.eyeStrikes && twist.isHushed && twist.hushes === 2 ? 1 : 0
    return battle.quest.isComplete
  }, 400)
}

const feat = () => {
  for (let realm = 0; realm < realmCount; realm++) {
    const clean = start(realm)
    winObjective(clean, false)
    tickUntil(clean, () => clean.battle.twist.hushes >= 3 && !clean.battle.twist.isHushed)
    check(`realm ${realm + 1}: three clean hushes and a finished objective give neverCaught once`, clean.battle.feats.join() === 'neverCaught', `${clean.battle.twist.hushes} hushes`)
  }
  const struck = start(0)
  winObjective(struck, true)
  tickFor(struck, 20)
  check('a strike of the eye takes it', struck.battle.twist.eyeStrikes > 0 && !struck.battle.feats.includes('neverCaught'))
}

const winRealm = (game: Game) => {
  const { battle, player } = game
  winObjective(game, true)
  const { arena } = mapOf(battle)
  Object.assign(player.position, arena.position)
  player.steering = 0
  tickUntil(game, () => battle.stage === 'fightingBoss')
  const boss = livingBosses(battle)[0]
  const isLast = battle.realmIndex === realmCount - 1
  Object.assign(boss.position, { x: arena.position.x + arena.radius + 7, z: arena.position.z })
  livingBosses(battle).forEach((each) => (each.health = 0))
  tick(game)
  if (isLast) return
  const chest = battle.pickups.find(({ kind }: any) => kind === 'enhancement')
  check(`realm ${battle.realmIndex + 1}: a boss that falls beyond the arena leaves its chest in reach`, Boolean(chest) && roomAt(sealedMapOf(battle), chest.position) >= 0.6, chest && roomAt(sealedMapOf(battle), chest.position).toFixed(1))
  const next = battle.realmIndex + 1
  tickUntil(game, () => {
    battle.enhancementsWaiting = 0
    Object.assign(player.position, battle.stage === 'bossDefeated' ? mapOf(battle).exit : player.position)
    return battle.realmIndex === next
  })
}

const wholeRun = () => {
  const before = currentProfile()
  const locked = itemsUnlockedBy(before)
  check('Moonblade and Swift Boots start locked', !locked.includes('moonblade') && !locked.includes('swiftBoots'))
  check('slaying the Mad Queen unlocks the Moonblade', itemsUnlockedBy({ ...before, slain: { madQueen: 1 } }).includes('moonblade'))
  check('neverCaught unlocks the Swift Boots', itemsUnlockedBy({ ...before, feats: ['neverCaught'] }).includes('swiftBoots'))
  const game = start(0)
  const { battle } = game
  const silences: number[] = []
  for (let realm = 0; realm < realmCount; realm++) {
    silences.push(twistOf(battle)!.silentBarsAfterVictory!(battle))
    winRealm(game)
  }
  check('the run is won from realm 1 to 5', battle.outcome === 'victorious' && battle.realmIndex === realmCount - 1, battle.outcome)
  check("only the Queen's fall is followed by a silent bar", silences.join() === '0,0,0,0,1', silences.join(' '))
  const { hero, gold, slain, itemsSeen, evolved, loadout, feats, levelId, realmIndex, secondsSurvived } = battle
  const unlocked = recordRun({ hero, gold, slain, itemsSeen, evolved, loadout, feats, journey: { levelId, realmIndex, secondsSurvived, isVictory: true } })
  const record = currentProfile().levelRecords.endlessRevel
  check('the win is recorded', record?.wins === 1 && record.furthestRealm === realmCount - 1)
  check('the run unlocks the Moonblade', unlocked.includes('moonblade'), unlocked.join(' '))
}

export const main = async () => {
  const begin = performance.now()
  momentum()
  hiddenWall()
  feat()
  wholeRun()
  console.log(failures ? `${failures} FAILED` : 'all passed', `in ${Math.round((performance.now() - begin) / 1000)} s`)
  if (failures) process.exitCode = 1
}
