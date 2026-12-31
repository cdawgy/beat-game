import { AdditiveBlending, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, TorusGeometry } from 'three'
import { heightAt } from '../../world/mapOf'
import type { WarDrum } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'
import type { PropMaterials } from '../world/instances'
import { box, buildProp, gem, glow, tube } from '../world/parts'
import { createGroundRing } from './groundRing'
import { createLightColumn } from './lightColumn'
import { standing, type QuestPiece } from './questPiece'

const paints = ['#1fc8ff', '#ff3ea5', '#8cff2e', '#b55cff', '#ffd21f', '#ff7a14']
const skinColour = new Color('#d8c49a')
const soundedColour = new Color('#8a6a20')
const rightColour = new Color('#3dff6a')
const wrongColour = new Color('#ff1a0a')
const skinHeight = 2.35
const flashSeconds = 0.6
const freshStrikeSeconds = 0.4

const createDrumBody = (paint: string) =>
  buildProp([
    tube('#3a2416', 1.25, 1, 0.35, [0, 0.4, 0], undefined, 12),
    tube(paint, 1.65, 1.25, 1.7, [0, 1.4, 0], undefined, 12),
    tube('#f0d890', 1.72, 1.72, 0.22, [0, 2.2, 0], undefined, 12),
    tube('#f0d890', 1.34, 1.34, 0.2, [0, 0.66, 0], undefined, 12),
    ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap((index) => {
      const angle = (index / 8) * Math.PI * 2
      return [
        box('#2a1a10', [0.12, 1.7, 0.12], [Math.sin(angle) * 1.52, 1.42, Math.cos(angle) * 1.52], [0, angle, 0.28]),
        glow(gem(paint, [0.16, 0.34, 0.16], [Math.sin(angle) * 1.68, 1.35, Math.cos(angle) * 1.68])),
      ]
    }),
  ])

const createDrum = (map: RealmMap, drum: WarDrum, place: number, materials: PropMaterials) => {
  const { x, z } = drum.position
  const paint = paints[place % paints.length]
  const colour = new Color(paint)
  const body = standing(createDrumBody(paint), materials)
  const skinMaterial = new MeshBasicMaterial({ color: skinColour })
  const skin = new Mesh(new CylinderGeometry(1.55, 1.55, 0.16, 16), skinMaterial)
  skin.position.y = skinHeight
  const rimMaterial = new MeshBasicMaterial({ color: paint, transparent: true, blending: AdditiveBlending, depthWrite: false })
  const rim = new Mesh(new TorusGeometry(1.7, 0.16, 8, 32).rotateX(Math.PI / 2), rimMaterial)
  rim.position.y = skinHeight + 0.05
  body.add(skin, rim, new Mesh(new TorusGeometry(0.6, 0.07, 6, 6).rotateX(Math.PI / 2).translate(0, skinHeight + 0.1, 0), new MeshLambertMaterial({ color: '#5a3a20' })))
  const floor = heightAt(map, drum.position)
  body.position.set(x, floor, z)
  const column = createLightColumn(paint, 1.2)
  column.mesh.position.set(x, floor + skinHeight, z)
  const ring = createGroundRing(paint, x, z, Math.max(2.4, drum.radius))
  let glowing = 0
  let flash = 0
  let flashColour = rightColour
  let bounce = 0

  return {
    group: new Group().add(body, column.mesh, ring.mesh),
    flashAs(colour: Color) {
      flash = 1
      bounce = 1
      flashColour = colour
    },
    update({ seconds, beatPulse, elapsed }: Frame, state: WarDrum, isCircleLive: boolean) {
      flash = Math.max(0, flash - seconds / flashSeconds)
      bounce = Math.max(0, bounce - seconds * 3.5)
      glowing += ((state.isGlowing ? 1 : 0) - glowing) * Math.min(1, seconds * 18)
      const hop = glowing * (0.3 + beatPulse * 0.5) + Math.sin(bounce * Math.PI) * 0.6
      body.position.y = floor + hop
      body.scale.set(1 + glowing * 0.16 - bounce * 0.05, 1 + glowing * 0.16 - Math.sin(bounce * Math.PI) * 0.16, 1 + glowing * 0.16 - bounce * 0.05)
      const resting = state.isSounded ? soundedColour : skinColour
      skinMaterial.color.copy(resting).multiplyScalar(state.isSounded ? 1 : 0.55).lerp(colour, glowing)
      skinMaterial.color.multiplyScalar(1 + glowing * 0.9)
      skinMaterial.color.lerp(flashColour, flash)
      rimMaterial.color.copy(colour).lerp(flashColour, flash).multiplyScalar(0.5 + glowing * 1.5 + flash * 1.5)
      column.shine(glowing * 0.85 + flash * 0.9 + (state.isSounded || !isCircleLive ? 0 : 0.14 + beatPulse * 0.05), flash > 0.05 ? flashColour : colour)
      ring.uniforms.filled.value = state.isSounded ? 1 : glowing + flash
      ring.uniforms.colour.value.copy(colour).lerp(flashColour, flash)
      ring.uniforms.brightness.value = (state.isSounded ? 0.3 : 0.65) + glowing * 0.6 + flash * 0.8 + Math.sin(elapsed * 2) * 0.05
    },
  }
}

export const createDrums = (map: RealmMap, drums: WarDrum[], materials: PropMaterials): QuestPiece => {
  const placeInCircle = (drum: WarDrum) => drums.filter((other) => other.circle === drum.circle).indexOf(drum)
  const pieces = drums.map((drum) => createDrum(map, drum, placeInCircle(drum), materials))
  const struckBefore = drums.map(() => freshStrikeSeconds)

  return {
    group: new Group().add(...pieces.map((piece) => piece.group)),
    react(events: BattleEvents, { battle }: Frame) {
      for (const { kind, order } of events.drumBeats) {
        if (kind !== 'missed') continue
        const index = battle.quest.drums.findIndex((drum) => drum.circle === battle.quest.drumCall?.circle && drum.order === order)
        pieces[index]?.flashAs(wrongColour)
      }
    },
    update(frame: Frame) {
      const { quest } = frame.battle
      quest.drums.forEach((drum, index) => {
        if (drum.secondsSinceStruck < struckBefore[index]) pieces[index]?.flashAs(rightColour)
        struckBefore[index] = drum.secondsSinceStruck
        pieces[index]?.update(frame, drum, !quest.drumCall || quest.drumCall.circle === drum.circle)
      })
    },
  }
}
