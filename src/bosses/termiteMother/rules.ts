import { circle } from '../../world/strikeShapes'
import { through } from '../aim'
import type { Phrase } from '../../world/strikeShapes'
import type { Boss } from '../boss'

const brood: Phrase = (boss, _, note, notes) => (note === notes - 1 ? [circle('slam', boss.position, 10)] : [])

export const termiteMother: Boss = {
  description: 'Kicks on both sides of herself, digs straight tunnels under your feet and hides behind her soldiers.',
  health: 7000, touchDamage: 16, strikeDamage: 24, radius: 2.6, hop: 0.3, shoveability: 0, worth: 0, comfortableDistance: 10, mostAtOnce: 1,
  phrases: [
    (boss, player) => [circle('slam', player, 3.5), circle('slam', { x: boss.position.x * 2 - player.x, z: boss.position.z * 2 - player.z }, 3.5)],
    (_, player, note) => [through('beam', player, note % 2 ? Math.PI / 2 : 0, 40, 2.4)],
  ],
  belowHalf: [brood],
  guards: { kind: 'footman', count: 3 },
  summons: [{ phrase: brood, kind: 'swarmling', at: (boss) => boss }],
}
