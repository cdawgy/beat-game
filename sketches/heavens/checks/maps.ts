import { planClimb } from 'SRC/world/climb/climbMap'
import { groundLeft } from 'SRC/world/climb/fallenGround'
import { brokenStair } from 'SRC/world/realms/brokenStair'
import { reachableFrom, cellUnder } from 'SRC/world/routes'
import { heightAt, kindAt, roomAt } from 'SRC/world/mapOf'
export const main = ([seed]: string[]) => {
  const t = performance.now(), map = planClimb(seed ?? 'K7QF2M', brokenStair, 0), plan = map.climb!
  console.log('plan ms', (performance.now() - t).toFixed(0), 'obstacles', map.obstacles.length, 'radius', map.radius, plan.islands, plan.summit, map.start)
  const marks = '.12345678abcdefghABCDEFGH'
  for (let row = 0; row < 336; row += 3) { let line = ''; for (let column = 80; column < 256; column += 2) { const cell = row * 336 + column; line += map.kinds[cell] === 0 ? ' ' : plan.fallsInWave[cell] ? marks[plan.fallsInWave[cell]] : '.' } if (line.trim()) console.log(line.trimEnd()) }
  console.log('heights', [...plan.islands, plan.summit].map(({ centre }) => heightAt(map, centre).toFixed(2)), 'start', heightAt(map, map.start).toFixed(2), 'hills', map.kinds.filter((k) => k === 3).length, 'max', Math.max(...map.heights))
  let worst = 0, stranded = 0, total = 0, most = 0
  for (let s = 0; s < 20; s++) {
    const m = planClimb('SEED' + s, brokenStair, 0), p = m.climb!
    for (let w = 1; w <= 24; w++) {
      const t0 = performance.now(), g = groundLeft(m, w); worst = Math.max(worst, performance.now() - t0)
      const seen = reachableFrom(g.rooms, p.summit.centre, 1)
      let lost = 0, all = 0
      g.kinds.forEach((k, c) => { if (!k) return; all++; if (g.rooms[c] >= 0.7 && !seen[c]) lost++ })
      stranded += lost; total += all; most = Math.max(most, lost)
    }
  }
  console.log('groundLeft worst ms', worst.toFixed(1), 'cut off cells mean', (stranded / 480).toFixed(1), 'most', most, 'of', (total / 480).toFixed(0))
}
