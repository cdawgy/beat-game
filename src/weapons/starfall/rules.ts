import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { agePlaced, clearSpent, place, placedOf } from '../../world/crafts/placing'
import { burst } from '../../world/crafts/striking'
import { headingOf, offsetFrom, thickestSpots, whereSoon } from '../../world/crafts/targeting'
import { beatsPerBar } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import type { Placed } from '../../world/state'

const weapon = 'starfall'
const fallSight = 18
const starRadius = 2.9
const nearestScatter = 1.1
const scatter = 1.1
const fallBeats = 1
const craterSeconds = 0.4
const fragments = 3
const fragmentBeats = 0.5
const fragmentRadius = 0.6
const fragmentStrength = 0.35
const fragmentFlight = 1.1

export const starfall: Weapon = {
  name: 'Starfall', rune: 'ᛡ', colour: '#ffb3f0', pair: 'cursedCrown',
  introduction: 'Calls down stars on the thickest part of the horde.',
  evolution: { name: 'Meteor Shower', description: 'Every star breaks into three smaller ones when it lands.', gains: { shots: 1 } },
  base: { damage: 10, size: 1, hitsPerBar: 1, shots: 2, reachThrough: 0 },
  follows: startingFrom('hook', 2),
  upgrades: [
    { text: 'One more star each time.', shots: 1 },
    { text: '7 more damage.', damage: 7 },
    { text: 'One more call each bar.', hitsPerBar: 1 },
    { text: 'Stars land 25% wider.', size: 0.25 },
    { text: 'One more star each time.', shots: 1 },
    { text: '8 more damage.', damage: 8 },
    { text: 'One more call each bar.', hitsPerBar: 1 },
  ],
  deed: slayBoss('starKing', 'the Star King'),
  attack({ battle, player, stats, bar, isEvolved, extras }) {
    const radius = starRadius * stats.size
    const spots = thickestSpots(battle, player.position, fallSight, radius, stats.shots + extras)
    if (!spots.length) return
    for (let star = 0; star < stats.shots + extras; star++) {
      const landing = whereSoon(spots[star % spots.length], player.position, fallBeats)
      const drift = star < spots.length ? 0 : (nearestScatter + Math.random() * scatter) * radius
      place(battle, { weapon, isEvolved, position: offsetFrom(landing, headingOf(Math.random() * Math.PI * 2), drift), facing: 0, radius, damage: stats.damage, secondsLeft: craterSeconds, startsAtBar: bar + fallBeats / beatsPerBar })
    }
  },
  advance({ battle, to, seconds, events }) {
    const breakApart = (star: Placed) => {
      const twist = Math.random() * Math.PI * 2
      for (let fragment = 0; fragment < fragments; fragment++) {
        const heading = headingOf(twist + (fragment / fragments) * Math.PI * 2)
        place(battle, { ...star, isEvolved: false, hasTriggered: false, position: offsetFrom(star.position, heading, star.radius * fragmentFlight), radius: star.radius * fragmentRadius, damage: star.damage * fragmentStrength, secondsLeft: craterSeconds, startsAtBar: star.startsAtBar + fragmentBeats / beatsPerBar })
      }
    }
    const stars = placedOf(battle, weapon)
    agePlaced(stars, seconds)
    for (const star of stars) {
      if (star.hasTriggered || to < star.startsAtBar) continue
      star.hasTriggered = true
      burst(battle, star, { damage: star.damage, shove: 6 }, events)
      if (star.isEvolved) breakApart(star)
    }
    clearSpent(battle)
  },
}
