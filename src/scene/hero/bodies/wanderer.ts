import { Mesh, type BufferGeometry } from 'three'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, outfits, torsoGeometry } from './wandererOutfits'

const warmth = '#2c1a0a'

export const createWandererBody = (): HeroBody => {
  const finish = createFinish(warmth)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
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
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = outfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, legGeometry(outfit)))
      finish.restingEmissive.set(warmth).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => outfits[rank].lamp,
    move({ effort, stride, nod }: Motion) {
      body.position.y = Math.abs(Math.sin(stride)) * 0.22 * effort - nod * 0.09
      body.rotation.x = effort * 0.18
      body.rotation.z = Math.sin(stride) * 0.07 * effort
      head.rotation.x = nod * 0.2
      cloak.rotation.x = 0.16 + effort * 0.7 + Math.sin(stride * 2) * 0.1 * effort + nod * 0.08
      legs.forEach((leg, index) => (leg.rotation.x = Math.sin(stride + index * Math.PI) * 0.9 * effort))
    },
  }
}
