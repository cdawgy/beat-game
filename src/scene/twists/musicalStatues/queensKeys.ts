import { Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry } from 'three'
import { easeToward } from '../../../world/maths'
import { keyRadius, nextKey, type LastSongState } from '../../../world/twists/musicalStatues/objectives/lastSong'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { groundHeight } from '../../terrain/ground'

const keyCount = 5
const paints = ['#ff5f8f', '#ffc53c', '#54e08a', '#4fc3ff', '#b98bff']
const white = new Color('#ffffff')
const dim = 0.3

const createKey = (paint: string) => {
  const colour = new Color(paint)
  const face = new MeshBasicMaterial({ color: paint })
  const body = new Group().add(
    new Mesh(new CylinderGeometry(keyRadius, keyRadius * 1.1, 0.45, 8), new MeshLambertMaterial({ color: '#1a1230', flatShading: true })),
    new Mesh(new CylinderGeometry(keyRadius * 0.82, keyRadius * 0.82, 0.12, 8).translate(0, 0.26, 0), face),
  )
  const gem = new Mesh(new OctahedronGeometry(0.5), face)
  const ring = createGroundRing(paint, 0, 0, keyRadius * 1.5)
  const column = createLightColumn(paint, 1.3, 18)
  let light = 0
  const group = new Group().add(body, gem, column.mesh, ring.mesh)

  return {
    group,
    update({ seconds, beatPulse, elapsed }: Frame, { x, z }: { x: number; z: number }, wanted: number, isPlayed: boolean) {
      const floor = groundHeight(x, z)
      light = wanted >= 1 ? 1 : easeToward(light, wanted, 9, seconds)
      body.position.set(x, floor + 0.2, z)
      gem.position.set(x, floor + 1.5 + light * 1.1 + beatPulse * 0.1, z)
      gem.rotation.y = elapsed
      gem.scale.setScalar(0.8 + light * 0.9)
      face.color.copy(colour).multiplyScalar(dim + light * 0.9).lerp(white, isPlayed ? 0.55 : light * 0.35)
      column.mesh.position.set(x, floor, z)
      column.shine(light * 1.1)
      ring.mesh.position.set(x, 0.3, z)
      ring.uniforms.filled.value = isPlayed ? 1 : 0
      ring.uniforms.brightness.value = 0.5 + light
    },
  }
}

export const createQueensKeys = () => {
  const keys = paints.slice(0, keyCount).map(createKey)
  const beacon = createLightColumn('#b57bff', 1.8, 34)
  const group = new Group().add(...keys.map((key) => key.group), beacon.mesh)

  return {
    group,
    update(frame: Frame, song: LastSongState | null) {
      group.visible = Boolean(song)
      if (!song) return
      const { place } = song
      beacon.mesh.position.set(place.x, groundHeight(place.x, place.z), place.z)
      beacon.shine(song.isNear ? 0 : 0.5 + frame.beatPulse * 0.15)
      const shining = nextKey(song)
      song.keys.forEach(({ position, isGlowing, isPlayed }, index) => {
        keys[index].update(frame, position, isGlowing ? 1 : index === shining ? 0.55 + frame.beatPulse * 0.3 : isPlayed ? 0.3 : 0, isPlayed)
      })
    },
  }
}
