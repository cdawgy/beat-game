import type { Color } from 'three'
import type { ParticlePool } from './particlePool'

type Burst = {
  x: number
  y: number
  z: number
  count: number
  speed: number
  lift: number
  life: number
  size: number
  from: Color
  to?: Color
  gravity?: number
  drag?: number
  spread?: number
}

const around = (amount: number) => amount * (0.5 + Math.random() * 0.5)

export const burst = (pool: ParticlePool, { x, y, z, count, speed, lift, life, size, from, to, gravity = 18, drag = 2, spread = 0 }: Burst) => {
  for (let piece = 0; piece < count; piece++) {
    const angle = Math.random() * Math.PI * 2
    const distance = Math.random() * spread
    const pace = around(speed)
    pool.emit({
      x: x + Math.sin(angle) * distance,
      y,
      z: z + Math.cos(angle) * distance,
      velocityX: Math.sin(angle) * pace,
      velocityY: around(lift),
      velocityZ: Math.cos(angle) * pace,
      life: around(life),
      size: around(size),
      gravity,
      drag,
      from,
      to,
    })
  }
}
