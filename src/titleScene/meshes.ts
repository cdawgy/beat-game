import { BufferAttribute, BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial } from 'three'
import { placeInstances, type Placement } from '../scene/world/instances'
import type { Prop } from '../scene/world/parts'

export const createLandMaterial = () => new MeshLambertMaterial({ vertexColors: true, flatShading: true })

export const createGlowMaterial = (brightness = 1.6) => new MeshBasicMaterial({ vertexColors: true, color: new Color().setScalar(brightness) })

export const standProp = (prop: Prop, glowBrightness = 1.8) => {
  const group = new Group()
  if (prop.solid) group.add(new Mesh(prop.solid, createLandMaterial()))
  if (prop.glow) group.add(new Mesh(prop.glow, createGlowMaterial(glowBrightness)))
  return group
}

export const spreadProp = (prop: Prop, placements: Placement[], glowBrightness = 1.6) => {
  const group = new Group()
  if (prop.solid) group.add(placeInstances(prop.solid, createLandMaterial(), placements))
  if (prop.glow) group.add(placeInstances(prop.glow, createGlowMaterial(glowBrightness), placements))
  return group
}

const colouredGeometry = (positions: number[], colours: number[]) => {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('color', new BufferAttribute(Float32Array.from(colours), 3))
  geometry.computeVertexNormals()
  return geometry
}

export type SurfacePoint = { place: [number, number, number]; colour: Color }

export const facetedSurface = (columns: number, rows: number, pointAt: (column: number, row: number) => SurfacePoint, colourOf?: (corners: SurfacePoint[]) => Color) => {
  const points = Array.from({ length: rows + 1 }, (_, row) => Array.from({ length: columns + 1 }, (_, column) => pointAt(column, row)))
  const positions: number[] = []
  const colours: number[] = []
  const addFace = (corners: SurfacePoint[]) => {
    const shared = colourOf?.(corners)
    corners.forEach(({ place, colour }) => {
      positions.push(...place)
      const { r, g, b } = shared ?? colour
      colours.push(r, g, b)
    })
  }
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const topLeft = points[row][column]
      const topRight = points[row][column + 1]
      const bottomLeft = points[row + 1][column]
      const bottomRight = points[row + 1][column + 1]
      addFace([topLeft, bottomLeft, topRight])
      addFace([topRight, bottomLeft, bottomRight])
    }
  }
  return colouredGeometry(positions, colours)
}
