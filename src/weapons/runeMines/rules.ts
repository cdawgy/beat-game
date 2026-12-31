import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { clearSpent, place, placedOf } from '../../world/crafts/placing'
import { burst } from '../../world/crafts/striking'
import { closestTo, headingOf, offsetFrom } from '../../world/crafts/targeting'
import { beatsPerBar, hasCrossed } from '../../world/crafts/turns'
import { startingFrom } from '../../world/grooves'
import { distanceBetween } from '../../world/maths'
import { durationScale } from '../../world/relics'
import type { Battle, Placed } from '../../world/state'

const weapon = 'runeMines'
const mostMines = 24
const mineSeconds = 14
const blastRadius = 3.4
const tripShare = 0.65
const armingBeats = 0.5
const mineSpacing = 1.9
const lineReach = 2.4

const tripped = new WeakSet<Placed>()

const waiting = (battle: Battle) => placedOf(battle, weapon).filter((mine) => !mine.hasTriggered)

export const runeMines: Weapon = {
  name: 'Rune Mines', rune: 'ᛈ', colour: '#ff8a5c', pair: 'thornedMail',
  introduction: 'Leaves runes on the ground that explode when an enemy steps near.',
  evolution: { name: 'Ley Lines', description: 'One explosion sets off every rune close to it.', gains: { size: 0.25 } },
  base: { damage: 24, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 0 },
  follows: startingFrom('kick', 1),
  upgrades: [
    { text: 'One more rune each bar.', hitsPerBar: 1 },
    { text: 'Explosions are 20% wider.', size: 0.2 },
    { text: '10 more damage.', damage: 10 },
    { text: 'Two runes at once.', shots: 1 },
    { text: 'One more rune each bar.', hitsPerBar: 1 },
    { text: 'Explosions are 20% wider.', size: 0.2 },
    { text: '12 more damage.', damage: 12 },
  ],
  deed: slayBoss('theEngine', 'the Engine'),
  attack({ battle, player, stats, bar, isEvolved, extras }) {
    const mines = stats.shots + extras
    const twist = Math.random() * Math.PI * 2
    for (let mine = 0; mine < mines; mine++) {
      const position = mines === 1 ? player.position : offsetFrom(player.position, headingOf(twist + (mine / mines) * Math.PI * 2), mineSpacing)
      place(battle, { weapon, isEvolved, position, facing: twist, radius: blastRadius * stats.size, damage: stats.damage, secondsLeft: mineSeconds * durationScale(battle.loadout), startsAtBar: bar + armingBeats / beatsPerBar }, mostMines)
    }
  },
  advance({ battle, from, to, seconds, events }) {
    const isOnBeat = hasCrossed(from, to, beatsPerBar)
    const explode = (mine: Placed) => {
      mine.hasTriggered = true
      mine.secondsLeft = 0
      burst(battle, mine, { damage: mine.damage, shove: 9 }, events)
      if (!mine.isEvolved) return
      waiting(battle).forEach((other) => distanceBetween(other.position, mine.position) < mine.radius * lineReach && tripped.add(other))
    }
    const mines = waiting(battle)
    if (isOnBeat) mines.filter((mine) => tripped.has(mine)).forEach(explode)
    for (const mine of mines) {
      mine.age += seconds
      mine.secondsLeft -= seconds
      if (to >= mine.startsAtBar && !tripped.has(mine) && closestTo(battle, mine.position, mine.radius * tripShare)) tripped.add(mine)
    }
    clearSpent(battle)
  },
}
