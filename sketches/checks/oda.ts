import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { mapOf } from 'SRC/world/mapOf'
import { createFlowField, headingToGoal } from 'SRC/world/flowField'
import { dropPickup } from 'SRC/world/pickups'
import { gemValue } from 'SRC/world/ripening'

// `node sketches/heavens/checks/run.mjs ../../checks/oda.ts [seeds...]`: Oda's hiding place (sought on purpose, and never opened by a player who just finishes the fields) and her ripening gems.
const step = 1 / 30
const barsPerSecond = 126 / 240
const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }

const seek = (n: number, hero: string, away: number) => {
  seedRandom(n * 977)
  const player = createPlayer()
  let bar = 0.3
  const battle: any = createBattle(bar, player, { levelId: 'greenReturn', realmIndex: 2, isAtBoss: false, seed: `ODA${n}`, hero } as any)
  const { cell } = battle.captive
  const wait = { x: cell.wall.x + cell.facing.x * away, z: cell.wall.z + cell.facing.z * away }
  const by = { x: cell.wall.x + cell.facing.x * 3, z: cell.wall.z + cell.facing.z * 3 }
  const out: any = { patches: battle.twist.thinGround.patches.length, grown: 0, opened: 0, broken: 0, freed: 0, mostGreen: 0 }
  let field: any, key = '', escape = 0, checkAt = 3, escapeUntil = 0, last = { x: 0, z: 0 }
  const distanceTo = (p: any) => Math.hypot(p.x - player.position.x, p.z - player.position.z)
  const walkTo = (goal: any, close: number) => {
    if (distanceTo(goal) < close) return { x: 0, z: 0 }
    const map = mapOf(battle), name = `${Math.round(goal.x)},${Math.round(goal.z)}`
    if (name !== key || field.map !== map) { field = createFlowField(map, goal, 300); key = name }
    return headingToGoal(field, player.position, goal)
  }
  for (let t = 0; t < 420; t += step) {
    const { thinGround } = battle.twist
    const isOpen = battle.previousBar < thinGround.openUntilBar
    let goal = by, close = 1.5
    if (battle.captive.isWallBroken) { goal = cell.centre; close = 1 }
    else if (isOpen) { goal = by; close = 0.5 }
    else if (thinGround.hasGrown) { goal = wait; close = 2 }
    let direction = walkTo(goal, close)
    if (!thinGround.hasGrown && !isOpen && !battle.captive.isWallBroken && distanceTo(by) < 9) direction = { x: Math.sin(t), z: Math.cos(t) }
    if (t > checkAt) { if (distanceTo(goal) > 6 && Math.hypot(last.x - player.position.x, last.z - player.position.z) < 1) { escapeUntil = t + 1.2; escape += 2.4 } checkAt = t + 3; last = { ...player.position } }
    if (t < escapeUntil) direction = { x: Math.sin(escape), z: Math.cos(escape) }
    bar += barsPerSecond * step
    movePlayer(player, battle, direction, step)
    const events = updateBattle(battle, player, bar, step)
    out.mostGreen = Math.max(out.mostGreen, thinGround.patches.filter((patch: number) => battle.twist.patches[patch] === 1).length)
    if (thinGround.hasGrown) out.grown ||= Math.round(t)
    if (battle.previousBar < thinGround.openUntilBar) out.opened ||= Math.round(t)
    if (events.wallBroken) out.broken = Math.round(t)
    if (events.heroFreed) { out.freed = Math.round(t); break }
    battle.health = battle.fullHealth
    if (battle.outcome === 'defeated') battle.outcome = 'undecided'
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  return out
}

const ripening = (hero: string) => {
  const player = createPlayer()
  const battle: any = createBattle(1, player, { levelId: 'dragonRoad', realmIndex: 0, isAtBoss: false, seed: 'GEM', hero } as any)
  battle.pickups = []
  dropPickup(battle, 'gem', { x: 99, z: 99 }, 10)
  const gem = battle.pickups[0]
  const values = [gemValue(battle, gem)]
  waitOutPause(battle, 9)
  values.push(gemValue(battle, gem))
  battle.previousBar = 12.9
  values.push(gemValue(battle, gem))
  battle.previousBar = 13.1
  values.push(gemValue(battle, gem))
  return values.join(' ')
}

export const main = ([away = '20', ...seeds]: string[]) => {
  console.log('a gem of 10 when dropped, after an 8 bar pause, after 3.9 bars, after 4.1 bars: Oda', ripening('oda'), '| wanderer', ripening('wanderer'))
  for (const n of (seeds.length ? seeds.map(Number) : [1, 2, 3, 4, 5])) console.log(`seed ${n}:`, JSON.stringify(seek(n, 'wanderer', Number(away))))
}
