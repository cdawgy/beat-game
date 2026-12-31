import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { nearestTo } from '../../world/combat'
import { guideFlyers, hunt, launch } from '../../world/crafts/flight'
import { strikeAround } from '../../world/crafts/striking'
import { headingOf } from '../../world/crafts/targeting'
import { startingFrom } from '../../world/grooves'
import { durationScale } from '../../world/relics'
import type { Flyer } from '../../world/state'

const weapon = 'boneFlute'
const spiritSpeed = 19
const spiritSeconds = 2.4
const wailRadius = 1.8
const spiritSight = 17

export const boneFlute: Weapon = {
  name: 'Bone Flute', rune: 'ᛇ', colour: '#e8dcc0', pair: 'scholarsQuill',
  introduction: 'Each note is a restless spirit that hunts down an enemy.',
  evolution: { name: 'Danse Macabre', description: 'Enemies killed by a spirit rise as new spirits.', gains: { shots: 1 } },
  base: { damage: 7, size: 1, hitsPerBar: 3, shots: 1, reachThrough: 0 },
  follows: startingFrom('hook', 1),
  upgrades: [
    { text: 'One more note each bar.', hitsPerBar: 1 },
    { text: '4 more damage.', damage: 4 },
    { text: 'Two spirits from every note.', shots: 1 },
    { text: 'Spirits pass through one enemy.', reachThrough: 1 },
    { text: 'One more note each bar.', hitsPerBar: 1 },
    { text: '4 more damage.', damage: 4 },
    { text: 'Three spirits from every note.', shots: 1 },
  ],
  deed: slayBoss('theCollector', 'the Collector'),
  attack({ battle, player, stats, isEvolved, extras }) {
    const prey = nearestTo(battle, player.position, spiritSight)
    const spirits = stats.shots + extras
    const twist = Math.random() * Math.PI * 2
    for (let spirit = 0; spirit < spirits; spirit++) {
      launch(battle, {
        weapon, isEvolved,
        position: player.position,
        heading: headingOf(twist + (spirit / spirits) * Math.PI * 2),
        speed: spiritSpeed,
        size: stats.size,
        damage: stats.damage,
        hitsLeft: 1 + stats.reachThrough,
        secondsLeft: spiritSeconds * durationScale(battle.loadout),
        target: prey.length ? prey[spirit % prey.length] : null,
      })
    }
  },
  advance(moment) {
    const { battle, events } = moment
    const riseFrom = (slain: Flyer['position'], { isEvolved, speed, size, damage }: Flyer) =>
      launch(battle, { weapon, isEvolved, position: slain, heading: headingOf(Math.random() * Math.PI * 2), speed, size, damage, secondsLeft: spiritSeconds })
    guideFlyers(moment, weapon, (spirit) => {
      hunt(moment, spirit, spiritSight, (prey) => {
        strikeAround(battle, prey, spirit.position, wailRadius * spirit.size, { damage: spirit.damage, shove: 3 }, events)
        spirit.hitsLeft -= 1
        if (spirit.hitsLeft <= 0) spirit.secondsLeft = 0
        if (spirit.isEvolved && prey.health <= 0) riseFrom(prey.position, spirit)
      })
    })
  },
}
