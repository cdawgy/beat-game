import { DodecahedronGeometry, Group, MeshLambertMaterial, Vector3 } from 'three'
import { barsUntilGone, type Captive } from '../../../world/captive'
import type { HiddenCell } from '../../../world/hiddenCell'
import { heightAt } from '../../../world/mapOf'
import { easeToward, smoothstep } from '../../../world/maths'
import { rescueOf } from '../../../world/rescues/rescueList'
import { besideReach } from '../../../world/rescues/waiting'
import type { BattleEvents } from '../../../world/state'
import type { Frame } from '../../frame'
import { createFigure, type Figure } from '../../hero/createFigure'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { disposeAll } from '../../world/disposal'
import { createGroundGlows } from '../../world/groundGlows'
import { createPropMaterials, scatterProp } from '../../world/instances'
import { box, buildProp, gem, glow, tube } from '../../world/parts'
import { burst } from '../burst'
import type { EffectPart } from '../effectPart'
import type { FlashLight } from '../flashLight'
import { glowing } from '../materials'
import { createParticlePool } from '../particlePool'
import { createCaptiveChains, type Chain } from './captiveChains'
import { createCrackedWall } from './crackedWall'
import { prisons } from './prisons/prisonList'

const spirit = glowing('#4dffe9', 1.6)
const spiritFading = glowing('#0b5a78', 0.8)
const silver = glowing('#d8f8ff', 1.7)
const rubble = ['#647a74', '#90a89e', '#4a5e5c', '#3c4a50'].map((hex) => glowing(hex, 1))
const ringColour = '#2dffe6'
const floorRingColour = '#16958c'
const postDistance = 3.3
const figureSize = 1.2
const prisonerShade = 1.25
const prisonerGlow = 2.6
const postHeight = 3.2
const wristPlace = { side: 0.74 * figureSize, height: 1.1 * figureSize, ahead: 0.36 * figureSize }
const barsToVanish = 0.6

const post = () =>
  buildProp([
    box('#46544e', [1, 0.45, 1], [0, 0.22, 0]),
    tube('#66766c', 0.3, 0.42, postHeight, [0, postHeight / 2, 0], undefined, 6),
    box('#7c8c80', [0.8, 0.3, 0.8], [0, postHeight, 0]),
    glow(gem('#2fa8a2', [0.16, 0.3, 0.16], [0, postHeight + 0.42, 0])),
  ])

const sideways = ({ facing }: HiddenCell, side: number, distance: number, ahead = 0) => ({ x: facing.z * side * distance + facing.x * ahead, z: -facing.x * side * distance + facing.z * ahead })

const chainsOf = (cell: HiddenCell, lift: number): Chain[] =>
  [-1, 1].flatMap((side) => {
    const anchor = sideways(cell, side, postDistance - 0.3)
    const hand = sideways(cell, side, wristPlace.side, wristPlace.ahead)
    return [postHeight * 0.92, 0.35].map((height) => ({
      from: new Vector3(cell.centre.x + anchor.x, height, cell.centre.z + anchor.z),
      to: new Vector3(cell.centre.x + hand.x, wristPlace.height + lift, cell.centre.z + hand.z),
    }))
  })

const furnish = (captive: Captive) => {
  const { cell, hero } = captive
  const materials = createPropMaterials()
  const floor = heightAt(cell.opened, cell.centre)
  const wall = createCrackedWall(cell)
  const posts = scatterProp(post(), materials, [-1, 1].map((side) => {
    const { x, z } = sideways(cell, side, postDistance)
    return { x: cell.centre.x + x, y: floor, z: cell.centre.z + z }
  }))
  const ring = createGroundRing(floorRingColour, cell.centre.x, cell.centre.z, (rescueOf(captive).ringReach ?? besideReach) - 0.3)
  const pool = createGroundGlows([{ x: cell.centre.x, z: cell.centre.z, radius: cell.radius + 2, hex: ringColour }])
  const column = createLightColumn(ringColour, 1.5, 20)
  column.mesh.position.set(cell.centre.x, floor, cell.centre.z)
  const prisoner: Figure = createFigure(hero)
  prisoner.wearGear({ loadout: {}, evolved: [] }, true)
  prisoner.strikeOut({ shockwaves: [], arrows: [] }, 0, 1)
  prisoner.body.finishes.forEach(({ restingEmissive }) => restingEmissive.multiplyScalar(prisonerGlow))
  const stand = new Group().add(prisoner.group)
  stand.position.set(cell.centre.x, floor, cell.centre.z)
  const prison = prisons[captive.rescue]({ captive, floor, materials })
  const room = new Group().add(posts, pool.mesh, ring.mesh, column.mesh, stand, prison.group)
  return { cell, floor, wall, ring, pool, column, prisoner, prison, stand, room, materials, group: new Group().add(wall.group, room) }
}

export const createCaptivePart = (flashLight: FlashLight): EffectPart => {
  const group = new Group()
  const sparks = createParticlePool(420)
  const stones = createParticlePool(90, new DodecahedronGeometry(0.5), new MeshLambertMaterial({ flatShading: true }))
  const chains = createCaptiveChains()
  let den: ReturnType<typeof furnish> | undefined
  let barsFree = 0
  let strain = 0
  let nearness = 0

  const leave = () => {
    if (!den) return
    group.remove(den.group)
    den.prisoner.dispose()
    disposeAll(den.group)
    den = undefined
    chains.release()
  }

  const settle = (captive: Captive | null) => {
    if (den?.cell === captive?.cell) return
    leave()
    barsFree = 0
    if (!captive) return
    den = furnish(captive)
    group.add(den.group)
  }

  const shatterWall = ({ wall, facing }: HiddenCell) => {
    const pieces = den?.prison.rubble?.map((hex) => glowing(hex, 1)) ?? rubble
    for (let piece = 0; piece < 64; piece++) {
      const across = (Math.random() - 0.5) * 5
      const push = 3 + Math.random() * 9
      const drift = (Math.random() - 0.5) * 5
      stones.emit({
        x: wall.x + facing.z * across, y: 0.3 + Math.random() * 2.4, z: wall.z - facing.x * across,
        velocityX: facing.x * push + facing.z * drift, velocityY: 2 + Math.random() * 8, velocityZ: facing.z * push - facing.x * drift,
        life: 0.9 + Math.random() * 0.8, size: 0.45 + Math.random() * 0.75, gravity: 26, drag: 0.6, from: pieces[piece % pieces.length],
      })
    }
    burst(sparks, { x: wall.x, y: 1.4, z: wall.z, count: 60, speed: 12, lift: 9, life: 0.8, size: 0.4, from: spirit, to: spiritFading, spread: 1.6 })
    flashLight.flash(wall.x, wall.z, spirit)
  }

  const ringOut = ({ centre: { x, z } }: HiddenCell, speed: number) => {
    const spokes = 72
    for (let spoke = 0; spoke < spokes; spoke++) {
      const angle = (spoke / spokes) * Math.PI * 2
      sparks.emit({ x, y: 0.5, z, velocityX: Math.sin(angle) * speed, velocityY: 1.5, velocityZ: Math.cos(angle) * speed, life: 0.85, size: 0.62, drag: 1.6, from: spirit, to: spiritFading })
    }
    flashLight.flash(x, z, silver)
  }

  const dissolve = (cell: HiddenCell) => {
    const { x, z } = cell.centre
    burst(sparks, { x, y: 3.6, z, count: 110, speed: 9, lift: 16, life: 1.6, size: 0.5, from: silver, to: spirit, gravity: 3, spread: 0.8 })
    ringOut(cell, 27)
  }

  const breakChains = ({ cell }: { cell: HiddenCell }) => {
    const { x, z } = cell.centre
    chains.snap(chainsOf(cell, 0), cell.centre)
    burst(sparks, { x, y: 1.6, z, count: 120, speed: 16, lift: 15, life: 1.3, size: 0.5, from: silver, to: spirit, gravity: 12, spread: 0.6 })
    ringOut(cell, 21)
  }

  const poseCaptive = ({ prisoner, prison, stand, cell, floor }: NonNullable<typeof den>, captive: Captive, { player, elapsed, seconds, barPosition }: Frame) => {
    const nod = Math.exp(-((barPosition * 4) % 1) * 5)
    const waking = captive.isFree ? 1 : strain
    const lifted = smoothstep(0, barsUntilGone, barsFree)
    const vanished = smoothstep(barsUntilGone, barsUntilGone + barsToVanish, barsFree)
    const doorway = Math.atan2(cell.facing.x, cell.facing.z)
    const towardPlayer = Math.atan2(player.position.x - cell.centre.x, player.position.z - cell.centre.z)
    const turn = Math.atan2(Math.sin(towardPlayer - doorway), Math.cos(towardPlayer - doorway))
    const spin = captive.isFree ? 0 : barPosition * (prison.turnsPerBar ?? 0) * Math.PI * 2
    const shade = prison.skin?.(captive.isFree ? 1 : captive.share) ?? 1
    prisoner.body.finishes.forEach(({ solid }) => solid.color.setScalar(prisonerShade * shade))
    stand.rotation.y = doorway + spin + turn * lifted
    stand.position.y = floor + lifted * 1.7 + vanished * 3
    stand.scale.set(1 - vanished * 0.94, 1 + vanished * 1.4, 1 - vanished * 0.94).multiplyScalar(figureSize)
    stand.visible = vanished < 1
    prisoner.move({ effort: 0, stride: 0, turning: 0, nod: nod * (0.4 + waking * 0.6), elapsed, seconds, gust: lifted * 0.35 }, stand.rotation.y)
    const { body, head } = prisoner.body.anatomy
    const slump = 1 + (prison.slump ?? 0)
    body.rotation.x += (1 - waking) * 0.3 * slump
    body.rotation.z += Math.sin(elapsed * 38) * 0.03 * (captive.isFree ? 0 : strain)
    head.rotation.x += (1 - waking) * 0.42
  }

  const showCaptive = (captive: Captive, frame: Frame) => {
    if (!den) return
    const { ring, column, room, materials, cell } = den
    room.visible = captive.isWallBroken
    den.wall.group.visible = !captive.isWallBroken && cell.place === 'behindWall'
    den.wall.glimmer(frame.beatPulse)
    if (!captive.isWallBroken) return chains.release()
    const { share } = captive
    nearness = easeToward(nearness, captive.isNear ? 1 : 0, 3, frame.seconds)
    den.prison.update?.(captive, frame)
    strain = captive.isFree ? 1 : share
    if (barsFree < barsUntilGone && captive.barsFree >= barsUntilGone) dissolve(cell)
    barsFree = captive.barsFree
    den.pool.uniforms.brightness.value = (0.24 + frame.beatPulse * (0.14 + nearness * 0.16) + strain * 0.16 + nearness * 0.14) * (1 - smoothstep(barsUntilGone, barsUntilGone + barsToVanish, barsFree) * 0.7)
    materials.glow.color.setScalar(0.8 + frame.beatPulse * (0.4 + strain))
    ring.uniforms.filled.value = share
    ring.uniforms.brightness.value = captive.isFree ? Math.max(0, 1 - barsFree * 2) : 0.45 + frame.beatPulse * 0.25 + (captive.isBeside ? 0.2 : 0)
    column.shine(captive.isFree ? 0.42 * (1 - smoothstep(barsUntilGone, barsUntilGone + barsToVanish, barsFree)) : share * 0.16 + nearness * (0.08 + frame.beatPulse * 0.06))
    poseCaptive(den, captive, frame)
    if (captive.isFree) chains.release()
    else chains.hold(chainsOf(cell, 0), strain, frame.elapsed)
    if (captive.isFree && barsFree < barsUntilGone + barsToVanish && Math.random() < frame.seconds * 40) {
      burst(sparks, { x: cell.centre.x, y: 0.4 + Math.random() * 2.5, z: cell.centre.z, count: 1, speed: 2.4, lift: 7, life: 1.2, size: 0.3, from: spirit, to: spiritFading, gravity: -3, spread: 1.4 })
    }
  }

  return {
    objects: [group, sparks.mesh, stones.mesh, ...chains.objects],
    react({ wallBroken, captiveStirred, heroFreed, heroNamed }: BattleEvents, { battle }: Frame) {
      const { captive } = battle
      if (!captive) return
      if (wallBroken) shatterWall(captive.cell)
      if (captiveStirred !== null) {
        chainsOf(captive.cell, 0.2).forEach(({ to }) => burst(sparks, { x: to.x, y: to.y, z: to.z, count: 2 + captiveStirred, speed: 5, lift: 5, life: 0.35, size: 0.22, from: spirit }))
      }
      if (heroFreed) breakChains(captive)
      if (heroNamed) ringOut(captive.cell, 24)
    },
    update(frame: Frame) {
      const { captive } = frame.battle
      settle(captive)
      if (captive) showCaptive(captive, frame)
      sparks.update(frame.seconds)
      stones.update(frame.seconds)
      chains.update(frame.seconds)
    },
    clear() {
      leave()
      sparks.clear()
      stones.clear()
      chains.clear()
    },
  }
}
