import { Color, MeshBasicMaterial, PlaneGeometry } from 'three'
import { tileSize, type DanceFloorState } from '../../../world/twists/musicalStatues/objectives/danceFloor'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'
import { drape } from '../../terrain/drape'

const capacity = 24
const paints = ['#ff4fb4', '#36d6ff', '#ffd23c', '#8d6bff'].map((hex) => new Color(hex))
const rimOfDarkTile = new Color('#cfd8ff')
const darkTile = new Color('#0b1030')
const white = new Color('#ffffff')

export const createDanceTiles = () => {
  const plane = () => new PlaneGeometry(1, 1, 6, 6).rotateX(-Math.PI / 2)
  const rims = createInstances(plane(), drape(new MeshBasicMaterial({ transparent: true, opacity: 0.95, depthWrite: false, fog: false })), capacity, true)
  const faces = createInstances(plane(), drape(new MeshBasicMaterial({ transparent: true, opacity: 0.9, depthWrite: false, fog: false })), capacity, true)
  rims.mesh.renderOrder = 1
  faces.mesh.renderOrder = 2
  const colour = new Color()

  return {
    meshes: [rims.mesh, faces.mesh],
    update({ beatPulse, barPosition }: Frame, floor: DanceFloorState | null, isHushed: boolean) {
      rims.begin()
      faces.begin()
      const beat = Math.floor(barPosition * 4)
      floor?.tiles.forEach(({ position: { x, z }, isLit }, index) => {
        const paint = paints[(index + (floor.isFinished && !isHushed ? beat : 0)) % paints.length]
        rims.add({ x, y: 0.2, z, scaleX: tileSize * 0.96, scaleY: 1, scaleZ: tileSize * 0.96, colour: isLit ? white : rimOfDarkTile })
        colour.copy(isLit ? paint : darkTile).lerp(white, isLit ? beatPulse * 0.3 : beatPulse * 0.1)
        faces.add({ x, y: 0.24, z, scaleX: tileSize * 0.84, scaleY: 1, scaleZ: tileSize * 0.84, colour })
      })
      rims.commit()
      faces.commit()
    },
  }
}
