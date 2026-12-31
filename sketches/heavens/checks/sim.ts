import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle, waitOutPause } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { mapOf, sealedMapOf, roomAt, kindAt } from 'SRC/world/mapOf'
import { questTargets } from 'SRC/world/quests/questTargets'
import { cellUnder } from 'SRC/world/routes'
export const step = 1 / 40, barsPerSecond = 132 / 240
export const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
export type Sim = { battle: any; player: any; bar: number; t: number; events: any; falls: any[]; slowest: number; times: number[]; spawnedBadly: number; leftHanging: number; waves: any[] }
export const play = (seed: string, random: number, steer: (sim: Sim) => { x: number; z: number }, { hero = 'wanderer', seconds = 200, isUndying = true, isAtBoss = false, watch }: { hero?: string; seconds?: number; isUndying?: boolean; isAtBoss?: boolean; watch?: (sim: Sim) => boolean | void } = {}) => {
  seedRandom(random)
  const player = createPlayer(), firstBar = Math.random() * 3
  const battle: any = createBattle(firstBar, player, { levelId: 'stairwayToDawn', realmIndex: 0, isAtBoss, seed, hero } as any)
  const sim: Sim = { battle, player, bar: firstBar, t: 0, events: null, falls: [], slowest: 0, times: [], spawnedBadly: 0, leftHanging: 0, waves: [] }
  const plan = sealedMapOf(battle).climb!
  const known = new Set<any>()
  for (; sim.t < seconds && battle.outcome !== 'victorious'; sim.t += step) {
    const direction = steer(sim), before = battle.climb.wavesFallen, health = battle.health
    sim.bar += barsPerSecond * step
    const at = performance.now()
    movePlayer(player, battle, direction, step)
    const events = (sim.events = updateBattle(battle, player, sim.bar, step))
    const took = performance.now() - at
    sim.times.push(took); sim.slowest = Math.max(sim.slowest, took)
    for (const enemy of battle.enemies) { if (known.has(enemy)) continue; known.add(enemy); if (battle.stage !== 'travelling') continue; const due = plan.fallsInWave[cellUnder(enemy.position)] - before; if (due > 0 && due <= 2) sim.spawnedBadly++ }
    if (events.playerFell) sim.falls.push({ wave: events.groundFell, from: events.playerFell, to: { ...player.position }, room: roomAt(mapOf(battle), player.position), due: plan.fallsInWave[cellUnder(player.position)], lost: events.damageTaken, away: Math.hypot(events.playerFell.x - player.position.x, events.playerFell.z - player.position.z) })
    if (events.groundFell !== null) {
      const over = ({ x, z }: any) => kindAt(mapOf(battle), { x, z }) === 'deepWater'
      sim.waves.push({ wave: events.groundFell, bar: sim.bar, dead: events.deaths.length, golden: battle.enemies.filter((e: any) => e.isElite).length })
      sim.leftHanging += battle.enemies.filter((e: any) => over(e.position)).length + battle.breakables.filter((b: any) => over(b.position)).length + battle.placed.filter((b: any) => over(b.position)).length + battle.strikes.filter((b: any) => over(b.centre)).length + battle.pickups.filter((p: any) => over(p.position) && !p.isChasing).length
    }
    if (watch?.(sim)) break
    if (isUndying) { battle.health = battle.fullHealth; battle.outcome === 'defeated' && (battle.outcome = 'undecided') }
    while (hasChestWaiting(battle)) openEnhancement(battle)
    while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest')
  }
  return sim
}
export const seeds = Array.from({ length: 40 }, (_, n) => `CLIMB${n}`)
export const still = () => ({ x: 0, z: 0 })
export const toward = (from: any, to: any) => { const d = Math.hypot(to.x - from.x, to.z - from.z); return d < 1 ? { x: 0, z: 0 } : { x: (to.x - from.x) / d, z: (to.z - from.z) / d } }
export const targetOf = (sim: Sim) => questTargets(sim.battle, sim.player.position)[0]?.position
export { waitOutPause, mapOf, sealedMapOf, roomAt, kindAt }
