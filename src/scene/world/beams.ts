import { AdditiveBlending, Color, CylinderGeometry, DoubleSide, InstancedBufferAttribute, ShaderMaterial, Vector2 } from 'three'
import { heightAt } from '../../world/mapOf'
import type { RealmMap } from '../../world/realmMap'
import type { Frame } from '../frame'
import { placeInstances } from './instances'
import { between, createRandom } from './random'

const beamHeight = 17
const beamSpacing = 30
const arenaBeamCount = 12
const shrineChoice = 3

type Beam = { x: number; z: number; choice: number; isArena: boolean; size: number }

const vertexShader = `
  attribute vec3 beamTraits;
  uniform float time;
  uniform float fight;
  uniform float beat;
  uniform vec2 playerPlace;
  uniform vec3 palette[4];
  varying float along;
  varying float facing;
  varying float nearPlayer;
  varying float strength;
  varying vec3 colour;

  void main() {
    along = position.y / ${beamHeight.toFixed(1)};
    float phase = beamTraits.x;
    int choice = int(beamTraits.y);
    colour = choice == 0 ? palette[0] : choice == 1 ? palette[1] : choice == 2 ? palette[2] : palette[3];
    strength = 1.0 + beamTraits.z * fight * (0.5 + 0.5 * step(0.5, fract((floor(beat) + floor(phase)) * 0.5)));
    vec4 placed = instanceMatrix * vec4(position, 1.0);
    float pace = 0.5 + beamTraits.z * fight * 0.9;
    vec2 sway = vec2(sin(time * pace + phase), cos(time * pace * 0.77 + phase * 1.7));
    placed.xz += sway * along * (choice == 3 ? 0.4 : 4.5);
    nearPlayer = 1.0 - smoothstep(4.0, 14.0, distance(placed.xz, playerPlace));
    vec4 seen = modelViewMatrix * placed;
    vec3 seenNormal = normalize(normalMatrix * vec3(normal.x, 0.0, normal.z));
    facing = abs(dot(seenNormal, normalize(-seen.xyz)));
    gl_Position = projectionMatrix * seen;
  }
`

const fragmentShader = `
  uniform float brightness;
  varying float along;
  varying float facing;
  varying float nearPlayer;
  varying float strength;
  varying vec3 colour;

  void main() {
    float fade = pow(1.0 - along, 1.5) * smoothstep(0.0, 0.04, along);
    float alpha = fade * facing * facing * brightness * strength * (1.0 - nearPlayer * 0.65);
    vec3 lit = mix(colour, vec3(1.0), pow(1.0 - along, 5.0) * 0.3);
    gl_FragColor = vec4(lit, alpha);
  }
`

const beamsAcrossMap = ({ radius }: RealmMap) => {
  const beams: Beam[] = []
  const random = createRandom(431)
  for (let z = -radius; z <= radius; z += beamSpacing) {
    for (let x = -radius; x <= radius; x += beamSpacing) {
      const spot = { x: x + between(random, -9, 9), z: z + between(random, -9, 9) }
      if (Math.hypot(spot.x, spot.z) < radius + 6) beams.push({ ...spot, choice: beams.length % 3, isArena: false, size: 1 })
    }
  }
  return beams
}

const beamsAroundArena = ({ arena }: RealmMap) =>
  Array.from({ length: arenaBeamCount }, (_, index): Beam => {
    const angle = ((index + 0.5) / arenaBeamCount) * Math.PI * 2
    const reach = arena.radius + 1
    return { x: arena.position.x + Math.sin(angle) * reach, z: arena.position.z + Math.cos(angle) * reach, choice: index % 3, isArena: true, size: 1.15 }
  })

export const createBeams = (map: RealmMap) => {
  const beams = [
    ...(map.climb ? [] : beamsAcrossMap(map)),
    ...beamsAroundArena(map),
    ...map.shrines.map(({ x, z }): Beam => ({ x, z: z - 1.6, choice: shrineChoice, isArena: false, size: 0.75 })),
  ]
  const uniforms = {
    time: { value: 0 },
    fight: { value: 0 },
    beat: { value: 0 },
    brightness: { value: 0 },
    playerPlace: { value: new Vector2() },
    palette: { value: [new Color(), new Color(), new Color(), new Color('#ffcf6a')] },
  }
  const geometry = new CylinderGeometry(3, 0.45, beamHeight, 20, 8, true).translate(0, beamHeight / 2, 0)
  geometry.setAttribute('beamTraits', new InstancedBufferAttribute(new Float32Array(beams.flatMap(({ choice, isArena }, index) => [index * 1.7, choice, isArena ? 1 : 0])), 3))
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide })
  const mesh = placeInstances(geometry, material, beams.map(({ x, z, size }) => ({ x, y: heightAt(map, { x, z }), z, size })))
  mesh.frustumCulled = false
  return {
    mesh,
    update({ battle, player, palette, elapsed, barPosition, intensity, beatPulse }: Frame) {
      uniforms.time.value = elapsed
      uniforms.beat.value = barPosition * 4
      uniforms.fight.value = battle.stage === 'fightingBoss' ? 1 : 0
      uniforms.brightness.value = 0.2 + intensity * 0.07 + beatPulse * (0.1 + intensity * 0.08)
      uniforms.playerPlace.value.set(player.position.x, player.position.z)
      uniforms.palette.value.slice(0, 3).forEach((colour, index) => colour.copy(palette[index]))
    },
  }
}
