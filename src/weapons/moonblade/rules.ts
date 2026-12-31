import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { enemiesInCircle, strike } from '../../world/combat'
import { agePlaced, clearSpent, place, placedOf } from '../../world/crafts/placing'
import { strengthOfExtras, sweep } from '../../world/crafts/striking'
import { headingOf } from '../../world/crafts/targeting'
import { beatsPerBar, hasCrossed, sideOfTurn, takeTurn } from '../../world/crafts/turns'
import { durationScale } from '../../world/relics'
import type { Enemy } from '../../world/state'

const weapon = 'moonblade'
const cutReach = 5.6
const cutHalfAngle = 1.1
const cutDirections = [0, Math.PI, Math.PI / 2, -Math.PI / 2]
const ringSeconds = 1.5
const ringShare = 0.13

export const moonblade: Weapon = {
  name: 'Moonblade', rune: 'ᛗ', colour: '#c9d8ff', pair: 'swiftBoots',
  introduction: 'Cuts a wide crescent in front of you, one side and then the other.',
  evolution: { name: 'Eclipse', description: 'Every cut is a full circle that leaves a ring of dark moonlight.', gains: { size: 0.2 } },
  base: { damage: 15, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 0 },
  follows: ({ snare }) => snare,
  upgrades: [
    { text: 'The crescent is 20% wider.', size: 0.2 },
    { text: 'One more cut each bar.', hitsPerBar: 1 },
    { text: '10 more damage.', damage: 10 },
    { text: 'A second cut behind you.', shots: 1 },
    { text: 'One more cut each bar.', hitsPerBar: 1 },
    { text: 'The crescent is 20% wider.', size: 0.2 },
    { text: '14 more damage.', damage: 14 },
  ],
  deed: slayBoss('madQueen', 'the Mad Queen'),
  attack({ battle, player, stats, bar, isEvolved, extras, events }) {
    const length = cutReach * stats.size
    const side = sideOfTurn(takeTurn(battle, weapon))
    const shape = { weapon, isEvolved, from: player.position, length, halfWidth: 0 } as const
    if (isEvolved) {
      sweep(battle, { ...shape, heading: headingOf(player.facing), halfAngle: Math.PI, side }, { damage: stats.damage * strengthOfExtras(extras), shove: 8 }, events)
      place(battle, { weapon, isEvolved, position: player.position, facing: player.facing, radius: length, damage: stats.damage * ringShare, secondsLeft: ringSeconds * durationScale(battle.loadout), startsAtBar: bar, hasTriggered: true })
      return
    }
    const alreadyCut = new Set<Enemy>()
    cutDirections.slice(0, stats.shots + extras).forEach((turn, index) => {
      sweep(battle, { ...shape, heading: headingOf(player.facing + turn), halfAngle: cutHalfAngle, side: index % 2 ? (-side as 1 | -1) : side }, { damage: stats.damage, shove: 8 }, events, alreadyCut)
    })
  },
  advance({ battle, player, from, to, seconds, events }) {
    const rings = placedOf(battle, weapon)
    agePlaced(rings, seconds)
    if (hasCrossed(from, to, beatsPerBar)) {
      for (const ring of rings) enemiesInCircle(battle, ring.position, ring.radius).forEach((enemy) => strike(battle, enemy, player.position, ring.damage, 0, events))
    }
    clearSpent(battle)
  },
}
