import { CircleGeometry, Color, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import type { Frame } from '../frame'
import { deepSurface, shallowSurface } from '../terrain/ground'
import { chunkByDistance } from './instances'
import { tileRadius, type Tile } from './tiles'
import { waterFragmentShader, waterVertexShader } from './waterShader'
import type { Water } from './themes'

const styles = ['clear', 'ice', 'glowing', 'clear', 'lava']

const createUniforms = ({ deep, deepGlint, shallow, foam }: Water) => ({
  ...UniformsUtils.clone(UniformsLib.fog),
  beat: { value: 0 },
  seconds: { value: 0 },
  deepColour: { value: new Color(deep) },
  glintColour: { value: new Color(deepGlint) },
  shallowColour: { value: new Color(shallow) },
  foamColour: { value: new Color(foam) },
})

export const createWater = (tiles: Tile[], water: Water) => {
  const uniforms = createUniforms(water)
  const hexagon = new CircleGeometry(tileRadius * 1.005, 6, Math.PI / 2).rotateX(-Math.PI / 2)
  const group = new Group()
  const matrix = new Matrix4()

  const lay = (isDeep: boolean) => {
    const kind = isDeep ? 'deepWater' : 'shallowWater'
    const material = new ShaderMaterial({
      vertexShader: waterVertexShader,
      fragmentShader: waterFragmentShader,
      uniforms,
      fog: true,
      transparent: !isDeep,
      depthWrite: isDeep,
      defines: { STYLE: styles.indexOf(water.style), DEEP: isDeep ? 1 : 0 },
    })
    const edges = (tile: Tile) => tile.neighbours.map((other) => (other.kind === kind || (!isDeep && other.kind === 'deepWater') ? 0 : 1))
    for (const chunk of chunkByDistance(tiles.filter((tile) => tile.kind === kind))) {
      const geometry = hexagon.clone()
      const bits = chunk.map(edges)
      geometry.setAttribute('eastEdges', new InstancedBufferAttribute(new Float32Array(bits.flatMap((each) => each.slice(0, 3))), 3))
      geometry.setAttribute('westEdges', new InstancedBufferAttribute(new Float32Array(bits.flatMap((each) => each.slice(3))), 3))
      const mesh = new InstancedMesh(geometry, material, chunk.length)
      const level = isDeep ? deepSurface : shallowSurface
      chunk.forEach((tile, index) => mesh.setMatrixAt(index, matrix.makeTranslation(tile.x, level, tile.z)))
      mesh.computeBoundingSphere()
      mesh.renderOrder = 1
      group.add(mesh)
    }
  }

  lay(true)
  lay(false)
  return {
    group,
    update({ barPosition, elapsed }: Frame) {
      uniforms.beat.value = barPosition * 4
      uniforms.seconds.value = elapsed
    },
  }
}
