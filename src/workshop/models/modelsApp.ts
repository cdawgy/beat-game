import { buildCatalogue, type Catalogue } from '../catalogue/index'
import { ownPresetOf } from '../catalogue/lights'
import type { Entry } from '../catalogue/types'
import { element, isTyping } from '../shared/dom'
import { latestFailure, showError } from '../shared/errorBanner'
import { readStored, rememberAddress, store } from '../shared/store'
import { playOnDesk } from '../sound/desk'
import type { SoundDefinition } from '../sound/soundList'
import type { CameraPlace } from '../viewer/camera'
import { createViewer } from '../viewer/viewer'
import { createList } from './list'
import { createNotesPanel } from './notesPanel'
import { createSoundBar } from './soundBar'
import { createToolbar, defaultSettings } from './toolbar'
import { createSoundEffects } from '../../music/soundEffects'

let catalogue: Catalogue = buildCatalogue()
let replaceCatalogue: (next: Catalogue) => void = () => {}

export const startModels = (root: HTMLElement, isShown: () => boolean) => {
  const settings = readStored('settings', defaultSettings())
  let lightChoice = readStored('light', 'auto')
  let selected: Entry
  let shownModel: Entry

  const canvas = element('canvas', { 'aria-label': 'Model view. Drag to orbit, scroll to zoom, right-drag to pan.' })
  const stats = element('p', { className: 'stats' })
  const caption = element('p', { className: 'caption' })
  const viewer = createViewer(canvas, settings, (text) => (stats.textContent = text), isShown)

  const soundsOf = (entry: Entry) => entry.soundIds.flatMap((id) => catalogue.sounds.find((sound) => sound.id === id) ?? [])
  const play = (sound: SoundDefinition) => playOnDesk(createSoundEffects, sound).catch((error: Error) => showError(`The sound could not play: ${error.message}`))

  const applyLight = () => {
    const own = ownPresetOf(catalogue.presets, shownModel.realm, shownModel.kind === 'boss')
    const preset = catalogue.presets.find((each) => each.id === lightChoice) ?? own
    viewer.setLight(preset.atmosphere, preset.tempo)
  }

  const notes = createNotesPanel(
    () => list.render(),
    () => notes.show(selected),
  )
  const list = createList(
    (entry) => select(entry, 'frame'),
    (entry) => notes.openCount(entry.id),
  )
  const soundBar = createSoundBar(play, (sound) => {
    notes.show({ id: `sound.${sound.id}`, name: selected.kind === 'sound' ? sound.name : `${sound.name} (heard on ${selected.name})`, kind: 'sound', sourceFile: sound.sourceFile }, selected.kind !== 'sound')
    notes.write()
  })
  const toolbar = createToolbar(
    settings,
    () => viewer.refreshToggles(),
    (id) => {
      lightChoice = id
      store('light', id)
      applyLight()
    },
    () => viewer.reframe(),
  )

  const select = (entry: Entry, camera: 'frame' | 'keep' | CameraPlace) => {
    selected = entry
    store('entry', entry.id)
    rememberAddress('entry', entry.id)
    list.select(entry.id)
    notes.show(entry)
    soundBar.show(soundsOf(entry))
    toolbar.setEntry(entry)
    caption.textContent = entry.make ? '' : `${entry.name} is a sound. Press space or its button to play it.`
    if (!entry.make) return
    shownModel = entry
    applyLight()
    viewer.show(entry, camera)
    store('model', entry.id)
  }

  const entryCalled = (id: string | null) => catalogue.entries.find((entry) => entry.id === id)

  const load = () => {
    const wanted = entryCalled(new URLSearchParams(location.search).get('entry')) ?? entryCalled(readStored('entry', '')) ?? catalogue.entries[0]
    const model = wanted.make ? wanted : (entryCalled(readStored('model', '')) ?? catalogue.entries[0])
    const saved = readStored<CameraPlace | null>('camera', null)
    const camera = saved && readStored('model', '') === model.id ? saved : 'frame'
    toolbar.setPresets(catalogue.presets, lightChoice)
    list.setEntries(catalogue.entries)
    select(model, camera)
    if (wanted !== model) select(wanted, 'keep')
    list.reveal()
  }

  replaceCatalogue = (next) => {
    const isSameModel = (entry: Entry) => entry.id === shownModel.id
    const wasSelected = selected.id
    catalogue = next
    toolbar.setPresets(catalogue.presets, lightChoice)
    list.setEntries(catalogue.entries)
    const model = catalogue.entries.find(isSameModel)
    if (model) select(model, 'keep')
    const entry = entryCalled(wasSelected)
    if (entry && entry !== model) select(entry, 'keep')
  }

  root.append(list.panel, element('section', { className: 'stage' }, [toolbar.bar, element('div', { className: 'canvas-holder' }, [canvas, caption, stats]), soundBar.bar]), notes.panel)

  addEventListener('keydown', (event) => {
    if (!isShown()) return
    const isSearch = event.target instanceof HTMLInputElement && event.target.type === 'search'
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && (isSearch || !isTyping(event.target))) {
      event.preventDefault()
      list.step(event.key === 'ArrowDown' ? 1 : -1)
    }
    const isOnControl = event.target instanceof HTMLInputElement || (event.target instanceof HTMLButtonElement && !event.target.classList.contains('row'))
    if (event.code === 'Space' && !isTyping(event.target) && !isOnControl) {
      event.preventDefault()
      soundBar.playFirst()
    }
  })

  load()
}

import.meta.hot?.accept('../catalogue/index', (next) => {
  if (!next) return showError(`A changed file has an error. The last good version is still shown.\n\n${latestFailure()}`)
  try {
    replaceCatalogue((next as unknown as typeof import('../catalogue/index')).buildCatalogue())
  } catch (error) {
    showError(`The change could not be shown, so the last good version is still here.\n\n${(error as Error).message}`)
  }
})
