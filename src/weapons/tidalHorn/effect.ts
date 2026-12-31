import { BufferAttribute, DoubleSide, MeshBasicMaterial, PlaneGeometry } from 'three'
import type { CreateAttack } from '../../scene/effects/arsenal/kit'
import { createMoments } from '../../scene/effects/arsenal/moments'
import { between, calmFor, easeOut, flyersOf, happensThisFrame, madeBy, refill } from '../../scene/effects/arsenal/shared'
import { brightGold, tintsOf } from '../../scene/effects/arsenal/tints'
import { createInstances, yawTowards } from '../../scene/effects/instances'
import { glowing } from '../../scene/effects/materials'
import { drape } from '../../scene/terrain/drape'
import type { Blast, Flyer } from '../../world/state'

const capacity = 24
const halfWidthOfWave = 3.4
const crestHeight = 2.3
const bow = 0.42
const burstSeconds = 0.6
const clearestOpacity = 0.7
const comfortableWaves = 2
const mostDoubledWaves = 4

const waveGeometry = () => {
  const wave = new PlaneGeometry(2, 1, 22, 8)
  const places = wave.getAttribute('position')
  const colours = new Float32Array(places.count * 3)
  for (let vertex = 0; vertex < places.count; vertex++) {
    const across = places.getX(vertex)
    const climb = places.getY(vertex) + 0.5
    const swell = Math.sqrt(Math.max(0, 1 - across * across))
    const curl = climb > 0.6 ? (climb - 0.6) / 0.4 : 0
    places.setXYZ(vertex, across, swell * (Math.sin(climb * Math.PI * 0.62) - curl * curl * 0.28), -bow * across * across + swell * (-0.34 * (1 - climb) ** 1.5 + curl * curl * 0.3))
    const foam = Math.max(climb ** 7, Math.random() < 0.12 ? 0.4 : 0) * (0.4 + swell * 0.6)
    const depth = 0.1 + climb * 0.42
    colours.set([depth * 0.22 + foam * 0.95, depth * 0.9 + foam * 0.9, depth + foam * 0.85], vertex * 3)
  }
  return wave.setAttribute('color', new BufferAttribute(colours, 3))
}

export const createTidalHorn: CreateAttack = (kit) => {
  const tints = tintsOf('tidalHorn')
  const water = glowing('#8ff5ee', 1.05)
  const gildedWater = glowing('#c6fff4', 1)
  const spray = glowing('#d8fffb', 1.3)
  const material = new MeshBasicMaterial({ transparent: true, opacity: 0.78, depthWrite: false, vertexColors: true, side: DoubleSide, fog: false })
  const waves = createInstances(waveGeometry(), drape(material), capacity * 2, true)
  waves.mesh.renderOrder = 5
  const bursts = createMoments<Blast>(10)

  const throwSpray = ({ position, heading, isEvolved }: Flyer, halfWidth: number) => {
    const across = between(-0.9, 0.9)
    const back = -bow * across * across * halfWidth * 0.8
    kit.sparks.emit({ x: position.x + heading.z * across * halfWidth + heading.x * back, y: crestHeight * Math.sqrt(1 - across * across), z: position.z - heading.x * across * halfWidth + heading.z * back, velocityX: heading.x * between(3, 9), velocityY: between(1, 5), velocityZ: heading.z * between(3, 9), life: between(0.25, 0.5), size: between(0.14, 0.34), gravity: 16, from: isEvolved && Math.random() < 0.3 ? brightGold : spray, to: tints.faint })
  }

  const draw = (wave: Flyer, calm: number, isDoubled: boolean, beatPulse: number, seconds: number) => {
    const { position, heading, size, isEvolved, age, secondsLeft } = wave
    const halfWidth = size * halfWidthOfWave
    const swell = Math.min(1, 0.25 + age * 5) * Math.min(1, secondsLeft * 5)
    const yaw = yawTowards(heading)
    const tall = crestHeight * swell * (1 + beatPulse * 0.15) * Math.min(1.15, 0.7 + size * 0.3)
    waves.add({ ...position, y: 0, yaw, scaleX: halfWidth, scaleY: tall, scaleZ: halfWidth * 0.8, colour: water })
    if (isDoubled) waves.add({ x: position.x - heading.x * 1.5, y: 0, z: position.z - heading.z * 1.5, yaw, scaleX: halfWidth * 0.82, scaleY: tall * 0.55, scaleZ: halfWidth * 0.7, colour: isEvolved ? gildedWater : water })
    kit.swaths.add({ pattern: 'wash', x: position.x - heading.x * halfWidth * 0.55, z: position.z - heading.z * halfWidth * 0.55, y: 0.22, yaw, width: halfWidth * 2.2, length: halfWidth * 2, colour: tints.main, trim: brightGold, strength: 0.5 * swell * calm, isGrand: isEvolved, clock: kit.clock })
    if (isEvolved) kit.swaths.add({ pattern: 'whirl', ...position, y: 0.26, width: halfWidth * 2.3, colour: tints.main, trim: brightGold, strength: 0.5 * swell * calm, isGrand: true, clock: kit.clock })
    for (let drop = 0; drop < 2; drop++) if (happensThisFrame(38 * calm, seconds)) throwSpray(wave, halfWidth)
  }

  const breakOver = ({ position, radius, isEvolved }: Blast) => {
    kit.flashLight.flash(position.x, position.z, tints.main)
    for (let drop = 0; drop < 60; drop++) {
      const angle = drop * 0.42
      const distance = radius * (drop / 60)
      const [outX, outZ] = [Math.sin(angle), Math.cos(angle)]
      kit.sparks.emit({ x: position.x + outX * distance, y: 0.4, z: position.z + outZ * distance, velocityX: outX * 4 + outZ * 9, velocityY: between(7, 17), velocityZ: outZ * 4 - outX * 9, life: between(0.4, 0.75), delay: (drop / 60) * 0.12, size: between(0.2, 0.46), gravity: 28, from: isEvolved && drop % 4 === 0 ? brightGold : spray, to: tints.soft })
    }
  }

  const drawBurst = ({ position, radius, isEvolved }: Blast, spent: number) => {
    kit.swaths.add({ pattern: 'whirl', ...position, y: 0.27, width: radius * 2.3 * (0.45 + easeOut(spent) * 0.55), colour: tints.bright, trim: brightGold, strength: calmFor(bursts.countActive(), 1) * (1 - spent) ** 1.3, isGrand: isEvolved, clock: kit.clock * 1.4 })
    for (const quarter of [0, 1, 2, 3]) {
      const yaw = quarter * (Math.PI / 2) + spent * 1.6
      const distance = radius * (0.2 + easeOut(spent) * 0.55)
      waves.add({ x: position.x + Math.sin(yaw) * distance, y: 0, z: position.z + Math.cos(yaw) * distance, yaw, scaleX: distance * 1.05, scaleY: crestHeight * 1.5 * Math.sin(Math.PI * Math.min(1, spent + 0.2)), scaleZ: distance, colour: quarter % 2 && isEvolved ? gildedWater : water })
    }
  }

  return {
    objects: [waves.mesh],
    react(events) {
      for (const blast of madeBy(events.blasts, 'tidalHorn')) {
        bursts.start(blast, burstSeconds)
        breakOver(blast)
      }
    },
    update: ({ battle, beatPulse, seconds }) =>
      refill([waves], () => {
        const rolling = flyersOf(battle, 'tidalHorn')
        const calm = calmFor(rolling.length + bursts.countActive(), comfortableWaves)
        material.opacity = clearestOpacity * calm
        rolling.forEach((wave) => draw(wave, calm, rolling.length <= mostDoubledWaves, beatPulse, seconds))
        bursts.each(seconds, drawBurst)
      }),
    clear: bursts.clear,
  }
}
