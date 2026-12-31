import { createBattle, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer } from 'SRC/world/player'
import { createEnemy, traits } from 'SRC/world/creatures'
import { mapOf, roomAt } from 'SRC/world/mapOf'
import { reachableFrom, cellUnder } from 'SRC/world/routes'
import { canBreakWall } from 'SRC/world/captive'
import { barsUntilComfort, freezeAround } from 'SRC/world/coldComfort'
import { createEvents } from 'SRC/world/state'
import { northernGale } from 'SRC/world/twists/northernGale/northernGale'
import { arenaObstacles } from 'SRC/world/twists/northernGale/fight'

// The finish of level 8: Neve, her hiding place, the feat `longRide` and where a chest falls.
const step = 1 / 30
const barsPerSecond = 150 / 240
let failed = 0
const check = (what: string, isRight: boolean) => {
  if (isRight) return
  failed += 1
  console.log(`FAILED: ${what}`)
}

const start = (seed: string, realmIndex = 3, hero = 'neve') => {
  const player = createPlayer()
  const battle: any = createBattle(1, player, { levelId: 'northWindRoad', realmIndex, isAtBoss: false, seed, hero } as any)
  return { battle, player, bar: 1 }
}
type Run = ReturnType<typeof start>

// Moves the hero along or against the wind by hand, with nothing else alive.
const advance = (run: Run, pace: number) => {
  const { battle, player } = run
  run.bar += barsPerSecond * step
  const { heading, strength } = battle.twist
  const speed = strength > 0 ? pace : 0
  player.position.x += heading.x * speed * step
  player.position.z += heading.z * speed * step
  player.velocity.x = heading.x * speed
  player.velocity.z = heading.z * speed
  player.steering = speed ? 1 : 0
  updateBattle(battle, player, run.bar, step)
  battle.enemies = []
  battle.strikes = []
  battle.health = battle.fullHealth
}

const until = (run: Run, pace: number, isDone: () => boolean, bars = 70) => {
  const end = run.bar + bars
  while (run.bar < end && !isDone()) advance(run, pace)
  return isDone()
}

const hidingPlace = () => {
  const run = start('NEVE1')
  const { battle, player } = run
  check('Neve waits in the Aurora Fields', battle.captive?.hero === 'neve')
  check('the wall is shut at first', !canBreakWall(battle, player.position))
  until(run, -6, () => battle.twist.upwind >= 47)
  check('47 units against the wind do not open it', !canBreakWall(battle, player.position))
  check('55 units against the wind open it', until(run, -6, () => canBreakWall(battle, player.position), 10))
  until(run, 0, () => battle.twist.strength === 0, 40)
  check('it stays open after its own gale', canBreakWall(battle, player.position))
  until(run, 0, () => battle.twist.strength > 0, 40)
  check('it is open in the next gale', canBreakWall(battle, player.position))
  until(run, 0, () => battle.twist.strength === 0, 40)
  check('it shuts when the next gale ends', !canBreakWall(battle, player.position))
  check('it can be opened again', until(run, -6, () => canBreakWall(battle, player.position), 80))
}

const cells = () => {
  let shut = 0
  for (let seed = 1; seed <= 40; seed++) {
    const { battle } = start(`NEVE${seed}`)
    const { wall, facing, centre } = battle.captive.cell
    const before = reachableFrom(mapOf(battle).rooms, mapOf(battle).start, 1.2)
    check(`seed ${seed}: the wall can be walked up to`, before[cellUnder({ x: wall.x + facing.x * 1.8, z: wall.z + facing.z * 1.8 })] === 1)
    if (!before[cellUnder(centre)]) shut += 1
    battle.captive.isWallBroken = true
    const map = mapOf(battle)
    check(`seed ${seed}: the cell can be entered`, reachableFrom(map.rooms, map.start, 1.2)[cellUnder(centre)] === 1 && roomAt(map, centre) > 2)
  }
  check('the cell is shut off before the wall breaks', shut === 40)
}

const feat = () => {
  const clean = start('NEVE2', 0, 'wanderer')
  until(clean, 17, () => clean.battle.feats.includes('longRide'), 40)
  check('a clean ride of 80 earns longRide', clean.battle.feats.filter((each: string) => each === 'longRide').length === 1)
  const hurt = start('NEVE2', 0, 'wanderer')
  until(hurt, 17, () => hurt.battle.twist.ride > 40, 40)
  northernGale.whenHurt!(hurt.battle, hurt.player.position, createEvents(), 5)
  until(hurt, 17, () => hurt.battle.twist.ride > 100, 8)
  check('a ride with a hit in it earns nothing', hurt.battle.twist.ride > 80 && !hurt.battle.feats.includes('longRide'))
}

const comfort = () => {
  const { battle, player } = start('NEVE3', 0)
  const at = (kind: any, away: number) => createEnemy(kind, { x: player.position.x + away, z: player.position.z }, 0)
  const near = at('footman', 3), charging = at('charger', -5), far = at('footman', 11), boss = at('whiteElk', 4)
  charging.dash = { heading: { x: 1, z: 0 }, distanceLeft: 20, speed: 20, width: 2 }
  battle.enemies = [near, charging, far, boss]
  battle.previousBar = 2
  const events = createEvents()
  freezeAround(battle, player.position, events)
  check('near enemies freeze for a bar', near.rootedUntilBar === 3 && charging.rootedUntilBar === 3 && charging.dash === null)
  check('far enemies do not', far.rootedUntilBar === 0 && far.slowedSecondsLeft === 0)
  check('a boss is only chilled', boss.rootedUntilBar === 0 && boss.slowedShare > 0)
  check('it shows and sounds', events.blasts.length === 1 && events.cues.length === 1)
  battle.previousBar = 9.9
  freezeAround(battle, player.position, events)
  check('not again within 8 bars', events.blasts.length === 1)
  waitOutPause(battle, 19.9)
  check('a pause does not bring it back', barsUntilComfort(battle) > 0)
  battle.previousBar += 0.2
  freezeAround(battle, player.position, events)
  check('again after 8 bars', events.blasts.length === 2)
  // Through the real rules: an enemy that touches her freezes.
  const real = start('NEVE3', 0)
  const toucher = createEnemy('footman', { ...real.player.position }, 0)
  real.battle.enemies = [toucher]
  let seen = createEvents()
  for (let t = 0; t < 3 && !seen.blasts.length; t += step) seen = updateBattle(real.battle, real.player, (real.bar += barsPerSecond * step), step)
  check('a touch sets it off', seen.damageTaken > 0 && seen.blasts.length === 1 && toucher.rootedUntilBar > real.bar)
  const other = start('NEVE3', 0, 'wanderer')
  freezeAround(other.battle, other.player.position, events)
  check('nobody else has it', events.blasts.length === 2)
}

const chest = () => {
  const { battle } = start('NEVE4', 3)
  Object.assign(battle.twist, { isFighting: true, stones: 5 })
  for (const stone of arenaObstacles(mapOf(battle), 5)) {
    const spot = northernGale.dropSpot!(battle, { x: stone.position.x + 0.3, z: stone.position.z })
    check('a chest does not stay inside a stone', Math.hypot(spot.x - stone.position.x, spot.z - stone.position.z) > stone.radius + 0.7)
    check('and it can be walked to', roomAt(mapOf(battle), spot) > 0.5)
  }
}

export const main = async () => {
  for (const part of [hidingPlace, cells, feat, comfort, chest]) part()
  console.log(failed ? `${failed} checks failed` : 'all passed')
}
