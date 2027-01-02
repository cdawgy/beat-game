import { aimed, bearing, circle, line, move, onward, starburst, turned } from '../../world/strikeShapes'
import { through } from '../aim'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const clawSpacing = 3.6
const claws = [-1, 0, 1]
const rays = 5
const rayFrom = 4
const rayLength = 8
const shardRadius = 2.2
const homeRadius = 4

export const rayAngle = (aim: number, ray: number) => aim + (ray * Math.PI * 2) / rays

export const obsidianJaguar: Boss = {
  description: 'Pounces to the beat, rakes you with three claws and lands to burst into five shards that come back. At half its health its tail shatters and it bursts into night glass.',
  health: 12500, touchDamage: 18, strikeDamage: 26, radius: 1.8, hop: 0.75, shoveability: 0, worth: 0, comfortableDistance: 6, mostAtOnce: 1, turns: true,
  phrases: [
    move('pounce', (boss, player, note, notes, { before }) => {
      const here = before[0]?.centre ?? boss.position
      if (note === notes - 1) return [circle('slam', here, 7)]
      return [note === 2 ? circle('slam', here, 4) : circle('leap', player, 4)]
    }),
    move('claws', (boss, player, note) => {
      const across = bearing(boss.position, player) + Math.PI / 2
      return claws.map((claw) =>
        note % 2 ? through('beam', onward(player, across + Math.PI / 2, claw * clawSpacing), across, 24, 1.6) : aimed('beam', boss.position, player, 24, 1.6, claw * 0.2),
      )
    }),
    move('shatter', (_, __, note, notes, { aim, target, arena, before }) => {
      const home = wellInside(target, arena, homeRadius)
      if (!before.length) return [circle('leap', home, homeRadius)]
      if (note === notes - 1) return [circle('slam', home, homeRadius)]
      return Array.from({ length: rays }, (_, ray) => {
        const angle = rayAngle(aim, ray)
        return note % 2 ? line('beam', onward(home, angle, rayFrom), turned(angle), rayLength, 1.6) : circle('slam', onward(home, angle, rayFrom + rayLength), shardRadius)
      })
    }),
  ],
  belowHalf: [
    move('nightGlass', (boss, _, note, __, start) => starburst(nextDashFrom(boss, start), 14, note * 0.22)),
  ],
}
