import { CylinderGeometry, TorusGeometry } from 'three'
import { distanceBetween } from '../../world/maths'
import type { Pickup } from '../../world/state'
import type { Frame } from '../frame'
import { burst } from './burst'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import { joined, painted } from './geometry'
import { createInstances } from './instances'
import { glowing, solidMaterial } from './materials'
import { createParticlePool } from './particlePool'

const capacity = 400
const tossSeconds = 0.6
const tossHeight = 2.2
const takenWithin = 6
const sparkle = glowing('#fff0a0', 2.2)
const sparkleFading = glowing('#ffa010', 1)
const shine = glowing('#ffc21f', 0.7)

const createCoinGeometry = () =>
  joined(
    painted(new CylinderGeometry(0.46, 0.46, 0.2, 10).rotateX(Math.PI / 2), '#ffa800', 0.85),
    painted(new TorusGeometry(0.44, 0.08, 5, 10), '#ffd83a', 1.1),
    painted(new CylinderGeometry(0.2, 0.2, 0.3, 4).rotateX(Math.PI / 2), '#a85e00'),
  )

const sizeOf = (value: number) => 0.85 + Math.min(0.75, Math.log2(Math.max(1, value)) * 0.18)

const isCoin = ({ kind }: Pickup) => kind === 'coin'

export const createCoins = (): EffectPart => {
  const coins = createInstances(createCoinGeometry(), solidMaterial(), capacity)
  const glows = createDiscs(capacity)
  const sparks = createParticlePool(220)
  const ages = new Map<Pickup, number>()
  let clock = 0

  const sparkleAt = (x: number, z: number, count: number, height: number) =>
    burst(sparks, { x, y: height, z, count, speed: 5, lift: 7, life: 0.45, size: 0.26, from: sparkle, to: sparkleFading })

  const addCoin = (coin: Pickup, age: number, beatPulse: number) => {
    const { x, z } = coin.position
    const offset = x * 1.3 + z * 2.1
    const size = sizeOf(coin.value)
    const toss = age < tossSeconds ? Math.sin((age / tossSeconds) * Math.PI) * tossHeight * (0.6 + Math.abs(Math.sin(offset)) * 0.6) : 0
    coins.add({ x, y: 0.75 * size + toss + beatPulse * 0.18, z, yaw: clock * (coin.isChasing ? 18 : 3.4) + offset, scaleX: size * (1 + beatPulse * 0.14) })
    glows.add({ x, z, y: 0.14, radius: size * 0.65, colour: shine, edgeAlpha: 0.15 + beatPulse * 0.25, fillAlpha: 0.08, edgeWidth: 0.4 })
  }

  const celebrateTaken = (present: Set<Pickup>, { player }: Frame) => {
    for (const coin of ages.keys()) {
      if (present.has(coin)) continue
      ages.delete(coin)
      if (distanceBetween(coin.position, player.position) < takenWithin) sparkleAt(player.position.x, player.position.z, 5, 1.6)
    }
  }

  return {
    objects: [coins.mesh, glows.mesh, sparks.mesh],
    update(frame: Frame) {
      const { battle, beatPulse, seconds } = frame
      clock += seconds
      coins.begin()
      glows.begin()
      const present = new Set<Pickup>()
      for (const pickup of battle.pickups) {
        if (!isCoin(pickup)) continue
        present.add(pickup)
        const age = (ages.get(pickup) ?? 0) + seconds
        ages.set(pickup, age)
        addCoin(pickup, age, beatPulse)
      }
      celebrateTaken(present, frame)
      coins.commit()
      glows.commit()
      sparks.update(seconds)
    },
    clear() {
      ages.clear()
      sparks.clear()
    },
  }
}
