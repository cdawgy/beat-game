import { Mesh, type BufferGeometry } from 'three'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import { bootGeometry, diverOutfits, helmetGeometry, tankGeometry, torsoGeometry } from './corrinOutfits'
import type { HeroBody, Motion } from './heroBody'

const depth = '#0c2420'

export const createCorrinBody = (): HeroBody => {
  const finish = createFinish(depth)
  const skin = () => new Mesh(undefined, finish.solid)
  const tanks = skin()
  const anatomy = createAnatomy(tanks, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const helmet = attach(head, skin(), 0, 0, 0)

  const swap = (mesh: Mesh, geometry: BufferGeometry) => {
    mesh.geometry.dispose()
    mesh.geometry = geometry
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: null,
    dress(rank: number) {
      const outfit = diverOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(helmet, helmetGeometry(outfit, rank))
      swap(tanks, tankGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, bootGeometry(outfit)))
      finish.restingEmissive.set(depth).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => diverOutfits[rank].lamp,
    move({ effort, stride, nod }: Motion) {
      body.position.y = Math.abs(Math.sin(stride)) * 0.12 * effort - nod * 0.07
      body.rotation.x = effort * 0.1
      body.rotation.z = Math.sin(stride) * 0.12 * effort
      head.rotation.x = nod * 0.12
      tanks.rotation.x = effort * 0.08 + nod * 0.04
      legs.forEach((leg, index) => (leg.rotation.x = Math.sin(stride + index * Math.PI) * 0.65 * effort))
    },
  }
}
