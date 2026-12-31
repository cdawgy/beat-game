import { BufferAttribute, Color, type BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const painted = (geometry: BufferGeometry, hex: string, strength = 1) => {
  const unindexed = geometry.index ? geometry.toNonIndexed() : geometry
  unindexed.deleteAttribute('uv')
  const colour = new Color(hex).multiplyScalar(strength)
  const count = unindexed.getAttribute('position').count
  const colours = new Float32Array(count * 3)
  for (let vertex = 0; vertex < count; vertex++) colour.toArray(colours, vertex * 3)
  return unindexed.setAttribute('color', new BufferAttribute(colours, 3))
}

export const joined = (...parts: BufferGeometry[]) => mergeGeometries(parts)

export const facetShaded = (geometry: BufferGeometry) => {
  const unindexed = geometry.index ? geometry.toNonIndexed() : geometry
  const count = unindexed.getAttribute('position').count
  const shades = [1, 0.55, 0.8, 0.4, 0.95, 0.5, 0.7, 0.35]
  const colours = new Float32Array(count * 3)
  for (let vertex = 0; vertex < count; vertex++) colours.fill(shades[Math.floor(vertex / 3) % shades.length], vertex * 3, vertex * 3 + 3)
  return unindexed.setAttribute('color', new BufferAttribute(colours, 3))
}
