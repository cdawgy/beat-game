import type { Arrow, Battle, Shockwave } from '../../world/state'
import type { Anatomy } from './anatomy'

const swingSeconds = 0.26
const drawSeconds = 0.22

export const createAttackPoses = () => {
  const seenWaves = new WeakSet<Shockwave>()
  const seenArrows = new WeakSet<Arrow>()
  let sinceSwing = 1
  let sinceShot = 1

  return ({ hammerHand, bowArm }: Anatomy, battle: Pick<Battle, 'shockwaves' | 'arrows'>, barPosition: number, seconds: number) => {
    sinceSwing += seconds
    sinceShot += seconds
    for (const wave of battle.shockwaves) {
      if (wave.startsAtBar > barPosition || seenWaves.has(wave)) continue
      seenWaves.add(wave)
      sinceSwing = 0
    }
    for (const arrow of battle.arrows) {
      if (seenArrows.has(arrow)) continue
      seenArrows.add(arrow)
      sinceShot = 0
    }
    const swing = Math.max(0, 1 - sinceSwing / swingSeconds)
    const raise = Math.max(0, 1 - sinceShot / drawSeconds)
    hammerHand.rotation.set(0.3 + Math.sin(swing * Math.PI) * 1.7, 0, 0.35 - swing * 0.3)
    bowArm.rotation.set(0, 0.45 - raise * 0.45, -0.25 + raise * 0.25)
    bowArm.position.set(0.82 - raise * 0.2, 1.15 + raise * 0.45, 0.2 + raise * 0.5)
  }
}
