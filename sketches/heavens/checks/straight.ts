import { planClimb } from 'SRC/world/climb/climbMap'
import { brokenStair } from 'SRC/world/realms/brokenStair'
import { walk } from 'SRC/world/walking'
import { roomAt } from 'SRC/world/mapOf'
export const main = ([count = '150', first = '0']: string[]) => {
  let pinned = 0, runs = 0, longest = 0; const where: string[] = []
  for (let n = +first; n < +first + +count; n++) {
    const map = planClimb('S' + n, brokenStair, 0), { islands, summit } = map.climb!
    islands.forEach((island, i) => { const goal = (islands[i + 1] ?? summit).centre
      for (let a = 0; a < 24; a++) { const r = a % 2 ? 31 : 20, p = { x: island.centre.x + Math.sin(a / 24 * 6.283) * r, z: island.centre.z + Math.cos(a / 24 * 6.283) * r }
        if (roomAt(map, p) < 0.7) continue
        runs++; let t = 0
        for (; t < 25 && Math.hypot(goal.x - p.x, goal.z - p.z) > 26; t += 1 / 40) { const d = Math.hypot(goal.x - p.x, goal.z - p.z); walk(map, p, (goal.x - p.x) / d * 0.3, (goal.z - p.z) / d * 0.3, 0.7) }
        longest = Math.max(longest, t < 25 ? t : 0)
        if (t >= 25) { pinned++; if (where.length < 8) where.push(`S${n} island ${i} from ${a} at ${(p.x - island.centre.x).toFixed(1)},${(p.z - island.centre.z).toFixed(1)}`) } } })
  }
  console.log({ runs, pinned, where, longestSeconds: longest })
}
