import { AdditiveBlending, Mesh, MeshBasicMaterial, ShaderMaterial, type Object3D } from 'three'
import { ownedWeapons } from '../../../world/arsenal'
import { easeToward } from '../../../world/maths'
import type { Battle } from '../../../world/state'
import { calmFor } from './shared'

const comfortableWeapons = 1.4
const weightOfEvolved = 1.1
const shareDuringWarnings = 0.42
const settleRate = 9

const glowsOf = (objects: Object3D[]) => {
  const materials = new Set(objects.flatMap((object) => (object instanceof Mesh ? [object.material].flat() : [])))
  return [...materials].filter((material) => material.blending === AdditiveBlending)
}

export const createExposure = (objects: Object3D[]) => {
  const glows = glowsOf(objects)
  let level = 1

  return {
    level: () => level,
    settle({ loadout, evolved, strikes }: Battle, seconds: number) {
      const isWarned = strikes.some((strike) => strike.effect !== 'shot' && !strike.hasLanded)
      const wanted = calmFor(ownedWeapons(loadout).length + evolved.length * weightOfEvolved, comfortableWeapons) * (isWarned ? shareDuringWarnings : 1)
      level = easeToward(level, wanted, settleRate, seconds)
      for (const glow of glows) {
        if (glow instanceof MeshBasicMaterial) glow.color.setScalar(level)
        else if (glow instanceof ShaderMaterial) glow.uniforms.exposure.value = level
      }
    },
  }
}
