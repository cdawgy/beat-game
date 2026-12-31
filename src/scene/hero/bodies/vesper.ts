import { Group, Mesh, type BufferGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { combine } from '../../creatures/parts'
import { attach, createAnatomy } from '../anatomy'
import { createFinish, type Finish } from '../gear'
import { hangingChain } from './chainLinks'
import type { HeroBody, Motion } from './heroBody'
import { createMistPuffs } from './mistPuffs'
import { createSpectralRobe } from './spectralRobe'
import { hoodGeometry, maskGeometry, spectralOutfits, torsoGeometry, wrist } from './vesperOutfits'

const chill = '#0a2a36'
const robeGlow = '#0e4650'
const hoverHeight = 0.2
const linksPerWrist = [4, 3]
const chainSpring = 26
const chainDamping = 3.2

export const createVesperBody = (): HeroBody => {
  const finish = createFinish(chill)
  const robe = createSpectralRobe()
  const mist = createMistPuffs(spectralOutfits[0].mist)
  const spectral: Finish = { solid: robe.material, radiant: mist.material, restingEmissive: robe.material.emissive.set(robeGlow).clone() }
  const anatomy = createAnatomy(new Group(), () => new Group())
  const { body, head, legs, cloak } = anatomy
  const torso = attach(body, new Mesh(undefined, finish.solid), 0, 0, 0)
  const face = attach(head, new Mesh(undefined, finish.solid), 0, 0, 0)
  const chains = [-1, 1].map((side) => attach(body, new Mesh(undefined, finish.solid), side * (wrist.x + 0.01), wrist.y - 0.1, wrist.z + 0.03))
  attach(body, robe.mesh, 0, 0, 0)
  attach(anatomy.figure, mist.group, 0, 0, 0)
  let swing = 0
  let swingSpeed = 0
  let lean = 0

  const swap = (mesh: Mesh, parts: BufferGeometry[]) => {
    mesh.geometry.dispose()
    mesh.geometry = combine(parts)
  }

  const swingChains = ({ effort, elapsed, nod, seconds }: Motion) => {
    const rest = effort * 0.95 + nod * 0.14
    swingSpeed += ((rest - swing) * chainSpring - swingSpeed * chainDamping) * seconds
    swing += swingSpeed * seconds
    chains.forEach((chain, index) => chain.rotation.set(swing + Math.sin(elapsed * 1.7 + index * 2) * 0.07, 0, (index ? 1 : -1) * 0.08 + Math.sin(elapsed * 1.3 + index) * 0.06))
  }

  return {
    anatomy,
    finishes: [finish, spectral],
    stiffCloak: null,
    dress(rank: number) {
      const outfit = spectralOutfits[rank]
      swap(torso, torsoGeometry(outfit, rank))
      swap(face, [...hoodGeometry(outfit), ...maskGeometry(outfit)])
      chains.forEach((chain, index) => swap(chain, hangingChain(linksPerWrist[index], outfit.iron, outfit.eyes)))
      robe.dye(outfit.robe, outfit.mist)
      finish.restingEmissive.set(chill).multiplyScalar(1 + rank * 0.15)
    },
    lampAt: (rank) => spectralOutfits[rank].lamp,
    move(motion: Motion) {
      const { effort, turning, nod, elapsed, seconds } = motion
      lean = easeToward(lean, Math.max(-1, Math.min(1, turning * 0.16)) * effort, 8, seconds)
      body.position.y = hoverHeight + Math.sin(elapsed * 1.9) * 0.05 - nod * 0.12
      body.rotation.x = 0.03 + effort * 0.34
      body.rotation.z = -lean * 0.4
      head.rotation.x = nod * 0.16 - effort * 0.22
      cloak.rotation.x = 0.16 + effort * 0.5
      legs.forEach((leg, index) => {
        leg.position.y = 0.66 + body.position.y * 0.7 + Math.sin(elapsed * 1.9 + index * 0.8) * 0.03
        leg.rotation.x = effort * 0.5
      })
      robe.flow(motion)
      mist.drift(motion)
      swingChains(motion)
    },
  }
}
