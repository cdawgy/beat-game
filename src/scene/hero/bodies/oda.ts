import { Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish } from '../gear'
import type { HeroBody, Motion } from './heroBody'
import { basketGeometry, cloakGeometry, headGeometry, legGeometry, odaOutfits, torsoGeometry } from './odaOutfits'

const earthGlow = '#24180a'
const broad = 1.08

export const createOdaBody = (): HeroBody => {
  const finish = createFinish(earthGlow)
  const skin = () => new Mesh(undefined, finish.solid)
  const cloak = skin()
  const anatomy = createAnatomy(cloak, skin)
  const { body, head, legs } = anatomy
  const torso = attach(body, skin(), 0, 0, 0)
  const face = attach(head, skin(), 0, 0, 0)
  const basket = attach(body, skin(), 0, 1.62, -0.72)
  torso.scale.set(broad, 1, broad)
  let lean = 0

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  return {
    anatomy,
    finishes: [finish],
    stiffCloak: cloak,
    dress(rank: number) {
      const outfit = odaOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, headGeometry(outfit, rank))
      swap(cloak, cloakGeometry(outfit, rank))
      swap(basket, basketGeometry(outfit, rank))
      legs.forEach((leg) => swap(leg, legGeometry(outfit)))
      finish.restingEmissive.set(earthGlow).multiplyScalar(1 + rank * 0.2)
    },
    lampAt: (rank) => odaOutfits[rank].lamp,
    move({ effort, stride, turning, nod, elapsed, seconds }: Motion) {
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.14)) * effort, 6, seconds)
      body.position.y = Math.abs(Math.sin(stride)) * 0.07 * effort - nod * 0.07 + Math.sin(elapsed * 1.2) * 0.015 * (1 - effort)
      body.rotation.x = 0.04 + effort * 0.13
      body.rotation.z = Math.sin(stride) * 0.07 * effort - lean * 0.2
      head.rotation.x = nod * 0.12 - effort * 0.08
      head.rotation.z = -body.rotation.z * 0.5
      cloak.rotation.x = 0.1 + effort * 0.45 + Math.sin(stride * 2) * 0.07 * effort + nod * 0.05
      cloak.rotation.z = Math.sin(elapsed * 1.1) * 0.025
      basket.rotation.x = -0.08 - Math.sin(stride * 2) * 0.05 * effort - nod * 0.06
      basket.rotation.z = -Math.sin(stride) * 0.08 * effort
      legs.forEach((leg, index) => {
        const phase = stride + index * Math.PI
        leg.rotation.x = Math.sin(phase) * 0.75 * effort
        leg.position.y = 0.66 + Math.max(0, Math.cos(phase)) * 0.1 * effort + body.position.y * 0.5
      })
    },
  }
}
