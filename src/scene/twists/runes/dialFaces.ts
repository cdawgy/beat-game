import { BoxGeometry, Color, CylinderGeometry, Group, MeshBasicMaterial, MeshLambertMaterial } from 'three'
import { heightAt } from '../../../world/mapOf'
import type { RealmMap } from '../../../world/realmMap'
import { dialRuneCount, type Dial, type RunesState } from '../../../world/runes/state'
import { createDiscs } from '../../effects/discs'
import { createInstances } from '../../effects/instances'
import { glowing } from '../../effects/materials'
import type { Frame } from '../../frame'
import { createLightColumn } from '../../quest/lightColumn'

const mostDials = 3
const faceRadius = 10
const pipRadius = 2.3

const stone = new Color('#4a4038')
const unlit = new Color('#221c18')
const lit = glowing('#ffd23c', 1.6)
const sounded = glowing('#fff4c0', 2.2)
const rim = glowing('#d8a048', 1)
const beam = new Color('#8fd4ff')
const goldBeam = new Color('#ffc040')

export const createDialFaces = (map: RealmMap, dials: Dial[]) => {
  const faces = createDiscs(mostDials)
  const hubs = createInstances(new CylinderGeometry(3.2, 3.6, 0.5, 8), new MeshLambertMaterial({ flatShading: true }), mostDials)
  const pips = createInstances(new BoxGeometry(0.8, 0.4, 1.3), new MeshBasicMaterial(), mostDials * dialRuneCount)
  const columns = dials.map(({ centre }) => {
    const column = createLightColumn('#8fd4ff', 1.2)
    column.mesh.position.set(centre.x, heightAt(map, centre), centre.z)
    return column
  })

  const draw = (dial: Dial, index: number, beatPulse: number) => {
    const { x, z } = dial.centre
    faces.add({ x, z, y: 0.16, radius: faceRadius, colour: dial.isDone ? lit : rim, edgeAlpha: dial.isDone ? 0.5 : 0.35 + beatPulse * 0.2, fillAlpha: 0.06, edgeWidth: 0.08 })
    hubs.add({ x, z, y: 0.2, colour: stone })
    dial.runes.forEach((rune, place) => {
      const angle = (place / dialRuneCount) * Math.PI * 2
      const isSounded = !dial.isDone && (dial.sounded & (1 << place)) !== 0
      pips.add({ x: x + Math.sin(angle) * pipRadius, z: z - Math.cos(angle) * pipRadius, y: rune.isGold ? 0.7 : 0.5, yaw: -angle, scaleX: isSounded ? 1.3 : 1, colour: isSounded ? sounded : rune.isGold ? lit : unlit })
    })
    columns[index].shine(dial.isDone ? 0.14 : 0.34 + beatPulse * 0.14, dial.isDone ? goldBeam : beam)
  }

  return {
    group: new Group().add(faces.mesh, hubs.mesh, pips.mesh, ...columns.map(({ mesh }) => mesh)),
    update(state: RunesState, { beatPulse }: Frame) {
      faces.begin()
      hubs.begin()
      pips.begin()
      if (!state.isInArena) dials.forEach((dial, index) => draw(dial, index, beatPulse))
      else columns.forEach((column) => column.shine(0))
      faces.commit()
      hubs.commit()
      pips.commit()
    },
  }
}
