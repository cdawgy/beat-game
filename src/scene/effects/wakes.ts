import { heroOf } from '../../world/heroes'
import type { Point } from '../../world/maths'
import { currentRealm } from '../../world/progress'
import type { RealmId } from '../../world/realms'
import { looks } from '../looks'
import type { Frame } from '../frame'
import { isOverWater, isWading, shallowSurface } from '../terrain/ground'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'

const mostRipples = 120
const rippleSeconds = 0.9
const playerEvery = 0.17
const hoverRippleEvery = 0.3
const hoverRippleReach = 1.5
const mostEnemyRipplesPerSecond = 40
const enemyRippleRate = 2.2
const colours = new Map(Object.entries(looks).map(([realm, { theme }]) => [realm, glowing(theme.water.splash, 0.8)]))
const colourIn = (realm: RealmId) => colours.get(realm)!

type Ripple = { x: number; z: number; age: number; reach: number }

export const createWakes = (): EffectPart => {
  const discs = createDiscs(mostRipples)
  const splashes = createParticlePool(240)
  const ripples: Ripple[] = Array.from({ length: mostRipples }, () => ({ x: 0, z: 0, age: rippleSeconds, reach: 1 }))
  let next = 0
  let sincePlayer = 0
  let enemyAllowance = 0

  const ripple = ({ x, z }: Point, reach: number) => {
    Object.assign(ripples[next], { x, z, reach, age: 0 })
    next = (next + 1) % mostRipples
  }

  const splash = ({ x, z }: Point, pieces: number, realm: RealmId) => {
    for (let piece = 0; piece < pieces; piece++) {
      const angle = Math.random() * Math.PI * 2
      splashes.emit({ x: x + Math.sin(angle) * 0.6, y: 0.5, z: z + Math.cos(angle) * 0.6, velocityX: Math.sin(angle) * 3, velocityY: 2.5 + Math.random() * 3, velocityZ: Math.cos(angle) * 3, life: 0.4, size: 0.24, gravity: 16, from: colourIn(realm) })
    }
  }

  const hoverPlayer = ({ player, seconds }: Frame) => {
    sincePlayer += seconds
    if (sincePlayer < hoverRippleEvery || !isOverWater(player.position)) return
    sincePlayer = 0
    ripple(player.position, hoverRippleReach)
  }

  const wadePlayer = ({ player, seconds, battle }: Frame) => {
    sincePlayer += seconds
    if (sincePlayer < playerEvery || !isWading(player.position)) return
    const isMoving = Math.hypot(player.velocity.x, player.velocity.z) > 1
    if (!isMoving && sincePlayer < playerEvery * 4) return
    sincePlayer = 0
    ripple(player.position, isMoving ? 2.4 : 1.8)
    if (isMoving) splash(player.position, 5, currentRealm(battle).id)
  }

  const wadeEnemies = ({ battle, seconds }: Frame) => {
    enemyAllowance = Math.min(8, enemyAllowance + seconds * mostEnemyRipplesPerSecond)
    for (const enemy of battle.enemies) {
      if (enemyAllowance < 1) return
      if (Math.random() > seconds * enemyRippleRate || !isWading(enemy.position)) continue
      enemyAllowance -= 1
      ripple(enemy.position, 1.6)
    }
  }

  return {
    objects: [discs.mesh, splashes.mesh],
    update(frame: Frame) {
      if (heroOf(frame.battle).hoverSeconds === null) wadePlayer(frame)
      else hoverPlayer(frame)
      wadeEnemies(frame)
      const colour = colourIn(currentRealm(frame.battle).id)
      discs.begin()
      for (const each of ripples) {
        if (each.age >= rippleSeconds) continue
        each.age += frame.seconds
        const spent = Math.min(1, each.age / rippleSeconds)
        discs.add({ x: each.x, z: each.z, y: 0.07 - shallowSurface * 0.5, radius: 0.5 + each.reach * Math.sqrt(spent), colour, edgeAlpha: 0.85 * (1 - spent), fillAlpha: 0, edgeWidth: 0.2 })
      }
      discs.commit()
      splashes.update(frame.seconds)
    },
    clear() {
      ripples.forEach((each) => (each.age = rippleSeconds))
      splashes.clear()
    },
  }
}
