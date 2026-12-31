import { Mesh, type BufferGeometry } from 'three'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { cloakGeometry, headGeometry, legGeometry, orinOutfits, stumpGeometry, torsoGeometry, wingGeometry, wingRoot } from './orinOutfits'

const emberGlow = '#2a1606'
const heaviness = 0.7

export const createOrinBody = (): HeroBody => {
  const finish = createFinish(emberGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  const wing = attach(body, skin(), wingRoot.x, wingRoot.y, wingRoot.z)
  const stump = attach(body, skin(), -wingRoot.x, wingRoot.y, wingRoot.z)

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: null,
    dress(rank: number) {
      const outfit = orinOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      swap(wing, wingGeometry(outfit, rank))
      swap(stump, stumpGeometry(outfit))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(emberGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => orinOutfits[rank].lamp,
    move({ effort, stride, nod, elapsed }: Motion) {
      const tread = stride * heaviness
      const sway = Math.sin(tread) * effort
      body.position.y = Math.abs(Math.sin(tread)) * 0.12 * effort - nod * 0.11
      body.rotation.x = 0.03 + effort * 0.12
      body.rotation.z = sway * 0.12
      body.rotation.y = sway * 0.09
      head.rotation.x = nod * 0.13
      cloak.rotation.x = 0.1 + effort * 0.38 + nod * 0.05
      wing.rotation.y = effort * 0.35 + Math.sin(elapsed * 1.3) * 0.05
      wing.rotation.z = -nod * 0.07 - effort * 0.08
      stump.rotation.z = Math.sin(elapsed * 1.3) * 0.03 + nod * 0.05
      legs.forEach((leg, index) => {
        const phase = tread + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.6 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.14 * effort
      })
    },
  }
}
