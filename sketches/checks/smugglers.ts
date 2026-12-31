import { createBattle, updateBattle } from 'SRC/world/battle'
import { createPlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { breakCellWall, canBreakWall } from 'SRC/world/captive'
import { createEnemy, livingBosses, traits, damageGrowth } from 'SRC/world/creatures'
import { heroes, heroOf } from 'SRC/world/heroes'
import { mapOf, roomAt } from 'SRC/world/mapOf'
import { createEvents } from 'SRC/world/state'
import { isAwaited } from 'SRC/world/twists/contraband/cycle'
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

const start = (realmIndex: number, hero = 'osric', seed = 'SMUGGLE1') => {
  const player = createPlayer()
  const battle: any = createBattle(0, player, { levelId: 'smugglersRun', realmIndex, isAtBoss: false, seed, hero } as any)
  return { battle, player, bar: 0 }
}

type Game = ReturnType<typeof start>

const tick = (game: Game) => {
  game.bar += barsPerStep
  if (game.battle.stage === 'travelling') game.battle.enemies = []
  game.battle.strikes = []
  game.battle.enemyShots = []
  const events = updateBattle(game.battle, game.player, game.bar, step)
  game.battle.health = game.battle.fullHealth
  if (game.battle.outcome === 'defeated') game.battle.outcome = 'undecided'
  return events
}

const tickUntil = (game: Game, isThere: () => boolean, mostBars = 100) => {
  for (let passed = 0; passed < mostBars && !isThere(); passed += barsPerStep) tick(game)
  if (!isThere()) throw new Error('waited too long')
}

const barOfSong = (game: Game) => game.battle.twist.clock.bar

const nextSong = (game: Game) => {
  tickUntil(game, () => barOfSong(game) < 17)
  tickUntil(game, () => barOfSong(game) === 18)
}

const standBy = (game: Game, away: number) => {
  const map = mapOf(game.battle)
  const lamp = game.battle.twist.lamps[0]
  for (let turn = 0; turn < 16; turn++) {
    const point = { x: lamp.position.x + Math.sin((turn / 8) * Math.PI) * away, z: lamp.position.z + Math.cos((turn / 8) * Math.PI) * away }
    if (roomAt(map, point) > 0.5 && game.battle.twist.lamps.every((each: any) => Math.hypot(each.position.x - point.x, each.position.z - point.z) > each.radius)) return void Object.assign(game.player.position, point)
  }
  throw new Error('no place beside the lamp')
}

const dare = (game: Game, { sack = 20, away = 10, isEntering = false } = {}) => {
  nextSong(game)
  game.battle.twist.songs = []
  game.battle.twist.sack = sack
  if (isEntering) {
    tickUntil(game, () => barOfSong(game) === 21)
    game.battle.twist.sack = 3
    Object.assign(game.player.position, game.battle.twist.lamps[0].position)
    tick(game)
    game.battle.twist.sack = sack
  }
  standBy(game, away)
  tickUntil(game, () => barOfSong(game) === 26)
}

const osricHimself = () => {
  const hero = heroes.osric
  check('Osric has 85 health, is 6% slower, starts with the Bone Flute and cannot hover', hero.health === 85 && hero.pace === 0.94 && hero.startsWith === 'boneFlute' && hero.hoverSeconds === null)
  const counts = (cards?: number) => new Set(Array.from({ length: 200 }, () => drawUpgradeChoices({ boneFlute: 1 }, ['boneFlute', 'scholarsQuill', 'trollBlood', 'lodestone', 'hourglass', 'runicHammer'], cards).length))
  check('every level gives him four cards', [...counts(heroOf({ hero: 'osric' }).cards)].join() === '4')
  check('the others get three without luck', [...counts(heroOf({ hero: 'orin' }).cards)].join() === '3')
}

const hiddenWall = (seed: string) => {
  const game = start(2, 'wanderer', seed)
  const { battle, player } = game
  const open = () => canBreakWall(battle, player.position)
  check(`${seed}: he is hidden in the Bass Caves only`, battle.captive?.hero === 'osric' && [0, 1, 3, 4].every((realm) => !start(realm, 'wanderer', seed).battle.captive))
  check('the wall is shut to begin with', !open())
  dare(game, { sack: 19 })
  check('19 songs do nothing', !open())
  dare(game, { away: 16 })
  check('further than 14 units from the dying lamp does nothing', !open())
  dare(game, { isEntering: true })
  check('having stepped into the lamp does nothing', !open())
  dare(game)
  check('20 songs, a lamp out within 14 and never entered opens it', open())
  breakCellWall(battle, battle.captive.cell.wall, createEvents())
  check('the open wall can be broken', battle.captive.isWallBroken)
  battle.captive.isWallBroken = false
  battle.twist.lamps = []
  battle.twist.sack = 17
  tick(game)
  check('it shuts as soon as he holds less than 20', !open())
  breakCellWall(battle, battle.captive.cell.wall, createEvents())
  check('a shut wall cannot be broken', !battle.captive.isWallBroken)
  const { wall, centre } = battle.captive.cell
  const gap = Math.min(...mapOf(battle).landmarks.map(({ position, radius }) => Math.hypot(position.x - wall.x, position.z - wall.z) - radius))
  check('no lamp place covers his wall', gap > 0, gap.toFixed(1))
  dare(game)
  breakCellWall(battle, battle.captive.cell.wall, createEvents())
  Object.assign(player.position, centre)
  for (let bar = 0; bar < 2.5; bar += barsPerStep) tick(game)
  check('two bars beside him free him', battle.captive.isFree && battle.heroesFreed.includes('osric'))
}

const hits = () => {
  const game = start(4, 'wanderer')
  const { battle, player } = game
  Object.assign(battle, { stage: 'fightingBoss' })
  const arena = mapOf(battle).arena.position
  Object.assign(player.position, arena)
  const boss = createEnemy('theCollector', { x: arena.x + 12, z: arena.z }, 0)
  const hurtWith = (damage: number) => {
    battle.enemies = [{ ...boss, position: { ...player.position } }]
    battle.secondsProtected = 0
    battle.twist.sack = 8
    const events = updateBattle(battle, player, (game.bar += barsPerStep), step)
    battle.health = battle.fullHealth
    return { events, damage }
  }
  const touches = [1, 2, 3, 4].map(() => hurtWith(traits.theCollector.touchDamage * damageGrowth(battle)).events.twist.filter(({ kind }) => kind === 'pocketed').length)
  check("each of four hits of the Collector pockets the sack", touches.join() === '1,1,1,1', touches.join())
}

const atLamp = (game: Game) => {
  const { battle, player } = game
  const lamp = battle.twist.lamps.find((each: any) => isAwaited(each, barOfSong(game)))
  if (lamp && barOfSong(game) >= lamp.burnBar) {
    battle.twist.sack = 20
    Object.assign(player.position, lamp.position)
  }
}

const winRealm = (game: Game) => {
  const { battle, player } = game
  tickUntil(game, () => {
    atLamp(game)
    return battle.quest.isComplete
  }, 400)
  Object.assign(player.position, mapOf(battle).arena.position)
  tickUntil(game, () => battle.stage === 'fightingBoss')
  battle.twist.sack = 0
  tick(game)
  livingBosses(battle).forEach((each) => (each.health = 0))
  tick(game)
  if (battle.realmIndex === realmCount - 1) return
  const next = battle.realmIndex + 1
  tickUntil(game, () => {
    battle.enhancementsWaiting = 0
    if (battle.stage === 'bossDefeated') Object.assign(player.position, mapOf(battle).exit)
    return battle.realmIndex === next
  })
}

const wholeRun = () => {
  const before = currentProfile()
  const locked = itemsUnlockedBy(before)
  check("Bone Flute and Scholar's Quill start locked", !locked.includes('boneFlute') && !locked.includes('scholarsQuill'))
  check('slaying the Collector unlocks the Bone Flute', itemsUnlockedBy({ ...before, slain: { theCollector: 1 } }).includes('boneFlute'))
  check("fullSack unlocks the Scholar's Quill", itemsUnlockedBy({ ...before, feats: ['fullSack'] }).includes('scholarsQuill'))
  const nineteen = start(0, 'wanderer')
  nextSong(nineteen)
  tickUntil(nineteen, () => barOfSong(nineteen) === 21)
  nineteen.battle.twist.sack = 19
  Object.assign(nineteen.player.position, nineteen.battle.twist.lamps[0].position)
  tickUntil(nineteen, () => nineteen.battle.twist.sack === 0, 1)
  check('19 delivered is not a full sack', !nineteen.battle.feats.includes('fullSack'))
  const game = start(0, 'wanderer')
  const { battle } = game
  for (let realm = 0; realm < realmCount; realm++) winRealm(game)
  check('the run is won from realm 1 to 5', battle.outcome === 'victorious' && battle.realmIndex === realmCount - 1, battle.outcome)
  check('fullSack was achieved once', battle.feats.filter((feat: string) => feat === 'fullSack').length === 1, battle.feats.join(' '))
  const { hero, gold, slain, itemsSeen, evolved, loadout, feats, levelId, realmIndex, secondsSurvived } = battle
  const unlocked = recordRun({ hero, gold, slain, itemsSeen, evolved, loadout, feats, journey: { levelId, realmIndex, secondsSurvived, isVictory: true } })
  const record = currentProfile().levelRecords.smugglersRun
  check('the win is recorded', record?.wins === 1 && record.furthestRealm === realmCount - 1)
  check('the run unlocks both prizes', unlocked.includes('boneFlute') && unlocked.includes('scholarsQuill'), unlocked.join(' '))
}

export const main = async () => {
  const begin = performance.now()
  osricHimself()
  for (const seed of ['SMUGGLE1', 'SMUGGLE2', 'SMUGGLE3', 'SMUGGLE4', 'SMUGGLE5']) hiddenWall(seed)
  hits()
  wholeRun()
  console.log(failures ? `${failures} FAILED` : 'all passed', `in ${Math.round((performance.now() - begin) / 1000)} s`)
  if (failures) process.exitCode = 1
}
