import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { enemiesInLine, nearestTo, strike, type CraftMoment } from '../../world/combat'
import { flyHome, guideFlyers, hunt, launch } from '../../world/crafts/flight'
import { angleOf, closestTo, headingOf } from '../../world/crafts/targeting'
import { headingBetween } from '../../world/maths'
import { durationScale } from '../../world/relics'
import type { Enemy, Flyer } from '../../world/state'

const weapon = 'moonGlaive'
const glaiveSpeed = 26
const glaiveSeconds = 2.4
const throwSight = 18
const bounceSight = 10
const splitAngle = 0.9
const bladeReach = 0.8

const nextBounce = ({ battle }: CraftMoment, glaive: Flyer, leaving: Enemy) =>
  closestTo(battle, glaive.position, bounceSight, (enemy) => !glaive.struck.has(enemy)) ?? closestTo(battle, glaive.position, bounceSight, (enemy) => enemy !== leaving)

const splitInTwo = (moment: CraftMoment, glaive: Flyer) => {
  const { battle } = moment
  const heading = headingOf(angleOf(glaive.heading) + splitAngle)
  const target = closestTo(battle, glaive.position, bounceSight, (enemy) => !glaive.struck.has(enemy) && enemy !== glaive.target)
  if (target) launch(battle, { ...glaive, heading, target, struck: new Set(glaive.struck) })
}

const cutOnTheWayHome = ({ battle, seconds, events }: CraftMoment, glaive: Flyer) => {
  for (const enemy of enemiesInLine(battle, glaive.position, glaive.heading, glaive.speed * seconds, bladeReach * glaive.size)) {
    if (glaive.struck.has(enemy)) continue
    glaive.struck.add(enemy)
    strike(battle, enemy, glaive.position, glaive.damage, 3, events)
  }
}

const turnHome = (glaive: Flyer) => {
  if (!glaive.isEvolved) glaive.secondsLeft = 0
  glaive.isReturning = true
}

export const moonGlaive: Weapon = {
  name: 'Moon Glaive', rune: 'ᚷ', colour: '#9fe8ff', pair: 'echoStone',
  introduction: 'A spinning glaive that bounces from enemy to enemy.',
  evolution: { name: 'Lunar Cyclone', description: 'The glaive splits in two at its first bounce and flies home to you.', gains: { reachThrough: 3 } },
  base: { damage: 13, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 4 },
  follows: ({ hook }) => hook,
  upgrades: [
    { text: 'Two more bounces.', reachThrough: 2 },
    { text: 'One more throw each bar.', hitsPerBar: 1 },
    { text: '9 more damage.', damage: 9 },
    { text: 'Two glaives at once.', shots: 1 },
    { text: 'Two more bounces.', reachThrough: 2 },
    { text: 'One more throw each bar.', hitsPerBar: 1 },
    { text: '12 more damage.', damage: 12 },
  ],
  deed: slayBoss('firstEcho', 'Your Echo'),
  attack({ battle, player, stats, isEvolved, extras }) {
    const prey = nearestTo(battle, player.position, throwSight)
    if (!prey.length) return
    for (let shot = 0; shot < stats.shots + extras; shot++) {
      const target = prey[shot % prey.length]
      launch(battle, {
        weapon, isEvolved, target,
        position: player.position,
        heading: headingBetween(player.position, target.position),
        speed: glaiveSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: 1 + stats.reachThrough,
        secondsLeft: glaiveSeconds * durationScale(battle.loadout),
      })
    }
  },
  advance(moment) {
    const { battle, player, seconds, events } = moment
    guideFlyers(moment, weapon, (glaive) => {
      if (glaive.isReturning) {
        cutOnTheWayHome(moment, glaive)
        return flyHome(glaive, player.position, seconds)
      }
      const isHunting = hunt(moment, glaive, bounceSight, (prey) => {
        const isFirstBounce = glaive.struck.size === 1
        strike(battle, prey, glaive.position, glaive.damage, 3, events)
        glaive.hitsLeft -= 1
        glaive.target = nextBounce(moment, glaive, prey)
        if (glaive.isEvolved && isFirstBounce) splitInTwo(moment, glaive)
      })
      if (!isHunting || glaive.hitsLeft <= 0 || !glaive.target) turnHome(glaive)
    })
  },
}
