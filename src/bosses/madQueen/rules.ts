import { aimed, bearing, circle, move, onward, ring, starburst, wedge } from '../../world/strikeShapes'
import type { Boss } from '../boss'
import { toward } from '../footwork'

const slice = Math.PI / 3
const waltzDistance = 7.5
const waltzTurn = 0.7

export const madQueen: Boss = {
  description: 'Curtsies, walls you into an aisle of thorns and waltzes in petals. Then she raises her hands and conducts her whole party: the wheel, the figure, the two faces, the dumpling and her own aisle, one note each. At half her health her crown falls, her gown opens, and she begs for one more song.',
  health: 24000, touchDamage: 24, strikeDamage: 32, radius: 2.2, hop: 0.35, shoveability: 0, worth: 0, comfortableDistance: 7, mostAtOnce: 1, flies: true, turns: true,
  phrases: [
    move('curtsey', (boss, player, note, notes) => [note === notes - 1 ? circle('slam', boss.position, 10) : circle('slam', player, 4)]),
    move('encore', (boss, player, note, _, { aim }) => guests[note % guests.length](boss.position, player, aim)),
    move('aisle', (boss, player, note) => (note % 2 ? [0] : [0.45, -0.45]).map((aside) => aimed('beam', boss.position, player, 40, 3, aside))),
    move('petals', (boss, player, note, notes) => [...starburst(boss.position, 10, note * 0.31), ...(note === notes - 1 ? [circle('slam', player, 3)] : [])]),
  ],
  belowHalf: [
    move('oneMoreSong', (boss, player, note) => (note % 2 ? starburst(boss.position, 8, 0) : [circle('leap', player, 5)])),
  ],
  step: ({ isBelowHalf, position }, player, stride) => (isBelowHalf ? toward(position, onward(player, bearing(player, position) + waltzTurn, waltzDistance), stride * 1.4) : null),
}

type Guest = (queen: { x: number; z: number }, player: { x: number; z: number }, aim: number) => ReturnType<typeof starburst>

const guests: Guest[] = [
  (queen, _, aim) => [0, 2, 4].map((each) => wedge(queen, aim + each * slice, slice / 2, 14)),
  (_, player) => [ring(player, 4.5, 9.5)],
  (queen, _, aim) => [0, Math.PI].map((opposite) => wedge(queen, aim + 0.6 + opposite, 0.5, 18)),
  (_, player) => [circle('slam', player, 4.5)],
  (queen, player) => [0.4, -0.4].map((aside) => aimed('beam', queen, player, 40, 3, aside)),
  (queen) => [circle('slam', queen, 9.5)],
]
