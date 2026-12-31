import { CircleGeometry, Mesh, ShaderMaterial, UniformsLib, UniformsUtils } from 'three'
import { heightAt } from '../../../world/mapOf'
import type { RealmMap } from '../../../world/realmMap'
import { arenaShrinkPerStep } from '../../../world/tide/flooding'
import type { Water } from '../../world/themes'
import { createTideUniforms, tideFragment } from './tideShader'

const lift = 0.16

const vertexShader = `
  #include <fog_pars_vertex>
  varying vec2 spot;
  varying vec2 place;

  void main() {
    spot = position.xz;
    vec4 world = modelMatrix * vec4(position, 1.0);
    place = world.xz;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

const ringFragment = (radius: number) =>
  tideFragment
    .replace('varying vec2 onTile;', 'uniform float water;\n  uniform float coming;\n  varying vec2 spot;')
    .replace('varying float wet;\n  varying float shore;', '')
    .replace(
      'void main() {',
      `void main() {
    float away = length(spot);
    float shoreAt = ${radius.toFixed(1)} - water * ${arenaShrinkPerStep.toFixed(2)};
    float comingAt = ${radius.toFixed(1)} - max(water, coming) * ${arenaShrinkPerStep.toFixed(2)};
    if (away < comingAt || (water < 0.5 && coming < 0.5)) discard;
    float wet = water > 0.5 && away >= shoreAt ? 1.0 : 0.0;
    float shore = 1.0;
    vec2 onTile = vec2(1.0 - smoothstep(0.0, 1.2, away - shoreAt), 0.0);`,
    )

export const createArenaFlood = (map: RealmMap, colours: Water) => {
  const { position, radius } = map.arena
  const uniforms = { ...UniformsUtils.clone(UniformsLib.fog), ...createTideUniforms(colours.shallow, colours.deep, colours.foam) }
  const material = new ShaderMaterial({ vertexShader, fragmentShader: ringFragment(radius), uniforms, fog: true, transparent: true, depthWrite: false })
  const mesh = new Mesh(new CircleGeometry(radius, 72).rotateX(-Math.PI / 2), material)
  mesh.position.set(position.x, heightAt(map, position) + lift, position.z)
  mesh.renderOrder = 2
  return { mesh, uniforms }
}
