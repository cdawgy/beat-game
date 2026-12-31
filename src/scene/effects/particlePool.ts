import { Color, OctahedronGeometry, type BufferGeometry, type Material } from 'three'
import { createInstances } from './instances'
import { glowMaterial } from './materials'

export type Spark = {
  x: number
  y: number
  z: number
  velocityX: number
  velocityY: number
  velocityZ: number
  life: number
  delay?: number
  size: number
  gravity?: number
  drag?: number
  from: Color
  to?: Color
}

type Particle = Required<Omit<Spark, 'from' | 'to' | 'delay'>> & { age: number; from: Color; to: Color }

const createParticle = (): Particle => ({ x: 0, y: 0, z: 0, velocityX: 0, velocityY: 0, velocityZ: 0, life: 0, age: 0, size: 0, gravity: 0, drag: 0, from: new Color(), to: new Color() })

export const createParticlePool = (capacity: number, shape: BufferGeometry = new OctahedronGeometry(0.5), material: Material = glowMaterial()) => {
  const instances = createInstances(shape, material, capacity)
  instances.mesh.renderOrder = 6
  const particles = Array.from({ length: capacity }, createParticle)
  const tint = new Color()
  let next = 0

  const move = (particle: Particle, seconds: number) => {
    const damping = Math.exp(-particle.drag * seconds)
    particle.velocityX *= damping
    particle.velocityZ *= damping
    particle.velocityY = particle.velocityY * damping - particle.gravity * seconds
    particle.x += particle.velocityX * seconds
    particle.y = Math.max(0.1, particle.y + particle.velocityY * seconds)
    particle.z += particle.velocityZ * seconds
  }

  const draw = (particle: Particle) => {
    const spent = particle.age / particle.life
    tint.lerpColors(particle.from, particle.to, spent)
    instances.add({ x: particle.x, y: particle.y, z: particle.z, yaw: particle.age * 9, pitch: particle.age * 7, scaleX: particle.size * (1 - spent * spent), colour: tint })
  }

  return {
    mesh: instances.mesh,
    emit({ from, to = from, delay = 0, gravity = 0, drag = 0, ...spark }: Spark) {
      const particle = particles[next]
      next = (next + 1) % capacity
      Object.assign(particle, spark, { gravity, drag, age: -delay })
      particle.from.copy(from)
      particle.to.copy(to)
    },
    update(seconds: number) {
      instances.begin()
      for (const particle of particles) {
        if (particle.age >= particle.life) continue
        particle.age += seconds
        if (particle.age < 0 || particle.age >= particle.life) continue
        move(particle, seconds)
        draw(particle)
      }
      instances.commit()
    },
    clear() {
      particles.forEach((particle) => (particle.age = particle.life))
    },
  }
}

export type ParticlePool = ReturnType<typeof createParticlePool>
