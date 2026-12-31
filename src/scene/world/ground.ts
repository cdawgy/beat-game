import { Color, CylinderGeometry, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, ShaderMaterial, UniformsLib, UniformsUtils, Vector2, Vector4 } from 'three'
import type { RealmMap } from '../../world/realmMap'
import type { Shockwave } from '../../world/state'
import type { Frame } from '../frame'
import { looks } from '../looks'
import { climbTraitsOf } from './climbTiles'
import { createTileDawn } from './daybreak'
import { fallUniforms } from './fallingGround'
import { groundFragmentShader, groundVertexShader, shownShockwaves } from './groundShader'
import { skyOf } from './openSky'
import { chunkByDistance } from './instances'
import { isWaterKind, shareOfNeighbours, tileRadius, type Tile } from './tiles'
import type { Surface, Theme } from './themes'

const surfaces: Surface[] = ['grass', 'snow', 'tomb', 'moss', 'basalt']
const tileDepth = 14

const landOf = (tile: Tile) => {
  if (tile.isArena) return 4
  if (tile.kind === 'mountain') return 2
  if (isWaterKind(tile.kind)) return 3
  return tile.kind === 'hill' ? 1 : 0
}

const traitsOf = (tile: Tile) => [landOf(tile), tile.height, tile.slope, shareOfNeighbours(tile, (other) => isWaterKind(other.kind))]

const climbUniforms = (map: RealmMap, theme: Theme) => ({
  ...fallUniforms,
  undersideColour: { value: new Color(looks[map.realm.id].underside ?? theme.tiles.rock) },
  depthsColour: { value: new Color(skyOf(looks[map.realm.id]).depths) },
})

const createUniforms = (map: RealmMap, theme: Theme) => ({
  ...UniformsUtils.clone(UniformsLib.fog),
  ...(map.climb ? climbUniforms(map, theme) : {}),
  beat: { value: 0 },
  seconds: { value: 0 },
  intensity: { value: 0 },
  playerPlace: { value: new Vector2() },
  arenaCentre: { value: new Vector2(map.arena.position.x, map.arena.position.z) },
  mapSpan: { value: new Vector2(map.start.z, map.corridorEntrance.z) },
  waveColour: { value: new Color('#ffb347') },
  palette: { value: [new Color(), new Color(), new Color()] },
  shockwaves: { value: Array.from({ length: shownShockwaves }, () => new Vector4()) },
  ...Object.fromEntries(Object.entries(theme.tiles).map(([name, hex]) => [`${name}Colour`, { value: new Color(hex) }])),
})

export const createGround = (map: RealmMap, tiles: Tile[], theme: Theme) => {
  const uniforms = createUniforms(map, theme)
  const material = new ShaderMaterial({
    vertexShader: groundVertexShader,
    fragmentShader: groundFragmentShader,
    uniforms,
    fog: true,
    defines: { SURFACE: surfaces.indexOf(theme.surface), CLIMB: map.climb ? 1 : 0 },
  })
  const hexagon = new CylinderGeometry(tileRadius * 0.97, tileRadius * 0.99, tileDepth, 6).translate(0, -tileDepth / 2, 0)
  const matrix = new Matrix4()
  const climbTraits = map.climb && climbTraitsOf(map.climb, tiles, tileDepth)

  const layChunk = (chunk: Tile[]) => {
    const geometry = hexagon.clone()
    const drops = chunk.map((tile) => tile.neighbours.map((other) => (isWaterKind(other.kind) ? 0 : tile.top - other.top)))
    geometry.setAttribute('eastDrops', new InstancedBufferAttribute(new Float32Array(drops.flatMap((each) => each.slice(0, 3))), 3))
    geometry.setAttribute('westDrops', new InstancedBufferAttribute(new Float32Array(drops.flatMap((each) => each.slice(3))), 3))
    geometry.setAttribute('tileTraits', new InstancedBufferAttribute(new Float32Array(chunk.flatMap(traitsOf)), 4))
    geometry.setAttribute('rockiness', new InstancedBufferAttribute(new Float32Array(chunk.map((tile) => shareOfNeighbours(tile, (other) => other.kind === 'mountain'))), 1))
    if (climbTraits) geometry.setAttribute('climbTraits', new InstancedBufferAttribute(new Float32Array(chunk.flatMap((tile) => climbTraits.get(tile)!)), 3))
    const mesh = new InstancedMesh(geometry, material, chunk.length)
    chunk.forEach(({ x, top, z }, index) => mesh.setMatrixAt(index, matrix.makeTranslation(x, top, z)))
    mesh.computeBoundingSphere()
    return mesh
  }
  const lay = (wanted: Tile[]) => {
    const group = new Group()
    chunkByDistance(wanted.filter((tile) => tile.kind !== 'deepWater')).forEach((chunk) => group.add(layChunk(chunk)))
    return group
  }

  const dawn = createTileDawn(map, theme, uniforms)

  const showShockwaves = (shockwaves: Shockwave[], barPosition: number) => {
    let index = shockwaves.length - 1
    for (const shown of uniforms.shockwaves.value) {
      while (index >= 0 && shockwaves[index].startsAtBar > barPosition) index--
      const wave = shockwaves[index--]
      if (wave) shown.set(wave.origin.x, wave.origin.z, wave.radius, Math.max(0, 1.15 - wave.radius / wave.reach))
      else shown.set(0, 0, 0, 0)
    }
  }

  return {
    group: lay(tiles),
    lay,
    update({ battle, player, barPosition, intensity, palette, elapsed }: Frame) {
      showShockwaves(battle.shockwaves, barPosition)
      dawn?.(battle, barPosition)
      uniforms.palette.value.forEach((colour, index) => colour.copy(palette[index]))
      uniforms.playerPlace.value.set(player.position.x, player.position.z)
      uniforms.beat.value = barPosition * 4
      uniforms.seconds.value = elapsed
      uniforms.intensity.value = intensity
    },
  }
}
