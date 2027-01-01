import { isBossKind } from '../../world/creatures'
import type { Point } from '../../world/maths'
import type { BattleEvents, Strike } from '../../world/state'
import { onward } from '../../world/strikeShapes'
import { usualLooks } from '../creatures/catalogue'
import type { Burst } from '../creatures/creature'
import type { Frame } from '../frame'
import { heroFall } from '../hero/falling'
import { burst } from './burst'
import type { EffectPart } from './effectPart'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'

const capacity = 900

const usualBurst: Burst = { colour: '#ffb45a', glow: 0.6 }
const burstColours = new Map(Object.entries(usualLooks).map(([kind, { burst: { colour, glow } = usualBurst }]) => [kind, glowing(colour, glow)]))

const dust = glowing('#8a6a48', 0.8)
const dustFading = glowing('#2a1e14', 1)
const sparks = glowing('#ffd0a0', 2.2)
const gold = glowing('#ffd34d', 2.4)
const goldFading = glowing('#ff9d1c', 1.2)
const shadow = glowing('#7a3cff', 1.4)
const shadowFading = glowing('#14062e', 1)
const impact = glowing('#fff1c9', 0.9)
const criticalImpact = glowing('#ffb52e', 1.6)
const mostHitSparksPerStep = 14
const hurt = glowing('#ff3b30', 2.2)
const landingDust = glowing('#b9a68c', 0.9)
const dustPuffs = 26

const pointOnStrike = (strike: Strike, share: number): Point => {
  if (strike.shape === 'arc') {
    const { centre, heading, hollow = 0, spread = Math.PI, width } = strike
    return onward(centre, Math.atan2(heading.x, heading.z) + (share * 2 - 1) * spread, Math.max(hollow + 1, width * 0.75))
  }
  if (strike.shape === 'line') {
    const along = share * strike.length
    return { x: strike.centre.x + strike.heading.x * along, z: strike.centre.z + strike.heading.z * along }
  }
  const angle = share * Math.PI * 2
  return { x: strike.centre.x + Math.sin(angle) * strike.width * 0.8, z: strike.centre.z + Math.cos(angle) * strike.width * 0.8 }
}

export const createEventBursts = (): EffectPart => {
  const pool = createParticlePool(capacity)

  const scatterDeath = ({ position, kind }: BattleEvents['deaths'][number], events: BattleEvents) => {
    const isBoss = isBossKind(kind)
    burst(pool, {
      x: position.x, y: isBoss ? 2.5 : 1, z: position.z,
      count: isBoss ? 110 : events.deaths.length > 8 ? 3 : 5,
      speed: isBoss ? 17 : 7,
      lift: isBoss ? 16 : 8,
      life: isBoss ? 1.2 : 0.5,
      size: isBoss ? 0.6 : 0.42,
      spread: isBoss ? 2 : 0.3,
      from: burstColours.get(kind)!,
    })
  }

  const kickUpDust = (strike: Strike) => {
    const places = 7
    for (let place = 0; place < places; place++) {
      const { x, z } = pointOnStrike(strike, (place + 0.5) / places)
      burst(pool, { x, y: 0.4, z, count: 3, speed: 4, lift: 4, life: 0.55, size: 0.8, from: dust, to: dustFading, gravity: 6, spread: strike.shape === 'arc' ? 1.5 : strike.width / 3 })
      burst(pool, { x, y: 0.4, z, count: 2, speed: 8, lift: 10, life: 0.35, size: 0.22, from: sparks })
    }
  }

  const showerGold = ({ x, z }: Point) => {
    burst(pool, { x, y: 3, z, count: 140, speed: 11, lift: 24, life: 1.7, size: 0.55, from: gold, to: goldFading, gravity: 22, drag: 0.8, spread: 1.5 })
    burst(pool, { x, y: 1, z, count: 60, speed: 26, lift: 3, life: 0.8, size: 0.6, from: gold, to: goldFading, gravity: 4 })
  }

  const gatherShadows = ({ x, z }: Point) => {
    for (let piece = 0; piece < 70; piece++) {
      const angle = (piece / 70) * Math.PI * 2
      pool.emit({ x: x + Math.sin(angle) * 1.5, y: 0.7, z: z + Math.cos(angle) * 1.5, velocityX: Math.sin(angle) * 16, velocityY: 1 + Math.random() * 3, velocityZ: Math.cos(angle) * 16, life: 0.9, size: 0.8, drag: 2, from: shadow, to: shadowFading })
    }
  }

  const sparkHits = (hits: BattleEvents['hits']) => {
    for (const { position, isCritical } of hits.slice(0, mostHitSparksPerStep)) {
      burst(pool, { x: position.x, y: 1.1, z: position.z, count: isCritical ? 6 : 3, speed: isCritical ? 13 : 9, lift: 5, life: 0.22, size: isCritical ? 0.34 : 0.22, from: isCritical ? criticalImpact : impact, drag: 5 })
    }
  }

  const raiseLandingDust = ({ x, z }: Point) => {
    for (let puff = 0; puff < dustPuffs; puff++) {
      const angle = (puff / dustPuffs) * Math.PI * 2 + Math.random() * 0.3
      const pace = 4 + Math.random() * 5
      pool.emit({ x: x + Math.sin(angle) * 0.5, y: 0.3, z: z + Math.cos(angle) * 0.5, velocityX: Math.sin(angle) * pace, velocityY: 1 + Math.random() * 2.5, velocityZ: Math.cos(angle) * pace, life: 0.5 + Math.random() * 0.3, delay: heroFall.seconds, size: 0.6 + Math.random() * 0.5, gravity: 5, drag: 3.5, from: landingDust, to: dustFading })
    }
  }

  return {
    objects: [pool.mesh],
    react(events: BattleEvents, { battle, player }: Frame) {
      events.deaths.forEach((death) => scatterDeath(death, events))
      for (const strike of events.landed) if (strike.effect !== 'shot') kickUpDust(strike)
      if (events.bossFell) showerGold(events.bossFell)
      if (events.playerFell) raiseLandingDust(player.position)
      if (events.bossArrived) gatherShadows(battle.enemies.find((enemy) => enemy.kind === events.bossArrived)?.position ?? player.position)
      sparkHits(events.hits)
      if (events.damageTaken) burst(pool, { x: player.position.x, y: 1.4, z: player.position.z, count: Math.min(50, 14 + Math.round(events.damageTaken)), speed: 11, lift: 9, life: 0.5, size: 0.45, from: hurt })
    },
    update: ({ seconds }: Frame) => pool.update(seconds),
    clear: pool.clear,
  }
}
