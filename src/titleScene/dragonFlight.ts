import { Group, Mesh, PointLight, Vector3 } from 'three'
import { rock, spike } from '../scene/creatures/shapes'
import { combine } from '../scene/creatures/parts'
import { createRandom } from '../scene/world/random'
import { createDragonRig } from './dragon/dragonRig'
import { breathBars, calmBar, createPerformance, launchBar, loopBars, moves, touchdownBar } from './dragon/performance'
import { createShards, type ShardKind } from './dragon/shards'
import { createLandMaterial } from './meshes'
import { craterHeight } from './volcano'

const size = 2.4
const longestCatchUp = 1.2
const stepSeconds = 1 / 60
const settlingSteps = 90
const usualBarsPerSecond = 0.35

const flame: ShardKind = { colours: ['#ffe9a0', '#ffb030', '#ff5a18', '#7a1c20', '#2a0f2c'], glow: 1.7, from: 0.4, until: 2.7, seconds: 1, drag: 0.7, rise: 7 }
const ash: ShardKind = { colours: ['#c0745c', '#96566a', '#6a3a68', '#4a2658'], glow: 1, from: 0.25, until: 1.5, seconds: 1.7, drag: 2.6, rise: 2.2 }

const requestedBar = () => {
  const asked = new URLSearchParams(location.search).get('dragon')
  if (!asked) return
  if (asked in moves) return moves[asked as keyof typeof moves]
  const bar = Number(asked)
  return Number.isFinite(bar) ? bar : undefined
}

const createCrags = () => {
  const random = createRandom(41)
  const colours = ['#7a2430', '#5e1a2c', '#8a3030', '#4a162c']
  const colourAt = (index: number) => colours[index % colours.length]
  const boulders = Array.from({ length: 12 }, (_, index) => {
    const across = (index / 11 - 0.5) * 21 + random() * 1.2
    const bulk = 1.1 + random() * 1.3
    const slump = Math.max(0, Math.abs(across - 1) - 7) * 0.55
    return rock(bulk, colourAt(index), [across, craterHeight + 0.7 - bulk * 0.9 - slump, 15 - Math.abs(across) * 0.3 + random() * 2], [1.1 + random() * 0.6, 0.95, 1.1])
  })
  const horns = [
    [-9.5, -13.5, 3.4, 1.5],
    [-7.5, -9.6, 1.7, 1.1],
    [9.8, 13.6, 2.6, 1.5],
    [11, 15.2, 0.2, 1.1],
    [3.4, 3, 1, 0.8],
  ].map(([from, to, height, girth], index) => spike([from, craterHeight - 3, 13], [to, craterHeight + height, 12], girth, colourAt(index), 1, 5))
  const material = createLandMaterial()
  material.emissive.set('#1c0618')
  return new Mesh(combine([...boulders, ...horns]), material)
}

export const createDragonFlight = (isStill: () => boolean) => {
  const rig = createDragonRig(size)
  const poseAt = createPerformance(size, craterHeight + 0.9)
  const shards = createShards(260)
  const firelight = new PointLight('#ff8a30', 0, 90, 1)
  const group = new Group().add(rig.mesh, shards.mesh, firelight, createCrags())
  const random = createRandom(97)
  const scatter = (spread: number) => new Vector3(random() - 0.5, random() - 0.5, random() - 0.5).multiplyScalar(spread * 2)
  const startBar = requestedBar() ?? 1.2

  let previousBar: number | undefined
  let previousElapsed = 0
  let barOffset = 0
  let owedFlames = 0

  const throwAsh = (bar: number, count: number, speed: number) => {
    const { place } = poseAt(bar, 0)
    for (let index = 0; index < count; index++) {
      const angle = (index / count) * Math.PI * 2 + random()
      const from = new Vector3(place.x + Math.cos(angle) * 5 * random(), craterHeight + 0.8, place.z + 3 + Math.sin(angle) * 3)
      shards.throw(ash, from, new Vector3(Math.cos(angle) * speed * (0.3 + random()), 1 + random() ** 2 * 13, Math.sin(angle) * speed * 0.5))
    }
  }

  const passes = (moment: number, from: number, until: number) => {
    const ahead = (((moment - from) % loopBars) + loopBars) % loopBars
    return ahead > 0 && ahead <= until - from
  }

  const step = (from: number, until: number, elapsed: number, seconds: number) => {
    rig.take(poseAt(until, elapsed), seconds, false)
    if (passes(touchdownBar, from, until)) throwAsh(touchdownBar, 26, 16)
    if (passes(launchBar + 0.03, from, until)) throwAsh(launchBar, 60, 34)
    if (passes(launchBar + 0.2, from, until)) throwAsh(launchBar, 30, 24)
    const bar = ((until % loopBars) + loopBars) % loopBars
    const isBreathing = bar > breathBars.from + 0.05 && bar < breathBars.until - 0.1
    if (isBreathing) {
      owedFlames += seconds * 150
      while (owedFlames >= 1) {
        owedFlames--
        const { place, direction } = rig.mouth
        shards.throw(flame, place.clone().add(scatter(0.4)), direction.clone().multiplyScalar(48 + random() * 16).add(scatter(5)))
      }
    }
    firelight.position.copy(rig.mouth.place).addScaledVector(rig.mouth.direction, 5)
    const target = isBreathing ? 95 + Math.sin(elapsed * 40) * 18 : 0
    firelight.intensity += (target - firelight.intensity) * Math.min(1, seconds * 14)
    shards.update(seconds)
  }

  const settle = (bar: number, elapsed: number) => {
    shards.clear()
    shards.update(0)
    firelight.intensity = 0
    for (let index = settlingSteps; index >= 0; index--) {
      const secondsAgo = index * stepSeconds
      rig.take(poseAt(bar - secondsAgo * usualBarsPerSecond, elapsed - secondsAgo), stepSeconds, index === settlingSteps)
    }
  }

  return {
    group,
    update(elapsed: number, barPosition: number, beat: number) {
      rig.shine.value = 0.7 + beat * 0.8
      if (isStill()) {
        if (previousBar !== undefined || !rig.mouth.direction.lengthSq()) settle(calmBar, 0)
        previousBar = undefined
        return
      }
      if (previousBar === undefined) barOffset = Math.round((startBar - barPosition) * 4) / 4
      let bar = barPosition + barOffset
      const seconds = elapsed - previousElapsed
      previousElapsed = elapsed
      if (previousBar !== undefined && Math.abs(bar - previousBar) > longestCatchUp) {
        barOffset += Math.round(previousBar - bar)
        bar = barPosition + barOffset
      }
      if (previousBar === undefined || seconds > longestCatchUp || seconds < 0) settle(bar, elapsed)
      else {
        const steps = Math.max(1, Math.ceil(seconds / stepSeconds - 0.2))
        for (let index = 1; index <= steps; index++) {
          const from = previousBar + ((bar - previousBar) * (index - 1)) / steps
          step(from, previousBar + ((bar - previousBar) * index) / steps, elapsed - seconds * (1 - index / steps), seconds / steps)
        }
      }
      previousBar = bar
    },
  }
}
