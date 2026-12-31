import { CircleGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import type { RealmMap } from '../../../world/realmMap'
import { floodStepAt } from '../../../world/tide/flooding'
import { shallowSurface } from '../../terrain/ground'
import type { Water } from '../../world/themes'
import { layTiles, tileRadius, type Tile } from '../../world/tiles'
import { createTideUniforms, tideFragment } from './tideShader'

const liftOverLand = 0.16
const liftOverWater = 0.03
const neverDry = 9

const vertexShader = `
  #include <fog_pars_vertex>
  attribute float floodStep;
  attribute float dryFrom;
  uniform float water;
  uniform float coming;
  varying vec2 onTile;
  varying vec2 place;
  varying float wet;
  varying float shore;

  void main() {
    onTile = position.xz / ${tileRadius.toFixed(3)};
    wet = step(floodStep, water + 0.5);
    shore = step(water + 0.5, dryFrom);
    vec4 world = instanceMatrix * vec4(position, 1.0);
    place = world.xz;
    vec4 mvPosition = modelViewMatrix * world;
    gl_Position = floodStep <= max(water, coming) + 0.5 ? projectionMatrix * mvPosition : vec4(0.0, 0.0, 2.0, 1.0);
    #include <fog_vertex>
  }
`

export const createFloodSheet = (map: RealmMap, floodSteps: Uint8Array, colours: Water) => {
  const stepOf = (tile: Tile) => (tile.isArena || tile.kind === 'mountain' ? 0 : floodStepAt(map, floodSteps, tile))
  const tiles = layTiles(map).filter((tile) => stepOf(tile) > 0)
  const geometry = new CircleGeometry(tileRadius * 1.005, 6, Math.PI / 2).rotateX(-Math.PI / 2)
  geometry.setAttribute('floodStep', new InstancedBufferAttribute(new Float32Array(tiles.map(stepOf)), 1))
  geometry.setAttribute('dryFrom', new InstancedBufferAttribute(new Float32Array(tiles.map((tile) => Math.max(...tile.neighbours.map((other) => stepOf(other) || (other.kind === 'deepWater' ? 0 : neverDry))))), 1))
  const uniforms = { ...UniformsUtils.clone(UniformsLib.fog), ...createTideUniforms(colours.shallow, colours.deep, colours.foam) }
  const material = new ShaderMaterial({ vertexShader, fragmentShader: tideFragment, uniforms, fog: true, transparent: true, depthWrite: false })
  const mesh = new InstancedMesh(geometry, material, tiles.length)
  const matrix = new Matrix4()
  tiles.forEach(({ x, z, top, kind }, index) => mesh.setMatrixAt(index, matrix.makeTranslation(x, kind === 'shallowWater' ? shallowSurface + liftOverWater : top + liftOverLand, z)))
  mesh.frustumCulled = false
  mesh.renderOrder = 2
  return { mesh, uniforms }
}
