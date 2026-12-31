import { Mesh, type BufferGeometry } from 'three'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { capeGeometry, courtOutfits, headGeometry, legGeometry, torsoGeometry } from './ysoldeOutfits'

const dusk = '#2a0c22'

export const createYsoldeBody = (): HeroBody => {
  const finish = createFinish(dusk)
  const skin = () => new Mesh(undefined, finish.solid)
  const cape = skin()
  const anatomy = createAnatomy(cape, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)

  const swap = (mesh: Mesh, geometry: BufferGeometry) => {
    mesh.geometry.dispose()
    mesh.geometry = geometry
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cape,
    dress(rank: number) {
      const outfit = courtOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit))
      swap(cape, capeGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, legGeometry(outfit)))
      finish.restingEmissive.set(dusk).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => courtOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed }: Motion) {
      body.position.y = Math.abs(Math.sin(stride)) * 0.14 * effort - nod * 0.07
      body.rotation.x = effort * 0.24
      body.rotation.z = Math.max(-0.14, Math.min(0.14, -turning * 0.04)) * effort
      head.rotation.x = nod * 0.18 - effort * 0.12
      cape.rotation.x = 0.14 + effort * 0.85 + Math.sin(stride * 2) * 0.12 * effort + nod * 0.08
      cape.rotation.z = -0.06 - effort * 0.12 + Math.sin(elapsed * 1.6) * 0.04
      legs.forEach((leg, index) => (leg.rotation.x = Math.sin(stride + index * Math.PI) * 0.85 * effort))
    },
  }
}
