import { currentProfile, recordOf, type Profile } from '../profile/profile'
import { chosenLevel } from '../profile/roster'
import type { Level } from '../world/levels'
import { foundInCodex } from './codex/codexEntries'
import { foundInBestiary } from './bestiary/bestiaryEntries'
import { create, createButton, wrappedStep } from './elements'
import type { MenuScreen, Screen } from './screen'

const hasTouch = matchMedia('(pointer: coarse)').matches
const stepOfKey: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, KeyW: -1, KeyS: 1 }

export const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

const describeBestRun = (profile: Profile, { id, realms }: Level) => {
  const { wins, furthestRealm, longestRunSeconds, fastestWinSeconds } = recordOf(profile, id)
  if (!profile.runs) return `No runs yet. The road starts on ${realms[0].name.replace(/^The /, 'the ')}.`
  if (wins && fastestWinSeconds !== null) return `${realms.at(-1)!.bossName.replace(/^The /, '')} slain ${wins === 1 ? 'once' : `${wins} times`}. Fastest win ${formatTime(fastestWinSeconds)}.`
  return `Best run: reached ${realms[furthestRealm].name}, lasted ${formatTime(longestRunSeconds)}.`
}

const createEntry = (label: string, onPress: () => void) => {
  const note = create('span', 'm-entry-note')
  const button = createButton('m-entry', onPress, create('span', 'm-entry-label', label), note)
  return { button, note }
}

export const createMainScreen = (onPlay: () => void, show: (screen: Screen) => void) => {
  const play = createButton('m-entry m-play', onPlay, create('span', 'm-entry-label', 'Play'))
  const codex = createEntry('Codex', () => show('codex'))
  const bestiary = createEntry('Bestiary', () => show('bestiary'))
  const shop = createEntry('Shop', () => show('shop'))
  const settings = createEntry('Settings', () => show('settings'))
  const guide = createButton('m-credit', () => show('guide'), 'How to play')
  const credits = createButton('m-credit', () => show('credits'), 'Credits and licences')
  const buttons = [play, codex.button, bestiary.button, shop.button, settings.button, guide, credits]
  const bestRun = create('p', 'm-best-run')
  const heading = create('h1', 'm-title', 'Beatwalker')
  heading.id = 'm-main-title'

  const element = create('section', 'm-screen m-main',
    create('div', 'm-main-column',
      heading,
      create('nav', 'm-entries', play, codex.button, bestiary.button, shop.button, settings.button),
      bestRun,
      ...(hasTouch ? [create('p', 'm-controls', 'Put a thumb anywhere and steer. Tap the bag to see your items.')] : []),
      create('div', 'm-footnotes', guide, credits),
    ),
  )
  element.setAttribute('aria-labelledby', heading.id)

  const moveFocus = (step: number) => {
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement)
    buttons[current < 0 ? 0 : wrappedStep(current, step, buttons.length)].focus({ focusVisible: true })
  }

  const screen: MenuScreen = {
    element,
    open() {
      const profile = currentProfile()
      codex.note.textContent = foundInCodex().join(' of ')
      bestiary.note.textContent = foundInBestiary().join(' of ')
      shop.note.textContent = `${profile.gold.toLocaleString('en')} gold`
      bestRun.textContent = describeBestRun(profile, chosenLevel())
    },
    close() {},
    handleKey(event) {
      const step = stepOfKey[event.code]
      if (!step) return false
      moveFocus(step)
      return true
    },
  }

  const focusFrom = (from: Screen) => {
    const origin = { main: play, guide, heroes: play, levels: play, codex: codex.button, bestiary: bestiary.button, shop: shop.button, settings: settings.button, credits }[from]
    origin.focus({ preventScroll: true })
  }

  const reportFailure = () => {
    bestRun.textContent = 'The music failed to start. Press Play to try again.'
  }

  return { ...screen, focusFrom, reportFailure }
}
