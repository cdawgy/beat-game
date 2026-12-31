import { Mesh, type BufferGeometry } from 'three'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { capeGeometry, headGeometry, legGeometry, pimOutfits, torsoGeometry } from './pimOutfits'

const footlight = '#24102c'
const stoop = 0.2
const crouch = 0.14

export const createPimBody = (): HeroBody => {
  const finish = createFinish(footlight)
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
      const outfit = pimOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit))
      swap(cloak, capeGeometry(outfit, rank))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(footlight).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => pimOutfits[rank].lamp,
    move({ effort, stride, nod, elapsed }: Motion) {
      const skip = stride * 1.3
      body.position.y = Math.abs(Math.sin(skip)) * 0.26 * effort - crouch - nod * 0.07
      body.rotation.x = stoop + effort * 0.14
      body.rotation.z = Math.sin(skip) * 0.13 * effort + Math.sin(elapsed * 1.4) * 0.025
      head.rotation.x = nod * 0.2 - stoop * 0.8
      head.rotation.z = Math.sin(elapsed * 0.9) * 0.14 * (1 - effort) - body.rotation.z * 0.6
      cloak.rotation.x = 0.2 + effort * 0.6 + nod * 0.08
      legs.forEach((leg, index) => (leg.rotation.x = Math.sin(skip + index * Math.PI) * effort))
    },
  }
}
