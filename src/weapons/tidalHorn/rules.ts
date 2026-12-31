import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { enemiesInLine, strike, type CraftMoment } from '../../world/combat'
import { shove } from '../../world/creatures'
import { guideFlyers, launch } from '../../world/crafts/flight'
import { burst } from '../../world/crafts/striking'
import { headingOf, offsetFrom } from '../../world/crafts/targeting'
import { durationScale } from '../../world/relics'
import type { Flyer } from '../../world/state'

const weapon = 'tidalHorn'
const waveSpeed = 15
const waveSeconds = 0.95
const waveHalfWidth = 3.4
const waveDepth = 1.6
const washStrength = 38
const dragStrength = 24
const dragReach = 1.3
const breakRadius = 3.6
const breakStrength = 0.6
const waveDirections = [0, Math.PI, Math.PI / 2, -Math.PI / 2]

const enemiesInWave = ({ battle, seconds }: CraftMoment, { position, heading, speed, size }: Flyer, widening: number) => {
  const sideways = { x: heading.z, z: -heading.x }
  const halfWidth = waveHalfWidth * size * widening
  const depth = waveDepth + speed * seconds
  return enemiesInLine(battle, offsetFrom(offsetFrom(position, heading, depth / 2 - waveDepth / 2), sideways, -halfWidth), sideways, halfWidth * 2, depth / 2)
}

export const tidalHorn: Weapon = {
  name: 'Tidal Horn', rune: 'ᛚ', colour: '#4ad0c8', pair: 'lodestone',
  introduction: 'One blast sends a wave that washes enemies away from you.',
  evolution: { name: 'Maelstrom', description: 'The wave drags enemies together, then breaks over them.', gains: { size: 0.2 } },
  base: { damage: 14, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: ({ bass }) => bass,
  upgrades: [
    { text: 'The wave is 20% wider.', size: 0.2 },
    { text: '6 more damage.', damage: 6 },
    { text: 'One more wave each bar.', hitsPerBar: 1 },
    { text: 'A second wave behind you.', shots: 1 },
    { text: 'The wave is 20% wider.', size: 0.2 },
    { text: '8 more damage.', damage: 8 },
    { text: 'One more wave each bar.', hitsPerBar: 1 },
  ],
  deed: slayBoss('tideKing', 'the Tide King'),
  attack({ battle, player, stats, isEvolved, extras }) {
    for (const turn of waveDirections.slice(0, stats.shots + extras)) {
      launch(battle, {
        weapon, isEvolved,
        position: player.position,
        heading: headingOf(player.facing + turn),
        speed: waveSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: Infinity,
        secondsLeft: waveSeconds * durationScale(battle.loadout),
      })
    }
  },
  advance(moment) {
    const { battle, events } = moment
    guideFlyers(
      moment,
      weapon,
      (wave) => {
        const ahead = offsetFrom(wave.position, wave.heading, waveDepth)
        for (const enemy of enemiesInWave(moment, wave, wave.isEvolved ? dragReach : 1)) {
          if (!wave.struck.has(enemy)) {
            wave.struck.add(enemy)
            strike(battle, enemy, offsetFrom(enemy.position, wave.heading, -1), wave.damage, wave.isEvolved ? 0 : washStrength, events)
          }
          if (wave.isEvolved) shove(enemy, ahead, -dragStrength)
        }
      },
      (wave) => {
        if (wave.isEvolved) burst(battle, { weapon, isEvolved: true, position: wave.position, radius: breakRadius * wave.size }, { damage: wave.damage * breakStrength, shove: 8 }, events)
      },
    )
  },
}
