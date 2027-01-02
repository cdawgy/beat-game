import { distanceBetween, type Point } from '../../world/maths'
import { aimed, bearing, circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Enemy } from '../../world/state'
import type { Boss } from '../boss'
import { nextDashFrom } from '../footwork'

const fork = 0.3
const wholeAntler = 22
const snappedAntler = 11
const wholeFan = 30
const snappedFan = 15
const antlerWidth = 2
const tineLength = 7
const tineWidth = 1.8
const spareTine = { side: 1, out: 6 }
const tines = [{ side: -1, out: 9 }, { side: 1, out: 14 }, { side: -1, out: 19 }, spareTine]
const roots = new WeakMap<Enemy, Point>()

export const whiteElk: Boss = {
  description: 'Lowers a fan of shining antlers, grows them along the road to close round you, then gallops and kicks up the snow. At half his health one antler snaps and hangs, and that side reaches half as far.',
  health: 2100, touchDamage: 20, strikeDamage: 34, radius: 1.9, hop: 0.6, shoveability: 0, worth: 0, comfortableDistance: 8, mostAtOnce: 1, turns: true,
  phrases: [
    move('antlers', (boss, player, note) =>
      (note % 2 ? [-0.45, 0, 0.45] : [-0.7, -0.25, 0.25, 0.7]).map((aside) => aimed('beam', boss.position, player, boss.isBelowHalf && aside < 0 ? snappedFan : wholeFan, antlerWidth, aside))),
    move('gallop', (boss, player, note, _, start) => [note % 2 ? circle('slam', player, 3.5) : aimed('dash', nextDashFrom(boss, start), player, 34, 4)]),
    move('caught', (boss, _, note, notes, { aim, before }) => {
      if (!before.length) roots.set(boss, { ...boss.position })
      const root = roots.get(boss) ?? boss.position
      const reach = (side: number) => (boss.isBelowHalf && side < 0 ? snappedAntler : wholeAntler)
      const along = (side: number, out: number) => onward(root, aim + side * fork, out)
      const closing = () => {
        const from = along(-1, reach(-1))
        const to = along(1, reach(1))
        return line('beam', from, turned(bearing(from, to)), distanceBetween(from, to), antlerWidth)
      }
      const last = note === notes - 1 ? [closing()] : []
      if (!before.length) return [...[-1, 1].map((side) => line('beam', root, turned(aim + side * fork), reach(side), antlerWidth)), ...last]
      const next = tines[Math.max(0, note - 1) % tines.length]
      const { side, out } = next.out < reach(next.side) ? next : spareTine
      return [line('beam', along(side, out), turned(aim - (side * Math.PI) / 2), tineLength, tineWidth), ...last]
    }),
  ],
}
