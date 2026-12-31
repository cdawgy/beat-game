import { openWorkbench } from '../../music/workbench'
import { button, element, isTyping } from '../shared/dom'
import { showError } from '../shared/errorBanner'
import { readStored, store } from '../shared/store'
import type { Track, Workbench } from './contract'
import { createMeters } from './meters'
import { createMixes } from './mixes'
import { createSliders } from './sliders'
import { createTransport } from './transport'

const createTrackList = (tracks: Track[], selected: () => string, onSelect: (track: Track) => void) => {
  const rows = tracks.map((track) => {
    const row = button(track.title, () => onSelect(track), 'row')
    row.dataset.track = track.id
    row.append(element('span', { className: 'subgenre', textContent: track.subgenre }))
    return row
  })
  const panel = element('aside', { className: 'list' }, [element('div', { className: 'rows' })])
  const children = tracks.flatMap((track, index) =>
    track.realm === tracks[index - 1]?.realm ? [rows[index]] : [element('h2', { textContent: track.realm.name }), rows[index]],
  )
  panel.firstElementChild!.append(...children)
  const mark = () => rows.forEach((row) => row.setAttribute('aria-current', String(row.dataset.track === selected())))
  return { panel, mark, rows }
}

const createSoundButtons = (workbench: Workbench) => {
  const groups = [...new Set(workbench.soundButtons.map((sound) => sound.group))]
  return element(
    'div',
    { className: 'workbench-sounds' },
    groups.map((group) =>
      element('fieldset', {}, [
        element('legend', { textContent: group }),
        ...workbench.soundButtons.filter((sound) => sound.group === group).map((sound) => button(sound.label, () => workbench.playSound(sound.id), 'small')),
      ]),
    ),
  )
}

const build = (workbench: Workbench) => {
  let current = workbench.tracks.find((track) => track.id === readStored('track', '')) ?? workbench.tracks[0]
  const title = element('h2')

  const choose = (track: Track) => {
    const wasPlaying = transport.isPlaying()
    current = track
    store('track', track.id)
    title.textContent = `${track.title} (${track.subgenre})`
    list.mark()
    transport.forgetSections()
    if (wasPlaying) transport.play(0)
  }

  const step = (direction: number) => {
    const next = workbench.tracks[workbench.tracks.indexOf(current) + direction]
    if (!next) return
    choose(next)
    list.rows[workbench.tracks.indexOf(next)].focus()
  }

  const transport = createTransport(workbench, () => current.id, () => sliders.adopt(), (error) => showError(`The track could not play: ${error.message}`))
  const list = createTrackList(workbench.tracks, () => current.id, choose)
  const sliders = createSliders(workbench, () => current.id)
  const mixes = createMixes({
    track: () => current,
    values: sliders.values,
    reset: () => sliders.apply({}),
    load: (mix) => {
      sliders.remember(mix.trackId, mix.values)
      choose(workbench.tracks.find((track) => track.id === mix.trackId) ?? current)
      sliders.adopt()
    },
  })

  addEventListener('keydown', (event) => {
    if (isTyping(event.target)) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      step(event.key === 'ArrowDown' ? 1 : -1)
    }
    const isRow = !(event.target instanceof HTMLButtonElement) || event.target.classList.contains('row')
    if (event.code === 'Space' && isRow) {
      event.preventDefault()
      transport.toggle()
    }
  })

  choose(current)
  document.body.append(
    element('main', { className: 'tracks' }, [
      list.panel,
      element('section', { className: 'desk' }, [title, transport.panel, createMeters(workbench, transport.noticeSection), sliders.panel, createSoundButtons(workbench)]),
      element('aside', { className: 'notes' }, [element('h2', { textContent: 'Saved mixes' }), mixes]),
    ]),
  )
}

export const startTracks = () => {
  openWorkbench()
    .then(build)
    .catch((error: Error) => showError(`The track listener could not open: ${error.message}`))
}

import.meta.hot?.accept('../../music/workbench', () => location.reload())
