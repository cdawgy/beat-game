import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { chill, enemiesInCircle, hold, strike } from '../../world/combat'
import { guideFlyers, launch } from '../../world/crafts/flight'
import { burst } from '../../world/crafts/striking'
import { angleOf, headingOf, thickestSpots } from '../../world/crafts/targeting'
import { beatsPerBar, hasCrossed } from '../../world/crafts/turns'
import { headingBetween } from '../../world/maths'
import { durationScale } from '../../world/relics'

const weapon = 'frostOrb'
const orbSpeed = 4.5
const orbSeconds = 3
const orbRadius = 1.9
const orbSight = 16
const orbSpread = 0.7
const chillShare = 0.45
const chillLasts = 0.9
const burstRadius = 4.2
const burstStrength = 2.5
const frozenShare = 0.85
const frozenSeconds = 1.6
const frozenBars = 0.6

export const frostOrb: Weapon = {
  name: 'Frost Orb', rune: 'ᛁ', colour: '#7fd8ff', pair: 'frozenTear',
  introduction: 'A slow orb of ice that drifts through the horde and chills it.',
  evolution: { name: 'Absolute Zero', description: 'The orb bursts at the end of its path and freezes everything near.', gains: { size: 0.3 } },
  base: { damage: 5, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: ({ bass }) => bass,
  upgrades: [
    { text: 'The orb is 25% bigger.', size: 0.25 },
    { text: '3 more damage.', damage: 3 },
    { text: 'One more orb each bar.', hitsPerBar: 1 },
    { text: 'Two orbs at once.', shots: 1 },
    { text: '4 more damage.', damage: 4 },
    { text: 'The orb is 25% bigger.', size: 0.25 },
    { text: 'One more orb each bar.', hitsPerBar: 1 },
  ],
  deed: slayBoss('oldNorthWind', 'the Old North Wind'),
  attack({ battle, player, stats, isEvolved, extras }) {
    const [thickest] = thickestSpots(battle, player.position, orbSight, orbRadius * stats.size * 2, 1)
    const angle = thickest ? angleOf(headingBetween(player.position, thickest.position)) : player.facing
    const orbs = stats.shots + extras
    for (let orb = 0; orb < orbs; orb++) {
      launch(battle, {
        weapon, isEvolved,
        position: player.position,
        heading: headingOf(angle + (orb - (orbs - 1) / 2) * orbSpread),
        speed: orbSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: Infinity,
        secondsLeft: orbSeconds * durationScale(battle.loadout),
      })
    }
  },
  advance(moment) {
    const { battle, from, to, events } = moment
    const isOnBeat = hasCrossed(from, to, beatsPerBar)
    guideFlyers(
      moment,
      weapon,
      (orb) => {
        if (!isOnBeat) return
        for (const enemy of enemiesInCircle(battle, orb.position, orbRadius * orb.size)) {
          strike(battle, enemy, orb.position, orb.damage, 0, events)
          chill(enemy, chillShare, chillLasts * durationScale(battle.loadout))
        }
      },
      (orb) => {
        if (!orb.isEvolved) return
        for (const enemy of burst(battle, { weapon, isEvolved: true, position: orb.position, radius: burstRadius * orb.size }, { damage: orb.damage * burstStrength, shove: 0 }, events)) {
          chill(enemy, frozenShare, frozenSeconds * durationScale(battle.loadout))
          hold(enemy, to + frozenBars * durationScale(battle.loadout))
        }
      },
    )
  },
}
