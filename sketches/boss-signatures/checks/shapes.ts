import { createHash } from 'node:crypto'
import { bossLooks } from 'SRC/scene/creatures/catalogue'
import { sculpt } from 'SRC/scene/creatures/creature'
const hashOf = (creature: any) => {
  const g = sculpt(creature); const names = ['position', 'normal', 'color', 'flapWeight']; const count = g.getAttribute('position').count
  const triangles: string[] = []
  for (let v = 0; v < count; v += 3) triangles.push([0, 1, 2].flatMap((c) => names.flatMap((n) => { const a = g.getAttribute(n); return Array.from({ length: a.itemSize }, (_, i) => a.array[(v + c) * a.itemSize + i].toFixed(4).replace('-0.0000', '0.0000')) })).join())
  return `${count} ${createHash('sha1').update(triangles.sort().join('|')).digest('hex').slice(0, 14)} ${JSON.stringify([creature.gait, creature.scale, creature.burst, creature.isGhostly])}`
}
export const main = () => { for (const [kind, look] of Object.entries(bossLooks)) console.log(kind, hashOf(look)) }
