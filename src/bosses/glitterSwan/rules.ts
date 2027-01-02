import { aimed, arc, circle, line, move, onward, riding, starburst, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { nextDashFrom, wellInside } from '../footwork'

const compass = [0, 1, 2, 3].map((quarter) => (quarter * Math.PI) / 2)
const trackInside = 5
const trackOutside = 11
const track = 8
const strokesPerArc = 4

export const glitterSwan: Boss = {
  description: 'Scatters mirror shot, drops the spotlight on you and skates a figure: once round you, and then straight through the middle. At half its health the mirrors come off its flanks and fly around it, and it begins to glide.',
  health: 2700, touchDamage: 18, strikeDamage: 26, radius: 2.6, hop: 0.45, shoveability: 0, worth: 0, comfortableDistance: 9, mostAtOnce: 1, turns: true,
  phrases: [
    move('mirrorBall', (boss, _, note) => starburst(boss.position, 8, note * 0.39)),
    move('figure', (_, __, note, notes, { aim, target, roll, arena }) => {
      const centre = wellInside(target, arena, trackOutside)
      const way = roll < 0.5 ? 1 : -1
      const outset = aim + Math.PI
      if (note === notes - 1) return [riding(line('beam', onward(centre, outset, trackOutside), turned(aim), trackOutside * 2, 7), onward(centre, outset, track), onward(centre, aim, track))]
      const sweep = (Math.PI * 2) / (notes - 1)
      const strokes = Array.from({ length: strokesPerArc }, (_, stroke) => onward(centre, outset + way * sweep * (note + (stroke + 1) / strokesPerArc), track))
      return [riding(arc(centre, outset + way * sweep * (note + 0.5), sweep / 2, trackInside, trackOutside), ...strokes)]
    }),
    move('spotlight', (_, player, note, notes) => [circle('slam', player, 3.8), ...(note === notes - 1 ? compass.map((angle) => circle('slam', onward(player, angle, 8), 3.5)) : [])]),
  ],
  belowHalf: [
    move('glide', (boss, player, note, notes, start) => (note === notes - 1 ? [aimed('dash', nextDashFrom(boss, start), player, 34, 5)] : [1.57, -1.57].map((aside) => aimed('beam', boss.position, player, 30, 1.6, aside)))),
  ],
}
