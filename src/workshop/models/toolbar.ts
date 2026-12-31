import type { LightPreset } from '../catalogue/lights'
import type { Entry, StateName } from '../catalogue/types'
import { button, checkbox, element } from '../shared/dom'
import { store } from '../shared/store'
import type { Toggles, ViewerSettings } from '../viewer/viewer'

const toggleLabels: Record<keyof Toggles, string> = {
  autoTurn: 'Auto-turn', gameAngle: 'Game camera', animate: 'Animate on the beat', wireframe: 'Wireframe', bloom: 'Bloom', silhouette: 'Hero for scale',
}
const stateLabels: Record<StateName, string> = { moving: 'Moving', windingUp: 'Winding up', dashing: 'Dashing', attacking: 'Attacking', hit: 'Being hit', elite: 'Elite' }

export const defaultSettings = (): ViewerSettings => ({
  toggles: { autoTurn: false, gameAngle: false, animate: true, wireframe: false, bloom: true, silhouette: true },
  states: { moving: true, windingUp: false, dashing: false, attacking: false, hit: false, elite: false },
})

export const createToolbar = (settings: ViewerSettings, onToggle: () => void, onLight: (id: string) => void, onReframe: () => void) => {
  const changed = () => {
    store('settings', settings)
    onToggle()
  }
  const toggles = (Object.keys(toggleLabels) as (keyof Toggles)[]).map((key) =>
    checkbox(toggleLabels[key], settings.toggles[key], (isOn) => {
      settings.toggles[key] = isOn
      changed()
    }),
  )
  const light = element('select', { 'aria-label': 'Light' })
  light.onchange = () => onLight(light.value)
  const states = element('div', { className: 'states', role: 'group', 'aria-label': 'Model state' })
  const bar = element('div', { className: 'toolbar' }, [
    element('div', { className: 'toggles' }, [...toggles, element('label', { className: 'check' }, ['Light', light]), button('Fit view', onReframe, 'small')]),
    states,
  ])

  return {
    bar,
    setPresets(presets: LightPreset[], chosen: string) {
      light.replaceChildren(
        element('option', { value: 'auto', textContent: 'Its own realm' }),
        ...presets.map(({ id, name }) => element('option', { value: id, textContent: name })),
      )
      light.value = chosen
    },
    setEntry(entry: Entry) {
      states.replaceChildren(
        ...entry.states.map((name) =>
          checkbox(stateLabels[name], settings.states[name], (isOn) => {
            settings.states[name] = isOn
            changed()
          }),
        ),
      )
    },
  }
}
