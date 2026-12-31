import { calm, createFigure } from '../../scene/hero/createFigure'
import type { Loadout } from '../../world/arsenal'
import type { HeroId } from '../../world/heroes'
import type { Specimen } from '../turntable'

const beatsPerSecond = 2
const longestStep = 0.05

export const heroSpecimen = (hero: HeroId, loadout: Loadout = {}): Specimen => {
  const figure = createFigure(hero)
  let last = 0
  const pose = (elapsed: number) => {
    const seconds = Math.min(longestStep, Math.max(0, elapsed - last))
    last = elapsed
    figure.move({ effort: 0, stride: 0, turning: 0, nod: elapsed ? Math.exp(-((elapsed * beatsPerSecond) % 1) * 5) * 0.6 : 0, elapsed, seconds, gust: 0.1 }, 0, calm)
  }
  figure.wearGear({ loadout, evolved: [] }, true)
  figure.strikeOut({ shockwaves: [], arrows: [] }, 0, 1)
  pose(0)
  return { object: figure.group, animate: pose, dispose: figure.dispose }
}
