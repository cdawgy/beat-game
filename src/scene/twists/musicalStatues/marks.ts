import { Color, ConeGeometry, IcosahedronGeometry, MeshBasicMaterial } from 'three'
import { rulesOfBoss } from '../../../world/twists/musicalStatues/bossRules'
import type { MusicalStatuesState, Spot } from '../../../world/twists/musicalStatues/state'
import { livingBosses } from '../../../world/creatures'
import { currentRealm } from '../../../world/progress'
import { createInstances } from '../../effects/instances'
import type { Frame } from '../../frame'

const points = 10
const bubbles = 14
const slideBars = 0.25
const gold = new Color('#ffd76a')
const green = new Color('#8effb0')
const silver = new Color('#dfe6ff')

export const createMarks = () => {
  const spikes = createInstances(new ConeGeometry(0.5, 1.6, 3).rotateX(Math.PI / 2), new MeshBasicMaterial(), points)
  const bubblesDrawn = createInstances(new IcosahedronGeometry(0.35, 0), new MeshBasicMaterial(), bubbles)
  const mirrors = createInstances(new IcosahedronGeometry(1, 0), new MeshBasicMaterial({ transparent: true, opacity: 0.55, depthWrite: false }), 8)

  const showOpenness = ({ battle, elapsed }: Frame, { isHushed, bossHealthAtHush }: MusicalStatuesState) => {
    const boss = isHushed ? livingBosses(battle)[0] : undefined
    if (!boss) return
    const { damageShareInHush, healShare } = rulesOfBoss(currentRealm(battle).boss)
    const { x, z } = boss.position
    for (let point = 0; damageShareInHush && point < points; point++) {
      const angle = (point / points) * Math.PI * 2
      spikes.add({ x: x + Math.sin(angle) * 3.4, y: 0.6, z: z + Math.cos(angle) * 3.4, yaw: angle + Math.PI, colour: gold })
    }
    for (let bubble = 0; healShare && boss.health >= bossHealthAtHush && bubble < bubbles; bubble++) {
      const angle = bubble * 2.4
      const rise = (elapsed * 0.8 + bubble / bubbles) % 1
      bubblesDrawn.add({ x: x + Math.sin(angle) * 2.8, y: 0.5 + rise * 5, z: z + Math.cos(angle) * 2.8, scaleX: 1.2 - rise * 0.6, colour: green })
    }
  }

  const slideMirrors = ({ barPosition, elapsed }: Frame, spots: Spot[], isHushed: boolean, hushStartBar: number) => {
    if (!isHushed) return
    const through = Math.min(1, Math.max(0, (barPosition - hushStartBar) / slideBars))
    for (const { from, to, radius } of spots) {
      mirrors.add({ x: from.x + (to.x - from.x) * through, y: 0.5, z: from.z + (to.z - from.z) * through, yaw: elapsed, scaleX: radius * 0.85, scaleY: 0.18, scaleZ: radius * 0.85, colour: silver })
    }
  }

  return {
    meshes: [spikes.mesh, bubblesDrawn.mesh, mirrors.mesh],
    update(frame: Frame, state: MusicalStatuesState) {
      for (const each of [spikes, bubblesDrawn, mirrors]) each.begin()
      showOpenness(frame, state)
      slideMirrors(frame, state.spots, state.isHushed, state.hushStartBar)
      for (const each of [spikes, bubblesDrawn, mirrors]) each.commit()
    },
  }
}
