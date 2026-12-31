import { circle } from '../../world/strikeShapes'
import type { Point } from '../../world/maths'
import type { Boss } from '../boss'

const places = [-6.75, -2.25, 2.25, 6.75]
const slamRadius = 3
const gaps = [8, 5.5, 3, 3]

const plates = (player: Point, gap: number, isUpright: boolean) =>
  [-gap, gap].flatMap((side) => places.map((along) => circle('slam', { x: player.x + (isUpright ? side : along), z: player.z + (isUpright ? along : side) }, slamRadius)))

export const thePress: Boss = {
  description: 'Two great plates that walk. Their rows of slams close on you, so leave by the open ends.',
  health: 12500, touchDamage: 19, strikeDamage: 27, radius: 3, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 5, mostAtOnce: 1,
  phrases: [
    (_, player, note) => plates(player, gaps[note % gaps.length], false),
    (_, player, note) => plates(player, gaps[note % gaps.length], true),
    (boss, player, note) => (note % 2 ? [circle('slam', boss.position, 8)] : [circle('slam', player, 4.5)]),
  ],
}
