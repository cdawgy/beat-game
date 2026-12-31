import { BoxGeometry, CylinderGeometry, Group, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, Color, type BufferGeometry } from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { activeRunes, isWorkedOn, type Rune, type RunesState } from '../../../world/runes/state'
import { currentSettings } from '../../../profile/profile'
import { createInstances } from '../../effects/instances'
import { glowing } from '../../effects/materials'
import type { Frame } from '../../frame'

const mostRunes = 96
const sight = { x: 46, z: 42 }
const fadingBars = 4

const looks = {
  red: { stone: new Color('#4a1612'), mark: glowing('#ff3418', 1.3) },
  gold: { stone: new Color('#8c6414'), mark: glowing('#ffd23c', 1.7) },
  resting: { stone: new Color('#38425c'), mark: glowing('#a8c4ff', 0.8) },
}

const strokes: [x: number, z: number, length: number, turn: number][][] = [
  [[-0.35, 0, 1.8, 0], [0.1, -0.45, 1, 0.9], [0.1, 0.15, 1, 0.9]],
  [[0, 0, 1.8, 0], [-0.35, -0.45, 0.95, -0.8], [0.35, -0.45, 0.95, 0.8]],
  [[-0.45, 0, 1.6, 0], [0.45, 0, 1.6, 0], [0, 0, 1.25, -0.8]],
]

const createMark = (shape: (typeof strokes)[number]) =>
  mergeGeometries(shape.map(([x, z, length, turn]): BufferGeometry => new BoxGeometry(0.2, 0.08, length).rotateY(turn).translate(x, 0, z)))

export const createRuneStones = () => {
  const stones = createInstances(new CylinderGeometry(1.45, 1.65, 0.3, 6), new MeshLambertMaterial({ flatShading: true }), mostRunes)
  const marks = strokes.map((shape) => createInstances(createMark(shape), new MeshBasicMaterial(), mostRunes))
  const pointers = createInstances(new OctahedronGeometry(1), new MeshBasicMaterial(), mostRunes)
  const warned = glowing('#ff2408', 1.6)
  const tint = new Color()

  const lookOf = (state: RunesState, rune: Rune) => (rune.isGold ? looks.gold : isWorkedOn(state, rune) ? looks.resting : looks.red)

  const draw = (state: RunesState, rune: Rune, { barPosition, beatPulse, elapsed }: Frame) => {
    const { x, z } = rune.position
    const look = lookOf(state, rune)
    const isFading = rune.isGold && rune.dial < 0 && rune.goldUntil - state.clock.time < fadingBars
    stones.add({ x, z, y: 0.12, colour: look.stone })
    const shape = Math.abs(Math.round(x * 3 + z * 7)) % marks.length
    marks[shape].add({ x, z, y: 0.3, scaleX: rune.isGold ? 1.15 : 1, colour: tint.copy(look.mark).multiplyScalar(isFading ? 0.45 + beatPulse * 0.3 : 1) })
    const { warning } = rune
    if (rune.isGold || !warning || warning.hasLanded) return
    const left = Math.min(1, Math.max(0, warning.hitBar - barPosition))
    const spin = currentSettings().reducedMotion ? 0 : elapsed * 4
    pointers.add({ x, z, y: 1 + left * 2.6, yaw: spin, scaleX: 0.45 + beatPulse * 0.1, scaleY: 0.8, colour: warned })
  }

  const all = [stones, ...marks, pointers]

  return {
    group: new Group().add(...all.map(({ mesh }) => mesh)),
    update(state: RunesState | null, frame: Frame) {
      all.forEach((each) => each.begin())
      const { x, z } = frame.player.position
      for (const rune of state ? activeRunes(state) : []) {
        if (Math.abs(rune.position.x - x) < sight.x && Math.abs(rune.position.z - z) < sight.z) draw(state!, rune, frame)
      }
      all.forEach((each) => each.commit())
    },
  }
}
