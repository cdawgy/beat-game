import { currentProfile, currentSettings } from './profile/profile'
import { chosenHero } from './profile/roster'
import type { Screen } from './menus/createMenus'
import { createTitleScene } from './titleScene/createTitleScene'
import { firstHero, startingLoadoutOf } from './world/heroes'

const energy = 0.45
const fadeMilliseconds = 900

export const createMenuBackdrop = () => {
  const canvas = document.getElementById('title-stage') as HTMLCanvasElement
  const scene = createTitleScene(canvas, { isStill: () => currentSettings().reducedMotion, flashStrength: () => currentSettings().flashStrength })
  let isShown = false
  let hiding = 0

  const dressHero = () => {
    const chosen = chosenHero()
    const { hero = firstHero.id, loadout, evolved } = currentProfile().lastRun
    scene.dress(hero === chosen.id ? { hero, loadout, evolved } : { hero: chosen.id, loadout: startingLoadoutOf(chosen), evolved: [] })
  }

  addEventListener('resize', () => isShown && scene.resize())

  return {
    isShown: () => isShown,
    open() {
      clearTimeout(hiding)
      isShown = true
      canvas.hidden = false
      canvas.classList.remove('leaving')
      dressHero()
      scene.resize()
    },
    dressHero,
    lookAt: (screen: Screen) => scene.setFocus(screen),
    dive: scene.diveInto,
    leave() {
      isShown = false
      canvas.classList.add('leaving')
      hiding = window.setTimeout(() => (canvas.hidden = true), fadeMilliseconds)
    },
    render(elapsed: number, seconds: number, barPosition: number) {
      scene.render({ elapsed, seconds, barPosition, energy })
    },
  }
}
