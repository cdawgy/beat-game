import './menus.css'
import { currentProfile, currentSettings, onSettingsChange } from '../profile/profile'
import type { Settings } from '../profile/settings'
import { createBestiaryScreen } from './bestiary/bestiaryScreen'
import { createCodexScreen } from './codex/codexScreen'
import { createCreditsScreen } from './creditsScreen'
import { create } from './elements'
import { createGuideScreen } from './guide/guideScreen'
import { createHeroScreen } from './heroes/heroScreen'
import { createLevelScreen } from './levels/levelScreen'
import { createMainScreen } from './mainScreen'
import type { MenuScreen, Screen } from './screen'
import { createSettingsScreen } from './settingsScreen'
import { createShopScreen } from './shop/shopScreen'
import { listenForSounds } from './sounds'

export type { Screen } from './screen'

const stepsBeforeRun: Screen[] = ['heroes', 'levels']

export type MenuOptions = {
  onPlay: () => void
  onHeroChange?: () => void
  playHover?: () => void
  playSelect?: () => void
  onScreenChange?: (screen: Screen) => void
}

const focusWithin = (element: HTMLElement) =>
  (element.querySelector<HTMLElement>('[data-autofocus]') ?? element.querySelector<HTMLElement>('h2'))?.focus({ preventScroll: true })

export const createMenus = (host: HTMLElement, { onPlay, onHeroChange, playHover, playSelect, onScreenChange }: MenuOptions) => {
  const root = create('div', 'menus')
  root.hidden = true
  host.append(root)
  let current: Screen | null = null

  const show = (name: Screen) => {
    const previous = current
    if (previous) screens[previous].close()
    current = name
    root.hidden = false
    root.dataset.screen = name
    Object.values(screens).forEach((screen) => (screen.element.hidden = screen !== screens[name]))
    screens[name].element.scrollTop = 0
    screens[name].open()
    if (name === 'main') main.focusFrom(previous ?? 'main')
    else focusWithin(screens[name].element)
    onScreenChange?.(name)
  }

  const goToMain = () => show('main')
  const isNewcomer = () => !currentProfile().hasSeenGuide && !currentProfile().runs
  const stepAfter = (step: Screen | null) => {
    const next = stepsBeforeRun[step ? stepsBeforeRun.indexOf(step) + 1 : 0]
    if (next) show(next)
    else onPlay()
  }
  const stepBefore = (step: Screen) => show(stepsBeforeRun[stepsBeforeRun.indexOf(step) - 1] ?? 'main')
  const main = createMainScreen(() => stepAfter(null), show)
  const screens: Record<Screen, MenuScreen> = {
    main,
    guide: createGuideScreen({ onClose: goToMain, onFinish: () => stepAfter(null) }),
    heroes: createHeroScreen({ onBack: () => stepBefore('heroes'), onNext: () => stepAfter('heroes'), onHeroChange }),
    levels: createLevelScreen({ onBack: () => stepBefore('levels'), onBegin: () => stepAfter('levels') }),
    codex: createCodexScreen(goToMain),
    bestiary: createBestiaryScreen(goToMain),
    shop: createShopScreen(goToMain),
    settings: createSettingsScreen(goToMain),
    credits: createCreditsScreen(goToMain),
  }
  root.append(...Object.values(screens).map((screen) => screen.element))
  listenForSounds(root, playHover, playSelect)

  const applyComfort = ({ reducedMotion, flashStrength }: Settings) => {
    document.documentElement.classList.toggle('still', reducedMotion)
    document.documentElement.style.setProperty('--flash', String(flashStrength))
  }
  applyComfort(currentSettings())
  onSettingsChange(applyComfort)

  addEventListener('keydown', (event) => {
    if (!current || event.altKey || event.ctrlKey || event.metaKey) return
    const isHandled = screens[current].handleKey?.(event) ?? false
    if (!isHandled && event.key !== 'Escape') return
    event.preventDefault()
    if (!isHandled && current !== 'main') stepBefore(current)
  })

  return {
    openMain: () => show(isNewcomer() ? 'guide' : 'main'),
    reportFailure() {
      goToMain()
      main.reportFailure()
    },
    show,
    close() {
      if (current) screens[current].close()
      current = null
      root.hidden = true
      if (root.contains(document.activeElement)) (document.activeElement as HTMLElement).blur()
    },
  }
}
