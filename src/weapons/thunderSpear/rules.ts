import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { enemiesInLine, strike } from '../../world/combat'
import { guideFlyers, launch } from '../../world/crafts/flight'
import { burst } from '../../world/crafts/striking'
import { headingOf, offsetFrom, thickestHeading } from '../../world/crafts/targeting'
import type { Point } from '../../world/maths'
import { durationScale } from '../../world/relics'

const weapon = 'thunderSpear'
const spearSpeed = 46
const spearSeconds = 0.55
const throwSight = 20
const spearHalfWidth = 0.75
const spearSpacing = 1.7
const boltSpacing = 3.6
const boltRadius = 2.2
const boltShare = 0.15

export const thunderSpear: Weapon = {
  name: 'Thunder Spear', rune: 'ᛏ', colour: '#ffe45c', pair: 'ironSkin',
  introduction: 'A heavy spear that flies through everything in a straight line.',
  evolution: { name: 'Heavenpiercer', description: 'Lightning falls along the whole path of the spear.', gains: { size: 0.3 } },
  base: { damage: 14, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: ({ kick }) => kick,
  upgrades: [
    { text: '9 more damage.', damage: 9 },
    { text: 'One more throw each bar.', hitsPerBar: 1 },
    { text: 'The spear is 25% bigger.', size: 0.25 },
    { text: 'Two spears side by side.', shots: 1 },
    { text: '11 more damage.', damage: 11 },
    { text: 'One more throw each bar.', hitsPerBar: 1 },
    { text: 'The spear is 25% bigger.', size: 0.25 },
  ],
  deed: slayBoss('seraph', 'the Seraph'),
  attack({ battle, player, stats, isEvolved, extras }) {
    const countOnLine = (way: Point) => enemiesInLine(battle, player.position, way, throwSight, spearHalfWidth * stats.size).length
    const heading = thickestHeading(battle, player.position, throwSight, countOnLine) ?? headingOf(player.facing)
    const spears = stats.shots + extras
    const sideways = { x: heading.z, z: -heading.x }
    for (let spear = 0; spear < spears; spear++) {
      launch(battle, {
        weapon, isEvolved, heading,
        position: offsetFrom(player.position, sideways, (spear - (spears - 1) / 2) * spearSpacing * stats.size),
        speed: spearSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: Infinity,
        secondsLeft: spearSeconds * durationScale(battle.loadout),
      })
    }
  },
  advance(moment) {
    const { battle, seconds, events } = moment
    guideFlyers(moment, weapon, (spear) => {
      const stride = spear.speed * seconds
      for (const enemy of enemiesInLine(battle, spear.position, spear.heading, stride, spearHalfWidth * spear.size)) {
        if (spear.struck.has(enemy)) continue
        spear.struck.add(enemy)
        strike(battle, enemy, offsetFrom(enemy.position, spear.heading, -1), spear.damage, 9, events)
      }
      const flown = spear.age * spear.speed
      if (!spear.isEvolved || Math.floor(flown / boltSpacing) === Math.floor((flown - stride) / boltSpacing)) return
      events.bolts.push({ from: offsetFrom(spear.position, spear.heading, -boltSpacing), to: { ...spear.position } })
      burst(battle, { weapon, isEvolved: true, position: spear.position, radius: boltRadius * spear.size }, { damage: spear.damage * boltShare, shove: 3 }, events)
    })
  },
}
