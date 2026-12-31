import { DynamicDrawUsage, InstancedBufferAttribute, PlaneGeometry, ShaderMaterial, type Color } from 'three'
import { heroOf } from '../../world/heroes'
import { lastingPowerIds, powers, secondsOfPower } from '../../world/powers'
import { barsOfMomentum } from '../../world/standFast'
import { barsUntilComfort } from '../../world/coldComfort'
import type { Frame } from '../frame'
import { terrainShader } from '../terrain/drape'
import { terrainUniforms } from '../terrain/heightTexture'
import type { EffectPart } from './effectPart'
import { createInstances } from './instances'
import { glowing } from './materials'

const vertexShader = `
  ${terrainShader}
  attribute vec3 ringState;
  varying vec3 state;
  varying vec3 tint;
  varying vec2 spot;

  void main() {
    state = ringState;
    tint = instanceColor;
    spot = position.xz * 2.0;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  varying vec3 state;
  varying vec3 tint;
  varying vec2 spot;

  void main() {
    float radius = state.x;
    float inward = (1.0 - length(spot)) * radius;
    float band = smoothstep(0.0, 0.05, inward) * (1.0 - smoothstep(0.2, 0.25, inward));
    if (band <= 0.0) discard;
    float turn = atan(spot.x, spot.y) / 6.2831853 + 0.5;
    float left = 1.0 - smoothstep(state.y - 0.004, state.y + 0.004, turn);
    gl_FragColor = vec4(tint * mix(0.12, 1.0, left), band * mix(0.5, 1.0, left) * state.z);
  }
`

const innermost = 1.75
const spacing = 0.36
const secondsOfWarning = 2.5
const blinksPerSecond = 3
const segments = 14
const mostRings = lastingPowerIds.length + 4
const hoverColour = glowing('#f2fbff', 1)
const hoverEndingSeconds = 1
const standFastColour = glowing('#ffb45a', 1)
const momentumColour = glowing('#ff7a3d', 1)
const shaveColour = glowing('#7fe3c0', 1)
const comfortColour = glowing('#a5e4ff', 1)

export const createPowerRings = (): EffectPart => {
  const geometry = new PlaneGeometry(1, 1, segments, segments).rotateX(-Math.PI / 2)
  const states = new InstancedBufferAttribute(new Float32Array(mostRings * 3), 3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('ringState', states)
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: terrainUniforms, transparent: true, depthWrite: false })
  const rings = createInstances(geometry, material, mostRings, true)
  rings.mesh.renderOrder = 5
  const colours = lastingPowerIds.map((power) => glowing(powers[power].colour, 1))

  return {
    objects: [rings.mesh],
    update({ battle, player: { position: { x, z } } }: Frame) {
      const { powersLeft, hoverLeft, barsStill } = battle
      const showRing = (secondsLeft: number, seconds: number, secondsOfEnding: number, colour: Color) => {
        const radius = innermost + rings.mesh.count * spacing
        const index = rings.add({ x, y: 0.26, z, scaleX: radius * 2, scaleY: 1, colour })
        states.setXYZ(index, radius, secondsLeft / seconds, secondsLeft < secondsOfEnding ? 0.65 + 0.35 * Math.cos(secondsLeft * blinksPerSecond * Math.PI * 2) : 1)
      }
      rings.begin()
      const { hoverSeconds, standFast, neverStill, closeShave, coldComfort } = heroOf(battle)
      if (hoverSeconds !== null && hoverLeft < hoverSeconds) showRing(hoverLeft, hoverSeconds, hoverEndingSeconds, hoverColour)
      if (standFast && barsStill > 0) showRing(Math.min(barsStill, standFast.bars), standFast.bars, 0, standFastColour)
      if (neverStill && barsOfMomentum(battle) > 0) showRing(barsOfMomentum(battle), neverStill.mostBars, 0, momentumColour)
      if (closeShave && battle.shaveLeft > 0) showRing(battle.shaveLeft, closeShave.bars, 0, shaveColour)
      if (coldComfort && barsUntilComfort(battle) > 0) showRing(coldComfort.restBars - barsUntilComfort(battle), coldComfort.restBars, 0, comfortColour)
      lastingPowerIds.forEach((power, order) => {
        if (powersLeft[power] > 0) showRing(powersLeft[power], secondsOfPower(battle, power), secondsOfWarning, colours[order])
      })
      rings.commit()
      states.needsUpdate = true
    },
  }
}
