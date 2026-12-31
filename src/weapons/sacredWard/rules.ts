import type { Weapon } from '../../world/arsenalTypes'
import { strike, type Attack } from '../../world/combat'
import { distanceBetween, type Point } from '../../world/maths'
import { durationScale } from '../../world/relics'
import type { Battle } from '../../world/state'

export const wardRadius = 4.2

const blessGround = (battle: Battle, centre: Point, radius: number) => {
  const secondsLeft = 3 * durationScale(battle.loadout)
  const underfoot = battle.holyGround.find((ground) => distanceBetween(ground.centre, centre) < radius * 0.6)
  if (underfoot) underfoot.secondsLeft = secondsLeft
  else battle.holyGround.push({ centre: { ...centre }, radius, secondsLeft })
}

const pulseWard = ({ battle, player, stats, step, isEvolved, extras, events }: Attack) => {
  const radius = wardRadius * stats.size
  const circles = [{ centre: player.position, radius }, ...battle.holyGround]
  if (isEvolved && step % 4 === 0) blessGround(battle, player.position, radius * 0.7)
  for (const enemy of battle.enemies) {
    if (circles.some((circle) => distanceBetween(circle.centre, enemy.position) < circle.radius + 0.4)) strike(battle, enemy, player.position, stats.damage * (1 + extras * 0.5), 2, events)
  }
}

export const sacredWard: Weapon = {
  name: 'Sacred Ward', rune: 'ᛟ', colour: '#fff0a0', pair: 'everburningCandle',
  introduction: 'A circle of light that burns whatever steps inside.',
  evolution: { name: 'Hallowed Ground', description: 'Leaves holy ground wherever you walk.' },
  base: { damage: 5, size: 1, hitsPerBar: 4, shots: 1, reachThrough: 0 },
  follows: ({ bass }) => bass,
  upgrades: [
    { text: 'The circle is 20% wider.', size: 0.2 },
    { text: '4 more damage.', damage: 4 },
    { text: 'Two more pulses each bar.', hitsPerBar: 2 },
    { text: 'The circle is 20% wider.', size: 0.2 },
    { text: '5 more damage.', damage: 5 },
    { text: 'Two more pulses each bar.', hitsPerBar: 2 },
    { text: '8 more damage.', damage: 8 },
  ],
  attack: pulseWard,
}
