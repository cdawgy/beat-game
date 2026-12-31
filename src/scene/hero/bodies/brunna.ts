import { Mesh, type BufferGeometry } from 'three'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import { brunnaOutfits, clothGeometry, headGeometry, legGeometry, torsoGeometry } from './brunnaOutfits'
import type { HeroBody, Motion } from './heroBody'

const forgeGlow = '#2a1408'
const shortStride = 1.15

export const createBrunnaBody = (): HeroBody => {
  const finish = createFinish(forgeGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: null,
    dress(rank: number) {
      const outfit = brunnaOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, clothGeometry(outfit, rank))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(forgeGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => brunnaOutfits[rank].lamp,
    move({ effort, stride, nod }: Motion) {
      const tread = stride * shortStride
      body.position.y = Math.abs(Math.sin(tread)) * 0.09 * effort - nod * 0.12
      body.rotation.x = 0.03 + effort * 0.1
      body.rotation.z = Math.sin(tread) * effort * 0.09
      body.rotation.y = 0
      head.rotation.x = nod * 0.14
      cloak.rotation.x = 0.06 + effort * 0.3 + nod * 0.05
      legs.forEach((leg, index) => {
        const phase = tread + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.55 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.13 * effort
      })
    },
  }
}
