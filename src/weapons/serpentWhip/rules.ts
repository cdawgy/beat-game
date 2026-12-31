import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { burn, heal, type Attack } from '../../world/combat'
import { strengthOfExtras, sweep } from '../../world/crafts/striking'
import { headingOf, isStanding } from '../../world/crafts/targeting'
import { sideOfTurn, takeTurn } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import { durationScale } from '../../world/relics'
import type { Battle, Enemy } from '../../world/state'

const weapon = 'serpentWhip'
const lashLength = 9
const lashHalfWidth = 1.15
const coilReach = 0.8
const venomShare = 0.5
const venomSeconds = 2.5
const healingOfVenom = 0.4

const envenomed = new WeakMap<Battle, Set<Enemy>>()

const leaveVenom = ({ battle, stats, isEvolved }: Attack, bitten: Enemy[]) => {
  const living = bitten.filter(({ health }) => health > 0)
  living.forEach((enemy) => burn(enemy, stats.damage * battle.boosts.damage * venomShare, venomSeconds * durationScale(battle.loadout), true))
  if (isEvolved) envenomed.set(battle, new Set([...[...(envenomed.get(battle) ?? [])].filter((enemy) => isStanding(battle, enemy)), ...living]))
}

export const serpentWhip: Weapon = {
  name: 'Serpent Whip', rune: 'ᛊ', colour: '#8ce04a', pair: 'vampireFang',
  introduction: 'Lashes out to one side and leaves venom that keeps biting.',
  evolution: { name: 'World Serpent', description: 'The lash circles you, and venom heals you when it kills.', gains: { size: 0.2 } },
  base: { damage: 10, size: 1, hitsPerBar: 2, shots: 1, reachThrough: 0 },
  follows: startingFrom('snare', 1),
  upgrades: [
    { text: 'Lashes both sides at once.', shots: 1 },
    { text: '9 more damage.', damage: 9 },
    { text: 'The lash is 20% longer.', size: 0.2 },
    { text: 'One more lash each bar.', hitsPerBar: 1 },
    { text: '10 more damage.', damage: 10 },
    { text: 'The lash is 20% longer.', size: 0.2 },
    { text: 'One more lash each bar.', hitsPerBar: 1 },
  ],
  deed: slayBoss('worldSerpent', 'the World Serpent'),
  attack(attack) {
    const { battle, player, stats, isEvolved, extras, events } = attack
    const side = sideOfTurn(takeTurn(battle, weapon))
    const shape = { weapon, isEvolved, from: player.position, halfWidth: lashHalfWidth * stats.size } as const
    const length = lashLength * stats.size
    if (isEvolved) {
      leaveVenom(attack, sweep(battle, { ...shape, heading: headingOf(player.facing), length: length * coilReach, halfAngle: Math.PI, side }, { damage: stats.damage * strengthOfExtras(extras), shove: 5 }, events))
      return
    }
    const quarter = (Math.PI / 2) * side
    const alreadyBitten = new Set<Enemy>()
    for (const turn of [quarter, -quarter, 0, Math.PI].slice(0, stats.shots + extras)) {
      leaveVenom(attack, sweep(battle, { ...shape, heading: headingOf(player.facing + turn), length, halfAngle: 0, side: turn < 0 ? -1 : 1 }, { damage: stats.damage, shove: 5 }, events, alreadyBitten))
    }
  },
  advance({ battle, seconds }) {
    const bitten = envenomed.get(battle)
    if (!bitten) return
    for (const enemy of bitten) {
      if (enemy.health > 0 && enemy.burnSecondsLeft > 0) continue
      const wasKilledByVenom = enemy.health <= 0 && enemy.health + enemy.burnPerSecond * seconds > 0
      if (wasKilledByVenom) heal(battle, healingOfVenom)
      bitten.delete(enemy)
    }
  },
}
