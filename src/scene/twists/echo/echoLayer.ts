import { Color, Group, OctahedronGeometry } from 'three'
import { currentSettings } from '../../../profile/profile'
import { poseAt, type Pose } from '../../../world/echo/recording'
import type { Echo, EchoState } from '../../../world/echo/state'
import { heightAt, sealedMapOf } from '../../../world/mapOf'
import type { Point } from '../../../world/maths'
import type { BattleEvents } from '../../../world/state'
import { burst } from '../../effects/burst'
import { createDiscs } from '../../effects/discs'
import { createInstances } from '../../effects/instances'
import { glowMaterial } from '../../effects/materials'
import { createParticlePool } from '../../effects/particlePool'
import type { Frame, ReactiveLayer } from '../../frame'
import { createEchoFigure } from './figure'
import { createEchoStones } from './stones'

const trailPieces = 10
const trailSpacingBars = 0.16
const rippleSeconds = 0.35
const mostRipples = 8
const faintShade = 0.22
const solidShade = 0.8
const figureScale = 1.15
const bossFigureScale = 2.4
const discHeight = 0.3
const pale = new Color('#cfe2ff')

const heightUnder = (battle: Frame['battle'], point: Point) => Math.max(0, heightAt(sealedMapOf(battle), point))

export const createEchoLayer = (): ReactiveLayer => {
  const group = new Group()
  const figures = [createEchoFigure(), createEchoFigure()]
  const bossFigure = createEchoFigure()
  const trail = createInstances(new OctahedronGeometry(0.24), glowMaterial(0.7), trailPieces * figures.length)
  const discs = createDiscs(mostRipples + figures.length + 1)
  const shards = createParticlePool(120)
  const ripples = Array.from({ length: mostRipples }, () => ({ x: 0, z: 0, radius: 0, age: rippleSeconds }))
  const behind: Pose = { x: 0, z: 0, facing: 0 }
  const tint = new Color()
  let nextRipple = 0
  let stones: ReturnType<typeof createEchoStones> | null = null
  group.add(...figures.map(({ mesh }) => mesh), bossFigure.mesh, trail.mesh, discs.mesh, shards.mesh)

  const drawEcho = (echo: Echo, state: EchoState, index: number, { battle, elapsed, beatPulse }: Frame) => {
    const { mesh, material } = figures[index]
    mesh.visible = echo.isPresent
    if (!echo.isPresent) return
    const bar = battle.previousBar
    const fade = echo.fadeFrom === null ? 0 : Math.min(1, Math.max(0, bar - echo.fadeFrom))
    const shade = echo.isSolid ? solidShade : faintShade + fade * 0.25
    const bob = currentSettings().reducedMotion ? 0 : Math.sin(elapsed * 2.4 + index * 2) * 0.08
    material.opacity = shade
    mesh.position.set(echo.x, heightUnder(battle, echo) + bob, echo.z)
    mesh.rotation.y = echo.facing
    mesh.scale.setScalar(figureScale)
    discs.add({ x: echo.x, z: echo.z, y: discHeight, radius: 1.2, colour: pale, edgeAlpha: echo.isSolid ? 0.75 + beatPulse * 0.25 : 0.2 + fade * 0.4, fillAlpha: echo.isSolid ? 0.18 : fade * 0.3, edgeWidth: 0.22 })
    for (let piece = 1; piece <= trailPieces; piece++) {
      if (!poseAt(state.recording, bar - state.realmStart! - echo.delayBars - piece * trailSpacingBars, behind)) return
      const strength = shade * (1 - piece / (trailPieces + 1))
      trail.add({ x: behind.x, y: 0.7, z: behind.z, yaw: piece, scaleX: 0.5 + strength, colour: tint.copy(pale).multiplyScalar(strength) })
    }
  }

  const drawBossEcho = (state: EchoState, { elapsed, battle }: Frame) => {
    const call = state.bossCalls[0]
    bossFigure.mesh.visible = Boolean(call)
    if (!call) return
    bossFigure.material.opacity = 0.4
    bossFigure.mesh.position.set(call.from.x, heightUnder(battle, call.from), call.from.z)
    bossFigure.mesh.rotation.y = currentSettings().reducedMotion ? 0 : elapsed * 0.6
    bossFigure.mesh.scale.setScalar(bossFigureScale)
    discs.add({ x: call.from.x, z: call.from.z, y: discHeight, radius: 2.4, colour: pale, edgeAlpha: 0.6, fillAlpha: 0.15, edgeWidth: 0.15 })
  }

  const drawRipples = (seconds: number) => {
    const { reducedMotion, flashStrength } = currentSettings()
    for (const ripple of ripples) {
      if (ripple.age >= rippleSeconds) continue
      ripple.age += seconds
      const left = Math.max(0, 1 - ripple.age / rippleSeconds)
      discs.add({ x: ripple.x, z: ripple.z, y: discHeight, radius: reducedMotion ? ripple.radius : ripple.radius * (1 - left * left * 0.7), colour: pale, edgeAlpha: left * (0.3 + flashStrength * 0.3), fillAlpha: 0, edgeWidth: 0.1 })
    }
  }

  const ripple = (x: number, z: number, radius: number) => {
    Object.assign(ripples[nextRipple], { x, z, radius, age: 0 })
    nextRipple = (nextRipple + 1) % mostRipples
  }

  return {
    group,
    react({ twist }: BattleEvents) {
      for (const { kind, position, value } of twist) {
        if (!position) continue
        ripple(position.x, position.z, value ?? 3)
        if (kind === 'echoStrike') continue
        burst(shards, { x: position.x, y: 1.3, z: position.z, count: currentSettings().reducedMotion ? 8 : 30, speed: 7, lift: 6, life: 0.8, size: 0.4, from: pale })
      }
    },
    update(frame: Frame) {
      const state = frame.battle.twist
      if (state?.kind !== 'echo') return
      if (!stones && state.pairs.length) {
        stones = createEchoStones(sealedMapOf(frame.battle), state.pairs)
        group.add(stones.group)
      }
      stones?.update(frame)
      trail.begin()
      discs.begin()
      state.echoes.forEach((echo, index) => drawEcho(echo, state, index, frame))
      drawBossEcho(state, frame)
      drawRipples(frame.seconds)
      trail.commit()
      discs.commit()
      shards.update(frame.seconds)
    },
  }
}
