import { AdditiveBlending, CircleGeometry, Color, CylinderGeometry, DoubleSide, Group, Mesh, ShaderMaterial } from 'three'
import { heightAt } from '../../world/mapOf'
import type { RealmMap } from '../../world/realmMap'
import type { Realm } from '../../world/realms'
import type { Frame } from '../frame'
import { createGroundGlows } from './groundGlows'
import { placeInstances, type PropMaterials } from './instances'
import { noiseShader } from './noiseShader'
import { box, buildProp, cone, gem, glow, hoop, tube } from './parts'
import type { Theme } from './themes'

const ringRadius = 3.6
const ringHeight = 4.1
const beamHeight = 34

const vertexShader = `
  varying vec2 across;
  varying vec3 local;

  void main() {
    across = uv;
    local = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const swirlShader = `
  uniform float seconds;
  uniform float openness;
  uniform float beatPulse;
  uniform vec3 inner;
  uniform vec3 outer;
  varying vec3 local;
  ${noiseShader}

  void main() {
    float away = length(local.xy) / ${ringRadius.toFixed(1)};
    float angle = atan(local.y, local.x);
    float twist = angle * 3.0 + away * 9.0 - seconds * 3.0;
    float arms = pow(0.5 + 0.5 * sin(twist + smoothNoise(local.xy * 1.4 + seconds) * 2.5), 2.0);
    vec3 swirl = mix(outer, inner, arms) * (0.3 + arms * 0.6 + beatPulse * 0.15);
    swirl += vec3(0.35) * smoothstep(0.35, 0.0, away);
    vec3 dormant = vec3(0.012, 0.01, 0.02) + vec3(0.02) * smoothstep(0.8, 1.0, away);
    gl_FragColor = vec4(mix(dormant, swirl, openness), 0.96);
  }
`

const beamShader = `
  uniform float openness;
  uniform float beatPulse;
  uniform vec3 inner;
  varying vec2 across;

  void main() {
    float fade = pow(1.0 - across.y, 1.3);
    gl_FragColor = vec4(inner, fade * openness * (0.2 + beatPulse * 0.1));
  }
`

const createFrame = ({ stone }: Theme) =>
  buildProp([
    box(stone.trim, [10.5, 0.4, 3], [0, 0.2, 0]),
    ...[-1, 1].flatMap((side) => [
      box(stone.body, [1.5, 6.4, 1.6], [side * 4.4, 3.2, 0]),
      box(stone.trim, [2, 0.6, 2], [side * 4.4, 6.6, 0]),
      cone(stone.trim, 0.8, 2.6, [side * 4.4, 8.2, 0], undefined, 5),
      glow(gem('#ffd070', [0.3, 0.7, 0.3], [side * 4.4, 4.2, 0.9])),
      tube(stone.body, 0.4, 0.7, 3, [side * 5.6, 1.5, 0]),
    ]),
    hoop(stone.trim, ringRadius + 0.35, 0.45, Math.PI * 2, [0, ringHeight, 0]),
    hoop(stone.body, ringRadius + 1, 0.22, Math.PI, [0, ringHeight, -0.1]),
    glow(gem('#ffd070', [0.55, 1.1, 0.4], [0, ringHeight + ringRadius + 1.5, 0])),
  ])

export const createPortal = (map: RealmMap, next: Realm | undefined, theme: Theme, materials: PropMaterials) => {
  const group = new Group()
  if (!next) return { group, update: (_frame: Frame) => {} }
  const uniforms = {
    seconds: { value: 0 },
    openness: { value: 0 },
    beatPulse: { value: 0 },
    inner: { value: new Color(next.palette[0]) },
    outer: { value: new Color(next.palette[1]) },
  }
  const frame = createFrame(theme)
  const swirl = new Mesh(new CircleGeometry(ringRadius, 40), new ShaderMaterial({ vertexShader, fragmentShader: swirlShader, uniforms, transparent: true, side: DoubleSide }))
  swirl.position.y = ringHeight
  const beam = new Mesh(
    new CylinderGeometry(2.6, 3.4, beamHeight, 24, 1, true).translate(0, beamHeight / 2, 0),
    new ShaderMaterial({ vertexShader, fragmentShader: beamShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide }),
  )
  beam.position.z = -1
  const pool = createGroundGlows([{ x: map.exit.x, z: map.exit.z + 1.3, radius: 9, hex: next.palette[0] }])
  group.add(
    placeInstances(frame.solid!, materials.solid, [{ x: 0, z: 0 }]),
    placeInstances(frame.glow!, materials.glow, [{ x: 0, z: 0 }]),
    swirl,
    beam,
  )
  group.position.set(map.exit.x, heightAt(map, map.exit), map.exit.z - 1.2)
  const whole = new Group().add(group, pool.mesh)
  let openness = 0

  return {
    group: whole,
    update({ battle, elapsed, beatPulse, seconds }: Frame) {
      openness = Math.min(1, Math.max(0, openness + (battle.stage === 'bossDefeated' ? seconds * 0.8 : -seconds * 4)))
      uniforms.seconds.value = elapsed
      uniforms.openness.value = openness
      uniforms.beatPulse.value = beatPulse
      beam.visible = openness > 0
      pool.uniforms.brightness.value = openness * (0.35 + beatPulse * 0.2)
    },
  }
}
