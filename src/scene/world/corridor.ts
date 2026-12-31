import { AdditiveBlending, Group, InstancedBufferAttribute, PlaneGeometry, ShaderMaterial, Color } from 'three'
import { bossApproach } from '../../world/journey'
import { heightAt } from '../../world/mapOf'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'
import { placeInstances, scatterProp, type PropMaterials } from './instances'
import { box, buildProp, cone, gem, glow } from './parts'
import type { Theme } from './themes'

const wallSpacing = 2.4
const lightSpacing = 2.8

const createWall = ({ stone }: Theme) =>
  buildProp([
    box(stone.body, [2, 4.2, 2.5], [0, 2.1, 0]),
    box(stone.body, [2.3, 0.45, 2.55], [0, 4.3, 0]),
    box(stone.trim, [0.5, 0.16, 2.55], [0, 4.55, 0]),
    box(stone.trim, [2.3, 0.6, 2.55], [0, 0.3, 0]),
    cone(stone.trim, 0.5, 1.4, [0, 5.2, 0], undefined, 4),
  ])

const createLantern = () => buildProp([glow(gem('#ffd070', [0.28, 0.6, 0.28], [0, 3, 0]))])

const lengthOf = (map: RealmMap) => map.corridorEntrance.z - map.arenaEntrance.z

const spotsAlong = (map: RealmMap, spacing: number) => Array.from({ length: Math.floor(lengthOf(map) / spacing) + 1 }, (_, index) => map.corridorEntrance.z - index * spacing)

const arenaEdgeAt = ({ arena, corridorEntrance }: RealmMap, x: number) =>
  arena.position.z + Math.sqrt(Math.max(0, arena.radius ** 2 - (x - arena.position.x) ** 2)) + (x === corridorEntrance.x ? 0 : wallSpacing / 2)

const wallPlaces = (map: RealmMap, inset: number) =>
  spotsAlong(map, wallSpacing).filter((z) => z > arenaEdgeAt(map, map.corridorEntrance.x + map.corridorWidth / 2)).flatMap((z) =>
    [-1, 1].map((side) => {
      const x = map.corridorEntrance.x + side * (map.corridorWidth / 2 + inset)
      return { x, y: heightAt(map, { x: map.corridorEntrance.x, z }), z, turn: side > 0 ? Math.PI : 0 }
    }),
  )

const vertexShader = `
  ${terrainShader}
  attribute float along;
  varying float travelled;
  varying vec2 spot;

  void main() {
    travelled = along;
    spot = position.xz;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  uniform float beat;
  uniform float approach;
  uniform vec3 colour;
  uniform float width;
  varying float travelled;
  varying vec2 spot;

  void main() {
    float across = abs(spot.x) / width;
    float point = spot.y - abs(spot.x) * 0.22;
    float chevron = smoothstep(0.34, 0.14, abs(point + 0.5)) * smoothstep(0.5, 0.4, across);
    float chase = pow(1.0 - fract(beat - travelled * 4.0), 3.0);
    float strength = 0.16 + chase * (0.45 + approach * 0.75) + approach * 0.12;
    gl_FragColor = vec4(mix(colour, vec3(1.0), chase * approach * 0.35), chevron * strength);
  }
`

const createFloorLights = (map: RealmMap) => {
  const places = spotsAlong(map, lightSpacing)
  const width = map.corridorWidth * 0.7
  const uniforms = { ...terrainUniforms, beat: { value: 0 }, approach: { value: 0 }, colour: { value: new Color(map.realm.palette[0]) }, width: { value: width } }
  const geometry = new PlaneGeometry(width, 2.4, 10, 4).rotateX(-Math.PI / 2)
  geometry.setAttribute('along', new InstancedBufferAttribute(Float32Array.from(places, (_, index) => index / places.length), 1))
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const mesh = placeInstances(geometry, material, places.map((z) => ({ x: map.corridorEntrance.x, y: 0.3, z })))
  mesh.frustumCulled = false
  return { mesh, uniforms }
}

export const createCorridor = (map: RealmMap, theme: Theme, materials: PropMaterials) => {
  const floor = createFloorLights(map)
  const lanterns = wallPlaces(map, -0.1).filter((_, index) => index % 4 < 2)
  const group = new Group().add(
    scatterProp(createWall(theme), materials, wallPlaces(map, 1.1)),
    scatterProp(createLantern(), materials, lanterns),
    floor.mesh,
  )
  return {
    group,
    update({ battle, player, barPosition }: Frame) {
      floor.uniforms.beat.value = barPosition * 4
      floor.uniforms.approach.value = battle.stage === 'travelling' ? bossApproach(battle, player.position) : 0.6
    },
  }
}
