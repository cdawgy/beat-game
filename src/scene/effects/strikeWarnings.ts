import { Color, DoubleSide, DynamicDrawUsage, InstancedBufferAttribute, PlaneGeometry, ShaderMaterial } from 'three'
import { currentSettings } from '../../profile/profile'
import type { Strike } from '../../world/state'
import type { Frame } from '../frame'
import type { EffectPart } from './effectPart'
import { terrainUniforms } from '../terrain/heightTexture'
import { createInstances, yawTowards } from './instances'
import { strikeFragmentShader, strikeVertexShader } from './strikeShader'

const capacity = 160
const warningHeight = 0.35
const flashBars = 0.12
const segments = 24
const largestBrightFlash = 55
const styles = { usual: 0, shot: 1, gold: 2, laterHaven: 3, later: 4, laterShot: 5 }

export const createStrikeWarnings = (): EffectPart => {
  const geometry = new PlaneGeometry(1, 1, segments, segments).rotateX(-Math.PI / 2)
  const states = new InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(DynamicDrawUsage)
  const sizes = new InstancedBufferAttribute(new Float32Array(capacity * 2), 2).setUsage(DynamicDrawUsage)
  const arcs = new InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(DynamicDrawUsage)
  geometry.setAttribute('strikeState', states).setAttribute('strikeSize', sizes).setAttribute('strikeArc', arcs)
  const material = new ShaderMaterial({
    vertexShader: strikeVertexShader,
    fragmentShader: strikeFragmentShader,
    uniforms: { ...terrainUniforms, dangerColour: { value: new Color('#ff1206') }, goldColour: { value: new Color('#ffb000') }, beatPulse: { value: 0 }, paleRim: { value: 0 }, flashStrength: { value: 1 } },
    transparent: true,
    depthWrite: false,
    side: DoubleSide,
  })
  const warnings = createInstances(geometry, material, capacity, true)
  warnings.mesh.renderOrder = 10

  const setArc = (index: number, { centre, heading, hollow = 0, spread = Math.PI, haven = centre }: Strike) => {
    const offsetX = haven.x - centre.x
    const offsetZ = haven.z - centre.z
    arcs.setXYZW(index, hollow, spread, offsetX * heading.z - offsetZ * heading.x, offsetX * heading.x + offsetZ * heading.z)
  }

  const styleOf = (strike: Strike, strikes: Strike[]) => {
    if (strike.mark === 'gold') return styles.gold
    const isShot = strike.effect === 'shot'
    const now = isShot ? styles.shot : styles.usual
    if (!strike.source?.attack || strike.hasLanded) return now
    const isNext = !strikes.some(({ source, hasLanded, hitBar }) => source?.kind === strike.source?.kind && !hasLanded && hitBar < strike.hitBar - 0.01)
    if (isNext) return now
    return isShot ? styles.laterShot : strike.haven ? styles.laterHaven : styles.later
  }

  const areaOf = ({ shape, width, length }: Strike) => (shape === 'line' ? width * length : (width * 2) ** 2)
  const flashesWide = (strike: Strike, strikes: Strike[]) => {
    if (!strike.source?.attack || !strike.hasLanded) return false
    const together = strikes.filter(({ source, effect, hitBar }) => source?.kind === strike.source?.kind && effect !== 'shot' && Math.abs(hitBar - strike.hitBar) < 0.01)
    return together.reduce((sum, each) => sum + areaOf(each), 0) > largestBrightFlash
  }

  const addWarning = (strike: Strike, strikes: Strike[], barPosition: number) => {
    const isArc = strike.shape === 'arc'
    const isCircle = isArc || strike.shape === 'circle'
    const width = isCircle ? strike.width * 2 : strike.width
    const length = isCircle ? strike.width * 2 : strike.length
    const forward = isCircle ? 0 : length / 2
    const index = warnings.add({
      x: strike.centre.x + strike.heading.x * forward,
      y: warningHeight,
      z: strike.centre.z + strike.heading.z * forward,
      yaw: isCircle && !isArc ? 0 : yawTowards(strike.heading),
      scaleX: width,
      scaleY: 1,
      scaleZ: length,
    })
    if (index < 0) return
    const progress = Math.min(1, Math.max(0, (barPosition - strike.callBar) / (strike.hitBar - strike.callBar)))
    const flash = strike.hasLanded ? Math.max(0, 1 - Math.max(0, barPosition - strike.hitBar) / flashBars) : -1
    states.setXYZW(index, isArc ? 2 : isCircle ? 1 : 0, progress, flash, styleOf(strike, strikes))
    sizes.setXY(index, width, length)
    if (isArc) setArc(index, strike)
    else arcs.setX(index, flashesWide(strike, strikes) ? 1 : 0)
  }

  return {
    objects: [warnings.mesh],
    update({ battle, barPosition, beatPulse }: Frame) {
      material.uniforms.beatPulse.value = beatPulse
      material.uniforms.paleRim.value = battle.twist?.kind === 'regrowth' ? 1 : 0
      material.uniforms.flashStrength.value = currentSettings().flashStrength
      warnings.begin()
      for (const strike of battle.strikes) addWarning(strike, battle.strikes, barPosition)
      warnings.commit()
      states.needsUpdate = true
      sizes.needsUpdate = true
      arcs.needsUpdate = true
    },
  }
}
