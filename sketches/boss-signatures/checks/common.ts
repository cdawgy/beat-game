import { drawUpgradeChoices } from 'SRC/world/arsenal'
import { createBattle, hasChestWaiting, openEnhancement, takeUpgrade, updateBattle } from 'SRC/world/battle'
import { createPlayer, movePlayer } from 'SRC/world/player'
import { currentRealm } from 'SRC/world/progress'
import { mapOf, roomAt } from 'SRC/world/mapOf'
import { livingBosses } from 'SRC/world/creatures'
import { isInside } from 'SRC/world/strikes'
export { mapOf, roomAt, livingBosses, isInside, currentRealm, updateBattle, movePlayer, createBattle, createPlayer }
export const step = 1 / 40
export const seedRandom = (state: number) => { Math.random = () => { state = (state + 0x6d2b79f5) | 0; let m = Math.imul(state ^ (state >>> 15), 1 | state); m = (m + Math.imul(m ^ (m >>> 7), 61 | m)) ^ m; return ((m ^ (m >>> 14)) >>> 0) / 4294967296 } }
export const settle = (battle: any) => { while (hasChestWaiting(battle)) openEnhancement(battle); while (battle.levelUpsWaiting) takeUpgrade(battle, drawUpgradeChoices(battle.loadout, battle.unlocked)[0] ?? 'rest') }
const still = { x: 0, z: 0 }
const choices = [still, ...Array.from({ length: 16 }, (_, i) => ({ x: Math.sin(i / 16 * Math.PI * 2), z: Math.cos(i / 16 * Math.PI * 2) }))]
export const createCircler = () => (battle: any, player: any, bar: number, perSecond: number, t: number) => {
  const map = mapOf(battle), { arena } = map
  if (battle.stage === 'travelling') return { x: Math.max(-1, Math.min(1, (arena.position.x - player.position.x) / 2)), z: -1 }
  const boss = livingBosses(battle)[0]
  if (!boss || battle.twist?.isHushed) return still
  const way = Math.floor(t / 7) % 2 ? 1 : -1
  const angle = Math.atan2(player.position.x - boss.position.x, player.position.z - boss.position.z) + way * 0.9
  let goal = { x: boss.position.x + Math.sin(angle) * 6.5, z: boss.position.z + Math.cos(angle) * 6.5 }
  const out = Math.hypot(goal.x - arena.position.x, goal.z - arena.position.z)
  if (out > 20) goal = { x: arena.position.x + (goal.x - arena.position.x) * 20 / out, z: arena.position.z + (goal.z - arena.position.z) * 20 / out }
  const d = Math.hypot(goal.x - player.position.x, goal.z - player.position.z) || 1
  return { x: (goal.x - player.position.x) / d * 0.75, z: (goal.z - player.position.z) / d * 0.75 }
}
export const createBot = (reactionBars: number) => {
  let held = still, until = 0
  let roll = 12345
  const random = () => ((roll = (roll * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff)
  return (battle: any, player: any, bar: number, perSecond: number, t: number) => {
    const map = mapOf(battle), { arena } = map
    if (battle.stage === 'travelling') return { x: Math.max(-1, Math.min(1, (arena.position.x - player.position.x) / 2)), z: -1 }
    const hushed = battle.twist?.isHushed
    if (hushed) return still
    if (t < until) return held
    until = t + 0.1 + random() * 0.1
    const boss = livingBosses(battle).sort((a: any, b: any) => Math.hypot(a.position.x - player.position.x, a.position.z - player.position.z) - Math.hypot(b.position.x - player.position.x, b.position.z - player.position.z))[0]
    if (!boss) return still
    const seen = battle.strikes.filter((s: any) => !s.hasLanded && bar >= s.callBar + reactionBars)
    const speed = 12
    let best = still, bestScore = Infinity
    for (const way of choices) for (const lasts of way === still ? [0] : [0.15, 0.35, 0.7]) {
      const at = (seconds: number) => ({ x: player.position.x + way.x * speed * Math.min(seconds, lasts), z: player.position.z + way.z * speed * Math.min(seconds, lasts) })
      let score = random() * 0.3
      for (const s of seen) { const wait = (s.hitBar - bar) / perSecond; if (isInside(s, at(wait))) score += 30 / (0.3 + wait) * (s.effect === 'shot' ? 0.5 : 1) }
      for (const s of battle.enemyShots) for (const wait of [0.1, 0.25, 0.4, 0.6]) { const p = at(wait); if (Math.hypot(s.position.x + s.heading.x * 21 * wait - p.x, s.position.z + s.heading.z * 21 * wait - p.z) < 1.3) score += 25 / (0.3 + wait) }
      const end = at(lasts || 0.2)
      for (const e of battle.enemies) { const gap = Math.hypot(e.position.x - end.x, e.position.z - end.z); const near = e === boss ? 3.6 : 1.6; if (gap < near) score += (near - gap) * 12 }
      const away = Math.hypot(boss.position.x - end.x, boss.position.z - end.z)
      score += Math.abs(away - 6.5) * 0.7
      const room = roomAt(map, end); if (room < 2) score += (2 - room) * 30
      score += Math.max(0, Math.hypot(end.x - arena.position.x, end.z - arena.position.z) - 18) * 1.5
      if (score < bestScore) { bestScore = score; best = way }
    }
    return (held = best)
  }
}
