import { changeSettings, currentSettings, resetProgress } from '../profile/profile'
import type { Settings } from '../profile/settings'
import { create, createButton, createRune } from './elements'
import { createPage } from './page'
import type { MenuScreen } from './screen'

type LevelSetting = { [Key in keyof Settings]: Settings[Key] extends number ? Key : never }[keyof Settings]
type SwitchSetting = { [Key in keyof Settings]: Settings[Key] extends boolean ? Key : never }[keyof Settings]

const volumes: [LevelSetting, string][] = [['masterVolume', 'Master'], ['musicVolume', 'Music'], ['weaponVolume', 'Weapons'], ['effectsVolume', 'Effects']]
const intensities: [LevelSetting, string][] = [['screenShake', 'Screen shake'], ['flashStrength', 'Flash strength']]
const switches: [SwitchSetting, string, string][] = [
  ['reducedMotion', 'Reduced motion', 'Calmer camera, menus and lights.'],
  ['showTimer', 'Show timer', 'The run clock at the top of the screen.'],
]

const createLevelRow = ([key, label]: [LevelSetting, string]) => {
  const slider = create('input', 'm-slider')
  Object.assign(slider, { type: 'range', min: '0', max: '100', step: '5', id: `m-${key}` })
  const readout = create('output', 'm-readout')
  const name = create('label', 'm-setting-name', label)
  name.htmlFor = slider.id
  const present = (percent: number) => {
    readout.textContent = percent ? `${percent}%` : 'Off'
    slider.style.setProperty('--fill', `${percent}%`)
  }
  slider.addEventListener('input', () => {
    present(slider.valueAsNumber)
    changeSettings({ [key]: slider.valueAsNumber / 100 })
  })
  const refresh = () => {
    slider.value = String(Math.round(currentSettings()[key] * 100))
    present(slider.valueAsNumber)
  }
  return { row: create('div', 'm-setting', name, slider, readout), refresh }
}

const createSwitchRow = ([key, label, hint]: [SwitchSetting, string, string]) => {
  const toggle = createButton('m-switch glass glass-slant', () => {
    changeSettings({ [key]: !currentSettings()[key] })
    refresh()
  }, create('span', 'm-switch-knob'))
  toggle.setAttribute('role', 'switch')
  toggle.setAttribute('aria-label', label)
  const state = create('span', 'm-readout')
  const refresh = () => {
    toggle.setAttribute('aria-checked', String(currentSettings()[key]))
    state.textContent = currentSettings()[key] ? 'On' : 'Off'
  }
  return { row: create('div', 'm-setting', create('span', 'm-setting-name', label, create('small', '', hint)), toggle, state), refresh }
}

const createGroup = (title: string, rune: string, rows: { row: HTMLElement }[]) =>
  create('fieldset', 'm-tablet glass glass-cut', create('legend', '', createRune(rune), title), ...rows.map(({ row }) => row))

const createReset = (onErased: () => void) => {
  const status = create('p', 'm-reset-status')
  status.setAttribute('role', 'status')
  const ask = createButton('m-button m-danger', () => setAsking(true), 'Reset progress')
  const keep = createButton('m-button', () => setAsking(false), 'Keep my progress')
  const erase = createButton('m-button m-danger', () => {
    resetProgress()
    setAsking(false)
    status.textContent = 'Progress erased. A fresh road awaits.'
    onErased()
  }, 'Erase everything')
  const question = create('div', 'm-confirm glass glass-cut',
    create('p', '', 'Erase all gold, discoveries, kills and shop upgrades? This cannot be undone. Settings stay.'),
    create('div', 'm-confirm-buttons', keep, erase),
  )
  question.setAttribute('role', 'alertdialog')
  question.setAttribute('aria-label', 'Reset progress')
  const setAsking = (isAsking: boolean) => {
    question.hidden = !isAsking
    ask.hidden = isAsking
    status.textContent = ''
    ;(isAsking ? keep : ask).focus()
    if (isAsking) question.scrollIntoView({ block: 'nearest' })
  }
  const close = () => {
    question.hidden = true
    ask.hidden = false
    status.textContent = ''
  }
  close()
  return { element: create('div', 'm-reset', ask, question, status), close, isAsking: () => !question.hidden, cancel: () => setAsking(false) }
}

export const createSettingsScreen = (onBack: () => void): MenuScreen => {
  const page = createPage('settings', 'Settings', onBack)
  const volumeRows = volumes.map(createLevelRow)
  const comfortRows = [...intensities.map(createLevelRow), ...switches.map(createSwitchRow)]
  const refresh = () => [...volumeRows, ...comfortRows].forEach((row) => row.refresh())
  const reset = createReset(refresh)
  page.body.append(createGroup('Sound', 'ᛊ', volumeRows), createGroup('Sight', 'ᛞ', comfortRows), reset.element)

  return {
    element: page.element,
    open() {
      reset.close()
      refresh()
    },
    close: reset.close,
    handleKey(event) {
      if (event.key !== 'Escape' || !reset.isAsking()) return false
      reset.cancel()
      return true
    },
  }
}
