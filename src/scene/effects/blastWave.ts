import { AdditiveBlending, Color, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import { currentSettings } from '../../profile/profile'
import { powers } from '../../world/powers'
import type { BattleEvents } from '../../world/state'
import type { Frame } from '../frame'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'
import { burst } from './burst'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import type { FlashLight } from './flashLight'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'

const vertexShader = `
  ${terrainShader}
  uniform float reach;
  varying vec2 spot;

  void main() {
    spot = position.xz / reach;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  uniform vec3 colour;
  uniform vec3 heart;
  uniform float reach;
  uniform float front;
  uniform float strength;
  uniform float flash;
  varying vec2 spot;

  void main() {
    float away = length(spot) * reach;
    if (away > reach) discard;
    float behind = front - away;
    float crest = smoothstep(-0.25, 0.0, behind) * exp(-max(behind, 0.0) * 1.1);
    float turn = atan(spot.x, spot.y);
    float rays = 0.55 + 0.45 * step(0.0, sin(turn * 24.0 + floor(away * 0.35) * 1.7));
    float wake = step(0.0, behind) * exp(-behind * 0.2) * rays * 0.4;
    float secondRing = smoothstep(0.7, 0.0, abs(behind - 3.6)) * 0.55;
    float edge = 1.0 - smoothstep(0.75, 1.0, away / reach);
    float alpha = (max(crest, max(wake, secondRing)) * strength + flash * (1.0 - away / reach * 0.6)) * edge;
    gl_FragColor = vec4(mix(colour, heart, crest * 0.8 + flash), alpha);
  }
`

const reach = 40
const sweepSeconds = 0.65
const flashSeconds = 0.22
const brightestFlash = 0.55
const segments = 64
const gatheringRadius = 7
const barsPerBeat = 1 / 4

export const createBlastWave = (flashLight: FlashLight): EffectPart => {
  const uniforms = { ...terrainUniforms, colour: { value: new Color(powers.blast.colour) }, heart: { value: new Color('#fff0b8') }, reach: { value: reach }, front: { value: 0 }, strength: { value: 0 }, flash: { value: 0 } }
  const wave = new Mesh(
    new PlaneGeometry(1, 1, segments, segments).rotateX(-Math.PI / 2).scale(reach * 2, 1, reach * 2),
    new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending }),
  )
  wave.position.y = 0.3
  wave.renderOrder = 4
  wave.frustumCulled = false
  wave.onAfterRender = () => {
    isPrepared = true
  }
  const gathering = createDiscs(2)
  const embers = createParticlePool(160)
  const glow = glowing(powers.blast.colour, 1.2)
  const spark = glowing('#ffd23f', 2)
  let age = Infinity
  let isPrepared = false

  const drawGathering = ({ battle, barPosition, player }: Frame) => {
    if (!battle.blast) return
    const { x, z } = player.position
    const wait = Math.min(1, Math.max(0, (battle.blast.bar - barPosition) / barsPerBeat))
    gathering.add({ x, z, y: 0.3, radius: 1 + gatheringRadius * wait, colour: glow, edgeAlpha: 1 - wait * 0.6, fillAlpha: 0.25 * (1 - wait), edgeWidth: 0.18 })
  }

  return {
    objects: [wave, gathering.mesh, embers.mesh],
    react({ blastAt }: BattleEvents) {
      if (!blastAt) return
      const { x, z } = blastAt
      age = 0
      wave.position.x = x
      wave.position.z = z
      flashLight.flash(x, z, glow)
      burst(embers, { x, y: 1.2, z, count: 90, speed: 44, lift: 9, life: 0.8, size: 0.75, from: spark, to: glow, gravity: 6, drag: 1.6 })
    },
    update(frame: Frame) {
      age += frame.seconds
      gathering.begin()
      drawGathering(frame)
      gathering.commit()
      const spent = Math.min(1, age / sweepSeconds)
      uniforms.front.value = reach * (1 - (1 - spent) ** 1.7)
      uniforms.strength.value = (1 - spent) ** 0.8
      uniforms.flash.value = brightestFlash * Math.max(0, 1 - age / flashSeconds) ** 2 * currentSettings().flashStrength
      wave.visible = spent < 1 || !isPrepared
      embers.update(frame.seconds)
    },
    clear() {
      age = Infinity
      embers.clear()
    },
  }
}
