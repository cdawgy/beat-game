import { button, element } from '../shared/dom'
import { readStored, store } from '../shared/store'
import type { Control, Workbench } from './contract'

export const createSliders = (workbench: Workbench, trackId: () => string) => {
  const readDefaults = (): Record<string, number> => Object.fromEntries(workbench.controls.map((control) => [control.id, control.value]))
  const changesByTrack: Record<string, Record<string, number>> = readStored('mixesByTrack', {})
  let defaults = readDefaults()
  const values = { ...defaults }
  const painters = new Map<string, () => void>()

  const remember = (track: string, changes: Record<string, number>) => {
    changesByTrack[track] = changes
    store('mixesByTrack', changesByTrack)
  }

  const set = (id: string, value: number) => {
    values[id] = value
    workbench.setControl(id, value)
    painters.get(id)?.()
    remember(trackId(), Object.fromEntries(Object.entries(values).filter(([key, each]) => each !== defaults[key])))
  }

  const rowOf = ({ id, label, minimum, maximum, step }: Control) => {
    const slider = element('input', { type: 'range', 'aria-label': label })
    Object.assign(slider, { min: String(minimum), max: String(maximum), step: String(step) })
    const shown = element('output')
    const reset = button('Reset', () => set(id, defaults[id]), 'small')
    reset.setAttribute('aria-label', `Reset ${label}`)
    slider.oninput = () => set(id, Number(slider.value))
    const row = element('div', { className: 'slider' }, [element('span', { textContent: label }), slider, shown, reset])
    painters.set(id, () => {
      slider.value = String(values[id])
      shown.textContent = String(Math.round(values[id] * 1000) / 1000)
      row.classList.toggle('changed', values[id] !== defaults[id])
    })
    return row
  }

  const groups = [...new Set(workbench.controls.map((control) => control.group))]
  const panel = element(
    'div',
    { className: 'sliders' },
    groups.map((group) => element('fieldset', {}, [element('legend', { textContent: group }), ...workbench.controls.filter((control) => control.group === group).map(rowOf)])),
  )
  const apply = (next: Record<string, number>) => workbench.controls.forEach(({ id }) => set(id, next[id] ?? defaults[id]))
  const adopt = () => {
    defaults = readDefaults()
    const changes = changesByTrack[trackId()] ?? {}
    Object.assign(values, defaults)
    apply(changes)
  }
  adopt()

  return { panel, apply, adopt, remember, values: () => ({ ...values }) }
}
