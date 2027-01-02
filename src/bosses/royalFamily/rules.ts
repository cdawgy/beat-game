import { headingBetween, type Point } from '../../world/maths'
import type { Landmark } from '../../world/realmMap'
import { circle, move, starburst, type Shape } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { toward, wellInside } from '../footwork'

const longestLead = 20
const longestNoteGap = 0.9
const roomAtWall = 2
const shortestLead = 4
const landsBehind = 6
const handHold = 6
const handReach = 5
const claspPace = 3

const lastSeen = new WeakMap<Landmark, { callBar: number; hero: Point }>()
export const watchers = new WeakSet<Shape>()

const pastThePlayer = (from: Point, player: Point, reach: number): Point => {
  const heading = headingBetween(from, player)
  return { x: player.x + heading.x * reach, z: player.z + heading.z * reach }
}

const leadSince = (arena: Landmark, player: Point, note: number, callBar: number): Point => {
  const before = lastSeen.get(arena)
  lastSeen.set(arena, { callBar, hero: { ...player } })
  if (!note || !before || callBar <= before.callBar || callBar - before.callBar > longestNoteGap) return { x: 0, z: 0 }
  const bars = callBar - before.callBar
  const moved = { x: (player.x - before.hero.x) / bars, z: (player.z - before.hero.z) / bars }
  return toward({ x: 0, z: 0 }, moved, longestLead)
}

export const royalFamily: Boss = {
  description: 'Two crowned dancers. They swap places by leaping, one lands where you stand and the other where you are going. At half their health their burning capes fall away and they take hands.',
  health: 6250, touchDamage: 22, strikeDamage: 30, radius: 1.5, hop: 0.8, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 2, turns: true,
  phrases: [
    move('leapfrog', (boss, player) => [circle('leap', pastThePlayer(boss.position, player, 6), 3.8)]),
    move('curtsey', (boss, player, note) => (note % 2 ? [circle('slam', player, 3.4), ...starburst(boss.position, 7, note * 0.4)] : [circle('leap', player, 3.8)])),
    move('cutsIn', (boss, player, note, _, { arena, callBar }) => {
      const lead = leadSince(arena, player, note, callBar)
      if (note % 2 === 0) return [circle('leap', player, 3.8)]
      const goesTo = Math.hypot(lead.x, lead.z) < shortestLead ? pastThePlayer(boss.position, player, landsBehind) : { x: player.x + lead.x, z: player.z + lead.z }
      const ahead = circle('leap', wellInside(goesTo, arena, roomAtWall), 3.8)
      watchers.add(ahead)
      return [ahead]
    }),
  ],
  step: ({ isBelowHalf, position, kind }, _, stride, { others }) => {
    if (!isBelowHalf) return null
    const [first, second] = others.filter((other) => other.kind === kind)
    if (second?.position !== position) return null
    const gap = Math.hypot(first.position.x - position.x, first.position.z - position.z)
    return gap > handHold ? toward(position, first.position, Math.min(stride * claspPace, gap - handReach)) : null
  },
}
