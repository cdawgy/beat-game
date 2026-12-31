import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import type { Attack } from '../../world/combat'
import { place, placedOf } from '../../world/crafts/placing'
import { sweep } from '../../world/crafts/striking'
import { angleOf, closestTo, headingOf, offsetFrom, strongestNear } from '../../world/crafts/targeting'
import { sideOfTurn, takeTurn } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import { easeToward, headingBetween, type Point } from '../../world/maths'
import type { Placed } from '../../world/state'

const weapon = 'shadowTwin'
const shadowReach = 4.6
const strikeHalfAngle = 1.6
const followDistance = 3
const spreadAngle = 0.8
const followRate = 7
const returnRate = 1.5
const leapSight = 16
const leapGap = 1.8
const leapTurn = 2.4

const homeOf = (player: { position: Point; facing: number }, shadow: number, shadows: number) =>
  offsetFrom(player.position, headingOf(player.facing + Math.PI + (shadow - (shadows - 1) / 2) * spreadAngle), followDistance)

const leapToStrongest = ({ battle, player }: Attack, shadows: Placed[]) => {
  const prey = strongestNear(battle, player.position, leapSight, shadows.length)
  prey.forEach((enemy, index) => {
    shadows[index].position = offsetFrom(enemy.position, headingOf(index * leapTurn), leapGap)
  })
}

export const shadowTwin: Weapon = {
  name: 'Shadow Twin', rune: 'ᛞ', colour: '#7a5cff', pair: 'wanderersCloak',
  introduction: 'Your shadow stays behind you and strikes at whatever follows.',
  evolution: { name: 'Night Court', description: 'Your shadows leap to the strongest enemies near you.', gains: { size: 0.35 } },
  base: { damage: 12, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 0 },
  follows: startingFrom('hats', 2),
  upgrades: [
    { text: '6 more damage.', damage: 6 },
    { text: 'One more strike each bar.', hitsPerBar: 1 },
    { text: 'A second shadow.', shots: 1 },
    { text: 'Shadows reach 20% further.', size: 0.2 },
    { text: 'One more strike each bar.', hitsPerBar: 1 },
    { text: '8 more damage.', damage: 8 },
    { text: 'A third shadow.', shots: 1 },
  ],
  deed: slayBoss('bandleader', 'the Bandleader'),
  attack(attack) {
    const { battle, player, stats, isEvolved, extras, events } = attack
    const shadows = placedOf(battle, weapon)
    if (!shadows.length) return
    if (isEvolved) leapToStrongest(attack, shadows)
    const side = sideOfTurn(takeTurn(battle, weapon))
    const length = shadowReach * stats.size
    shadows.forEach((shadow) => {
      const prey = closestTo(battle, shadow.position, length + 2)
      shadow.facing = prey ? angleOf(headingBetween(shadow.position, prey.position)) : player.facing + Math.PI
    })
    for (let blow = 0; blow < shadows.length + extras; blow++) {
      const shadow = shadows[blow % shadows.length]
      const facing = shadow.facing + (blow < shadows.length ? 0 : Math.PI)
      sweep(battle, { weapon, isEvolved, from: shadow.position, heading: headingOf(facing), length, halfWidth: 0, halfAngle: strikeHalfAngle, side: blow % 2 ? (-side as 1 | -1) : side }, { damage: stats.damage, shove: 6 }, events)
    }
  },
  advance({ battle, player, stats, to, seconds }) {
    const { shots, size, damage } = stats
    const isEvolved = battle.evolved.includes(weapon)
    for (let missing = shots - placedOf(battle, weapon).length; missing > 0; missing--) {
      place(battle, { weapon, isEvolved, position: homeOf(player, shots - missing, shots), facing: player.facing, radius: shadowReach * size, damage, secondsLeft: 1, startsAtBar: to, hasTriggered: true })
    }
    placedOf(battle, weapon).forEach((shadow, index, shadows) => {
      const home = homeOf(player, index, shadows.length)
      const rate = isEvolved ? returnRate : followRate
      Object.assign(shadow, { isEvolved, damage, radius: shadowReach * size, age: shadow.age + seconds })
      shadow.position.x = easeToward(shadow.position.x, home.x, rate, seconds)
      shadow.position.z = easeToward(shadow.position.z, home.z, rate, seconds)
    })
  },
}
