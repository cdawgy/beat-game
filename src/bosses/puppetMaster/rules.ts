import { headingBetween, type Point } from '../../world/maths'
import { circle, line, move, onward, turned } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const armLength = 16
const armWidth = 2.5
const eighthTurn = Math.PI / 4
const palmAside = 6
const palmRadius = 5.5

const along = (from: Point, player: Point, distance: number, aside = 0) => {
  const heading = headingBetween(from, player)
  return { x: from.x + heading.x * distance + heading.z * aside, z: from.z + heading.z * distance - heading.x * aside }
}

export const puppetMaster: Boss = {
  description: 'Long hands over a little stage. His slams come in rows, like steps, he lowers the cross of his strings onto you, and his puppets guard him. At half his health the strings snap and he uses his own hands.',
  health: 2700, touchDamage: 17, strikeDamage: 25, radius: 1.8, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1, turns: true,
  phrases: [
    move('steps', (boss, player, note) => [0, 1, 2].map((step) => circle('slam', along(boss.position, player, 4 + note * 4 + step * 5.5), 3))),
    move('wideRow', (boss, player, note) => (boss.isBelowHalf
      ? [-palmAside, palmAside].map((aside) => circle('slam', along(boss.position, player, 5 + note * 5.5, aside), palmRadius))
      : [-2, -1, 0, 1, 2].map((place) => circle('slam', along(boss.position, player, 5 + note * 5.5, place * 6.5), 3)))),
    move('controlBar', (_, player, note, __, { aim }) => [0, Math.PI / 2].map((quarter) => {
      const angle = aim + (note % 2 ? eighthTurn : 0) + quarter
      return line('beam', onward(player, angle, -armLength / 2), turned(angle), armLength, armWidth)
    })),
  ],
  guards: { kind: 'footman', count: 2 },
}
