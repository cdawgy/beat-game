import { ConeGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, SphereGeometry, TorusGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import type { WaitersState } from '../../../world/twists/musicalStatues/objectives/waiters'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { groundHeight } from '../../terrain/ground'

const radius = 3.1
const lifted = 4.4
const shutColour = '#9fb4d8'
const openColour = '#ffd23c'
const arrows = 6

const createLid = () => {
  const silver = new MeshLambertMaterial({ color: '#dfe7f5', flatShading: true, transparent: true, opacity: 0.72 })
  const trim = new MeshLambertMaterial({ color: '#8e9bb8', flatShading: true })
  return new Group().add(
    new Mesh(new SphereGeometry(radius, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.25, 1).translate(0, 0.25, 0), silver),
    new Mesh(new CylinderGeometry(radius * 1.08, radius * 1.12, 0.34, 9).translate(0, 0.25, 0), trim),
    new Mesh(new TorusGeometry(0.42, 0.14, 4, 6).translate(0, radius * 1.25 + 0.65, 0), trim),
    new Mesh(new OctahedronGeometry(0.34).translate(0, radius * 1.25 + 0.3, 0), trim),
  )
}

export const createCloche = () => {
  const lid = createLid()
  const column = createLightColumn('#ffffff', 1.4, 30)
  const shutRing = createGroundRing(shutColour, 0, 0, 4.2)
  const openRing = createGroundRing(openColour, 0, 0, 4.8)
  const gold = new MeshBasicMaterial({ color: openColour })
  const pointers = new Group().add(...Array.from({ length: arrows }, (_, index) => {
    const pointer = new Mesh(new ConeGeometry(0.42, 1.3, 3).rotateX(-Math.PI / 2).translate(0, 0.5, 5.4), gold)
    pointer.rotation.y = (index / arrows) * Math.PI * 2
    return pointer
  }))
  const place = new Group().add(lid, column.mesh, pointers)
  const group = new Group().add(place, shutRing.mesh, openRing.mesh)
  let raised = 0

  return {
    group,
    update({ seconds, beatPulse, elapsed }: Frame, state: WaitersState | null) {
      const waiter = state?.waiter
      group.visible = Boolean(waiter)
      if (!waiter || !state) return
      const { x, z } = waiter.position
      raised = easeToward(raised, state.isOpen ? 1 : 0, 14, seconds)
      place.position.set(x, groundHeight(x, z), z)
      lid.position.y = raised * lifted
      lid.rotation.z = raised * 0.35
      pointers.visible = openRing.mesh.visible = state.isOpen
      shutRing.mesh.visible = !state.isOpen
      pointers.rotation.y = elapsed * 0.4
      pointers.scale.setScalar(1 - beatPulse * 0.12)
      for (const { mesh, uniforms } of [shutRing, openRing]) {
        mesh.position.set(x, 0.3, z)
        uniforms.filled.value = 1 - waiter.health / waiter.fullHealth
        uniforms.brightness.value = 1.1 + beatPulse * 0.4
      }
      column.shine(state.isNear ? 0.12 : 0.45 + beatPulse * 0.15, state.isOpen ? gold.color : undefined)
    },
  }
}
