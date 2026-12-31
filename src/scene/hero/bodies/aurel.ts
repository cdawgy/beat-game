import { Mesh, type BufferGeometry } from 'three'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import { aurelOutfits, cloakGeometry, headGeometry, legGeometry, torsoGeometry } from './aurelOutfits'
import type { HeroBody, Motion } from './heroBody'

const dawnGlow = '#4a2c06'
const quickness = 1.25

export const createAurelBody = (): HeroBody => {
  const finish = createFinish(dawnGlow)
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
      const outfit = aurelOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      legs.forEach((leg, index) => swap(leg, legGeometry(outfit, index ? 1 : -1)))
      finish.restingEmissive.set(dawnGlow).multiplyScalar(1 + rank * 0.15)
    },
    lampAt: (rank) => aurelOutfits[rank].lamp,
    move({ effort, stride, nod, elapsed }: Motion) {
      const tread = stride * quickness
      body.position.y = Math.abs(Math.sin(tread)) * 0.2 * effort + Math.sin(elapsed * 2.2) * 0.02 - nod * 0.09
      body.rotation.x = 0.02 + effort * 0.22
      body.rotation.z = Math.sin(tread) * 0.08 * effort
      head.rotation.x = nod * 0.18 - effort * 0.12
      head.rotation.z = Math.sin(elapsed * 1.1) * 0.05
      cloak.rotation.x = 0.14 + effort * 0.75 + nod * 0.07
      legs.forEach((leg, index) => {
        const phase = tread + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.85 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.18 * effort
      })
    },
  }
}
