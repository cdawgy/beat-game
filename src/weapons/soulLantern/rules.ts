import { slayBoss } from '../../profile/deedKinds'
import type { Weapon } from '../../world/arsenalTypes'
import { nearestTo, strike } from '../../world/combat'
import { guideFlyers, hunt, launch } from '../../world/crafts/flight'
import { burst, strengthOfExtras } from '../../world/crafts/striking'
import { headingOf } from '../../world/crafts/targeting'
import { startingFrom } from '../../world/grooves'
import { durationScale } from '../../world/relics'

const weapon = 'soulLantern'
const burstRadius = 4
const radiusOfSoul = 0.14
const strengthOfSoul = 0.06
const soulSpeed = 17
const soulSeconds = 1.8
const soulSight = 16
const soulShare = 0.45

export const soulLantern: Weapon = {
  name: 'Soul Lantern', rune: 'ᚹ', colour: '#7dffd6', pair: 'hourglass',
  introduction: 'Gathers the souls of the slain and sets them free in a burst.',
  evolution: { name: "Reaper's Light", description: 'Every soul in the burst hunts an enemy of its own.', gains: { reachThrough: 4 } },
  base: { damage: 18, size: 1, hitsPerBar: 1, shots: 1, reachThrough: 6 },
  follows: startingFrom('bass', 3),
  upgrades: [
    { text: 'Holds 3 more souls.', reachThrough: 3 },
    { text: '10 more damage.', damage: 10 },
    { text: 'The burst is 20% wider.', size: 0.2 },
    { text: 'One more burst each bar.', hitsPerBar: 1 },
    { text: 'Holds 3 more souls.', reachThrough: 3 },
    { text: 'The burst is 20% wider.', size: 0.2 },
    { text: '14 more damage.', damage: 14 },
  ],
  deed: slayBoss('dragon', 'the Dragon'),
  attack({ battle, player, stats, isEvolved, extras, events }) {
    const { souls } = battle
    burst(
      battle,
      { weapon, isEvolved, position: player.position, radius: (burstRadius + souls * radiusOfSoul) * stats.size },
      { damage: stats.damage * (1 + souls * strengthOfSoul) * strengthOfExtras(extras), shove: 7 },
      events,
    )
    battle.souls = 0
    if (!isEvolved || !souls) return
    const prey = nearestTo(battle, player.position, soulSight)
    for (let soul = 0; soul < souls; soul++) {
      launch(battle, {
        weapon, isEvolved,
        position: player.position,
        heading: headingOf((soul / souls) * Math.PI * 2),
        speed: soulSpeed,
        size: stats.size,
        damage: stats.damage * soulShare,
        secondsLeft: soulSeconds * durationScale(battle.loadout),
        target: prey.length ? prey[soul % prey.length] : null,
      })
    }
  },
  advance(moment) {
    const { battle, stats, events } = moment
    battle.souls = Math.min(stats.reachThrough, battle.souls + events.deaths.length)
    guideFlyers(moment, weapon, (soul) => {
      hunt(moment, soul, soulSight, (prey) => {
        strike(battle, prey, soul.position, soul.damage, 2, events)
        soul.secondsLeft = 0
      })
    })
  },
}
