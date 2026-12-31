import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { sweep } from '../../world/crafts/striking'
import { headingOf, strongestNear } from '../../world/crafts/targeting'
import { sideOfTurn, takeTurn } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import { headingBetween } from '../../world/maths'

const weapon = 'sunLance'
const beamLength = 17
const beamHalfWidth = 0.85
const beamSight = 16
const spokes = 4
const spokeTurn = Math.PI / 9

export const sunLance: Weapon = {
  name: 'Sun Lance', rune: 'ᛋ', colour: '#ffd23c', pair: 'phoenixFeather',
  introduction: 'A beam of daylight burns through the strongest enemy near you.',
  evolution: { name: 'Dawnbreaker', description: 'Four beams turn around you like the spokes of the sun.', gains: { damage: 6 } },
  base: { damage: 18, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: startingFrom('snare', 0),
  upgrades: [
    { text: '9 more damage.', damage: 9 },
    { text: 'One more beam each bar.', hitsPerBar: 1 },
    { text: 'The beam is 25% wider.', size: 0.25 },
    { text: 'A second beam at another enemy.', shots: 1 },
    { text: '13 more damage.', damage: 13 },
    { text: 'One more beam each bar.', hitsPerBar: 1 },
    { text: 'The beam is 25% wider.', size: 0.25 },
  ],
  deed: slayBoss('theNight', 'the Night'),
  attack({ battle, player, stats, isEvolved, extras, events }) {
    const turn = takeTurn(battle, weapon)
    const shape = { weapon, isEvolved, from: player.position, length: beamLength, halfWidth: beamHalfWidth * stats.size, halfAngle: 0, side: sideOfTurn(turn) } as const
    const force = { damage: stats.damage, shove: 4 }
    if (isEvolved) {
      const beams = spokes + extras
      for (let beam = 0; beam < beams; beam++) sweep(battle, { ...shape, heading: headingOf(turn * spokeTurn + (beam / beams) * Math.PI * 2) }, force, events)
      return
    }
    const beams = stats.shots + extras
    const strongest = strongestNear(battle, player.position, beamSight, beams)
    for (let beam = 0; beam < beams && strongest.length; beam++) sweep(battle, { ...shape, heading: headingBetween(player.position, strongest[beam % strongest.length].position) }, force, events)
  },
}
