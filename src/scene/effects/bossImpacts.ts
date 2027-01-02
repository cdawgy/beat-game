import { Color, ConeGeometry, MeshStandardMaterial } from 'three'
import { currentSettings } from '../../profile/profile'
import { isBoss, traits } from '../../world/creatures'
import type { Point } from '../../world/maths'
import type { BattleEvents, Strike } from '../../world/state'
import { distanceOutside, onward } from '../../world/strikeShapes'
import { bossLooks } from '../creatures/catalogue'
import type { Impact } from '../creatures/rig/rig'
import type { Frame } from '../frame'
import { burst } from './burst'
import { createDiscs } from './discs'
import type { EffectPart } from './effectPart'
import type { FlashLight } from './flashLight'
import { createInstances } from './instances'
import { glowing } from './materials'
import { createParticlePool } from './particlePool'

const capacity = 260
const mostPerStrike = 26
const spacePerSpike = 5
const lifeSeconds = 0.42
const riseShare = 0.22
const shockSeconds = 0.9
const shockReach = 16
const hiddenHeight = -3

type Spike = { x: number; z: number; age: number; height: number; width: number; pitch: number; yaw: number; colour: Color }

const spotIn = (strike: Strike): Point => {
  const { shape, centre, heading, length, width } = strike
  if (shape === 'line') {
    const along = Math.random() * length
    const across = (Math.random() - 0.5) * width
    return { x: centre.x + heading.x * along + heading.z * across, z: centre.z + heading.z * along - heading.x * across }
  }
  for (let attempt = 0; attempt < 12; attempt++) {
    const spot = onward(centre, Math.random() * Math.PI * 2, Math.sqrt(Math.random()) * width)
    if (distanceOutside(strike, spot) < -0.3) return spot
  }
  return onward(centre, Math.random() * Math.PI * 2, width * 0.9)
}

const areaOf = ({ shape, length, width, hollow = 0, spread = Math.PI }: Strike) => (shape === 'line' ? length * width : spread * (width * width - hollow * hollow))

export const createBossImpacts = (flashLight: FlashLight): EffectPart => {
  const spikes = createInstances(new ConeGeometry(0.5, 1, 4).translate(0, 0.5, 0), new MeshStandardMaterial({ flatShading: true, roughness: 0.6, emissive: '#ffffff', emissiveIntensity: 0.12 }), capacity)
  const pieces = createParticlePool(320)
  const shock = createDiscs(2)
  const standing: Spike[] = []
  const colours = new Map<string, Color>()
  let shockAge = shockSeconds
  let shocksAt: Point[] = []
  let shockColour = glowing('#ffffff', 1)
  let lastSeen = new WeakMap<object, Point>()

  const colourOf = (colour: string, glow: number) => {
    const key = `${colour}${glow}`
    if (!colours.has(key)) colours.set(key, glowing(colour, glow))
    return colours.get(key)!
  }

  const raise = (strike: Strike, { colour, glow, height, width, lean = 0.25 }: Impact) => {
    const count = Math.min(mostPerStrike, Math.ceil(areaOf(strike) / spacePerSpike))
    for (let index = 0; index < count && standing.length < capacity; index++) {
      const size = 0.6 + Math.random() * 0.7
      standing.push({ ...spotIn(strike), age: -Math.random() * 0.05, height: height * size, width: width * size, pitch: (Math.random() - 0.5) * 2 * lean, yaw: Math.random() * Math.PI, colour: colourOf(colour, glow) })
    }
  }

  const impactOf = ({ source }: Strike): Impact | null => {
    if (!source || !isBoss(source)) return null
    const { rig } = bossLooks[source.kind]
    return rig ? { ...rig.impact, ...rig.motions[source.attack?.move ?? '']?.impact } : null
  }

  const puff = ({ x, z }: Point, colour: Color, count: number) => burst(pieces, { x, y: 2, z, count, speed: 9, lift: 9, life: 0.7, size: 0.5, from: colour, gravity: 14, spread: 1.2 })

  return {
    objects: [spikes.mesh, pieces.mesh, shock.mesh],
    react({ landed, bossesTurned }: BattleEvents) {
      for (const strike of landed) {
        const impact = strike.effect === 'shot' ? null : impactOf(strike)
        if (impact) raise(strike, impact)
      }
      if (!bossesTurned.length) return
      shockAge = 0
      shocksAt = bossesTurned.map(({ position }) => position)
      for (const { kind, position } of bossesTurned) {
        const { colour, glow } = bossLooks[kind].burst ?? { colour: '#ffffff', glow: 1 }
        shockColour = colourOf(colour, glow)
        flashLight.flash(position.x, position.z, shockColour)
        burst(pieces, { ...position, y: 4, count: 90, speed: 15, lift: 15, life: 1, size: 0.6, from: shockColour, spread: traits[kind].radius })
      }
    },
    update({ battle, seconds }: Frame) {
      const { reducedMotion, flashStrength } = currentSettings()
      for (const boss of battle.enemies) {
        if (!isBoss(boss) || !bossLooks[boss.kind].rig?.blinks) continue
        const before = lastSeen.get(boss)
        if (before && Math.hypot(before.x - boss.position.x, before.z - boss.position.z) > 4) [before, boss.position].forEach((point) => puff(point, colourOf(bossLooks[boss.kind].burst!.colour, 1.4), 24))
        lastSeen.set(boss, { ...boss.position })
      }
      spikes.begin()
      for (let index = standing.length - 1; index >= 0; index--) {
        const spike = standing[index]
        spike.age += seconds
        if (spike.age >= lifeSeconds) {
          standing.splice(index, 1)
          continue
        }
        const through = Math.max(0, spike.age / lifeSeconds)
        const grown = through < riseShare ? Math.sin((through / riseShare) * (Math.PI / 2)) : 1 - ((through - riseShare) / (1 - riseShare)) ** 2
        const height = spike.height * (reducedMotion ? 0.5 : 1)
        spikes.add({ x: spike.x, y: spike.age < 0 ? hiddenHeight : -0.1, z: spike.z, yaw: spike.yaw, pitch: spike.pitch, scaleX: spike.width * (0.5 + grown * 0.5), scaleY: Math.max(0.01, height * grown), colour: spike.colour })
      }
      spikes.commit()
      pieces.update(seconds)
      shockAge += seconds
      shock.begin()
      const spent = shockAge / shockSeconds
      if (spent < 1) for (const shockAt of shocksAt) shock.add({ ...shockAt, y: 0.3, radius: 2 + shockReach * Math.sqrt(spent), colour: shockColour, edgeAlpha: (1 - spent) * (0.3 + 0.6 * flashStrength), fillAlpha: (1 - spent) * 0.1 * flashStrength, edgeWidth: 0.3 })
      shock.commit()
    },
    clear() {
      standing.length = 0
      pieces.clear()
      shockAge = shockSeconds
      lastSeen = new WeakMap()
    },
  }
}
