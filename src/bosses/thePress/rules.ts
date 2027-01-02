import { circle, line, move, onward } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const gaps = [8, 5.5, 3]
const plateLength = 18
const plateWidth = 5
const shutWidth = 6

const clamp = (turn: number) =>
  move('clamp', (boss, _, note, notes, { aim, target }) => {
    const axis = aim + turn
    const isShut = note >= notes - 1
    const gap = gaps[Math.min(note, gaps.length - 1)]
    const width = isShut ? shutWidth : plateWidth
    if (!boss.isBelowHalf) {
      const along = axis + Math.PI / 2
      const plate = (aside: number) => line('beam', onward(onward(target, axis, aside), along, -plateLength / 2), { x: Math.sin(along), z: Math.cos(along) }, plateLength, width)
      return isShut ? [plate(0)] : [plate(-gap), plate(gap)]
    }
    const endOn = (side: number, reach: number) => line('beam', onward(target, axis, side * reach), { x: -side * Math.sin(axis), z: -side * Math.cos(axis) }, width, plateLength)
    return isShut ? [endOn(1, width / 2)] : [endOn(-1, gap + width / 2), endOn(1, gap + width / 2)]
  })

export const thePress: Boss = {
  description: 'Two great plates that walk. They clamp shut on you a step at a time, so leave by the open ends. At half its health the plates swing up over its head and it presses from above.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 3, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1, turns: true,
  phrases: [
    clamp(0),
    clamp(Math.PI / 2),
    move('stampAndSlam', (boss, player, note) => (note % 2 ? [circle('slam', boss.position, 8)] : [circle('slam', player, 4.5)])),
  ],
}
