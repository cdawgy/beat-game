import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { hold } from '../../world/combat'
import { agePlaced, clearSpent, place, placedOf } from '../../world/crafts/placing'
import { burst } from '../../world/crafts/striking'
import { closestTo, thickestSpots, whereSoon } from '../../world/crafts/targeting'
import { beatsPerBar } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import { durationScale } from '../../world/relics'
import type { Placed } from '../../world/state'

const weapon = 'graspingRoots'
const rootSight = 14
const rootRadius = 2.8
const sproutBeats = 0.5
const holdBars = 0.4
const longHoldBars = 0.7
const patchSeconds = 0.8
const spreadSight = 9
const spreadBeats = 0.5

export const graspingRoots: Weapon = {
  name: 'Grasping Roots', rune: 'ᛃ', colour: '#7fbf5a', pair: 'trollBlood',
  introduction: 'Roots burst from the ground and hold enemies where they stand.',
  evolution: { name: 'World Tree', description: 'Roots spread from each patch to the next enemy, and hold for longer.', gains: { shots: 1 } },
  base: { damage: 11, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: startingFrom('bass', 2),
  upgrades: [
    { text: 'Roots spread 20% wider.', size: 0.2 },
    { text: 'One more patch each time.', shots: 1 },
    { text: '9 more damage.', damage: 9 },
    { text: 'One more burst each bar.', hitsPerBar: 1 },
    { text: 'Roots spread 20% wider.', size: 0.2 },
    { text: 'One more patch each time.', shots: 1 },
    { text: '14 more damage.', damage: 14 },
  ],
  deed: slayBoss('witheredOne', 'the Withered One'),
  attack({ battle, player, stats, bar, isEvolved, extras }) {
    const radius = rootRadius * stats.size
    for (const enemy of thickestSpots(battle, player.position, rootSight, radius, stats.shots + extras)) {
      place(battle, { weapon, isEvolved, position: whereSoon(enemy, player.position, sproutBeats), facing: Math.random() * Math.PI * 2, radius, damage: stats.damage, secondsLeft: patchSeconds * durationScale(battle.loadout), startsAtBar: bar + sproutBeats / beatsPerBar })
    }
  },
  advance({ battle, to, seconds, events }) {
    const isFree = (position: Placed['position']) => placedOf(battle, weapon).every((patch) => Math.hypot(patch.position.x - position.x, patch.position.z - position.z) > patch.radius)
    const spreadFrom = (patch: Placed) => {
      const next = closestTo(battle, patch.position, spreadSight * (patch.radius / rootRadius), (enemy) => enemy.rootedUntilBar <= to && isFree(enemy.position))
      if (next) place(battle, { ...patch, isEvolved: false, hasTriggered: false, position: next.position, startsAtBar: patch.startsAtBar + spreadBeats / beatsPerBar })
    }
    const patches = placedOf(battle, weapon)
    agePlaced(patches, seconds)
    const holdFor = (battle.evolved.includes(weapon) ? longHoldBars : holdBars) * durationScale(battle.loadout)
    for (const patch of patches) {
      if (patch.hasTriggered || to < patch.startsAtBar) continue
      patch.hasTriggered = true
      burst(battle, patch, { damage: patch.damage, shove: 0 }, events).forEach((enemy) => hold(enemy, to + holdFor))
      if (patch.isEvolved) spreadFrom(patch)
    }
    clearSpent(battle)
  },
}
