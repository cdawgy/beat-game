import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { nearestTo } from '../../world/combat'
import { flyHome, guideFlyers, hunt, launch } from '../../world/crafts/flight'
import { strikeAround } from '../../world/crafts/striking'
import { headingOf } from '../../world/crafts/targeting'
import { durationScale } from '../../world/relics'

const weapon = 'ravenFlock'
const ravenSpeed = 23
const ravenSeconds = 2.6
const diveSight = 19
const nextSight = 11
const swoopRadius = 1.8
const shoulderAngle = 1.2

export const ravenFlock: Weapon = {
  name: 'Raven Flock', rune: 'ᚫ', colour: '#8f8bd8', pair: 'huntersEye',
  introduction: 'Ravens leave your shoulders and dive at enemies.',
  evolution: { name: "Allfather's Wings", description: 'Each raven that kills dives again at once.', gains: { shots: 1 } },
  base: { damage: 6, size: 1, hitsPerBar: 2, shots: 2, reachThrough: 0 },
  follows: ({ hats }) => hats,
  upgrades: [
    { text: 'One more raven in each dive.', shots: 1 },
    { text: '3 more damage.', damage: 3 },
    { text: 'One more dive each bar.', hitsPerBar: 1 },
    { text: 'Ravens strike one more enemy before they return.', reachThrough: 1 },
    { text: 'One more raven in each dive.', shots: 1 },
    { text: 'One more dive each bar.', hitsPerBar: 1 },
    { text: '5 more damage.', damage: 5 },
  ],
  deed: slayBoss('silentKing', 'the Silent King'),
  attack({ battle, player, stats, isEvolved, extras }) {
    const prey = nearestTo(battle, player.position, diveSight)
    if (!prey.length) return
    for (let raven = 0; raven < stats.shots + extras; raven++) {
      launch(battle, {
        weapon, isEvolved,
        position: player.position,
        heading: headingOf(player.facing + (raven % 2 ? -shoulderAngle : shoulderAngle) * (1 + (raven >> 1) * 0.4)),
        speed: ravenSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: 1 + stats.reachThrough,
        secondsLeft: ravenSeconds * durationScale(battle.loadout),
        target: prey[raven % prey.length],
      })
    }
  },
  advance(moment) {
    const { battle, player, seconds, events } = moment
    guideFlyers(moment, weapon, (raven) => {
      if (raven.isReturning) return flyHome(raven, player.position, seconds)
      const isHunting = hunt(moment, raven, nextSight, (prey) => {
        strikeAround(battle, prey, raven.position, swoopRadius * raven.size, { damage: raven.damage, shove: 4 }, events)
        if (!raven.isEvolved || prey.health > 0) raven.hitsLeft -= 1
      })
      raven.isReturning = !isHunting || raven.hitsLeft <= 0
    })
  },
}
