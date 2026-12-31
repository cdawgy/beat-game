import { NormalBlending } from 'three'
import type { EffectPart } from '../effectPart'
import type { FlashLight } from '../flashLight'
import { createParticlePool } from '../particlePool'
import { createSwaths } from './swaths'
import { createTrails } from './trails'

type Memory = { seed: number; height: number; strikes: number; lunge: number; isNew: boolean; firstBar: number }

const sparkCapacity = 1800

export const createKit = (flashLight: FlashLight) => {
  const sparks = createParticlePool(sparkCapacity)
  const swaths = createSwaths(420)
  const shades = createSwaths(120, NormalBlending)
  const trails = createTrails()
  let memories = new WeakMap<object, Memory>()

  const memoryOf = (owner: object) => {
    const known = memories.get(owner)
    if (known) return known
    const fresh = { seed: Math.random(), height: 1.4, strikes: 0, lunge: 0, isNew: true, firstBar: -1 }
    memories.set(owner, fresh)
    return fresh
  }

  return {
    sparks,
    swaths,
    shades,
    trails,
    flashLight,
    memoryOf,
    clock: 0,
    objects: [shades.mesh, swaths.mesh, trails.mesh, sparks.mesh],
    begin(seconds: number) {
      this.clock += seconds
      swaths.begin()
      shades.begin()
    },
    commit(seconds: number) {
      swaths.commit()
      shades.commit()
      trails.update(seconds)
      sparks.update(seconds)
    },
    clear() {
      memories = new WeakMap()
      trails.clear()
      sparks.clear()
    },
  }
}

export type Kit = ReturnType<typeof createKit>
export type CreateAttack = (kit: Kit) => EffectPart
