import { addMix, readMixes, type Mix } from '../shared/api'
import { button, element } from '../shared/dom'
import { showError } from '../shared/errorBanner'
import type { Track } from './contract'

type Source = { track: () => Track; values: () => Record<string, number>; load: (mix: Mix) => void; reset: () => void }

export const createMixes = ({ track, values, load, reset }: Source) => {
  const note = element('textarea', { rows: 2, placeholder: 'What do you think of this mix?', 'aria-label': 'Note for this mix' })
  const saved = element('ul', { className: 'history' })
  const status = element('span', { className: 'status', role: 'status' })

  const rowOf = (mix: Mix) =>
    element('li', {}, [
      element('p', { textContent: `${mix.title}: ${mix.note || 'No note'}` }),
      element('footer', {}, [element('time', { textContent: new Date(mix.createdAt).toLocaleString() }), button('Load this mix', () => load(mix), 'small')]),
    ])

  const render = async (request: Promise<Mix[]>) => {
    try {
      const mixes = await request
      saved.replaceChildren(...(mixes.length ? mixes.reverse().map(rowOf) : [element('li', { className: 'empty', textContent: 'No saved mixes yet.' })]))
      return true
    } catch (error) {
      showError((error as Error).message)
      return false
    }
  }

  const save = async () => {
    const { id, title } = track()
    if (!(await render(addMix({ trackId: id, title, note: note.value.trim(), values: values() })))) return
    note.value = ''
    status.textContent = 'Saved to workshop/mixes.json'
  }

  const copy = async () => {
    const text = JSON.stringify({ trackId: track().id, values: values() }, null, 2)
    await navigator.clipboard.writeText(text).then(
      () => (status.textContent = 'Settings copied'),
      () => showError(`Copying was blocked. The settings are:\n\n${text}`),
    )
  }

  import.meta.hot?.on('workshop:mixes', () => render(readMixes()))
  render(readMixes())

  return element('div', { className: 'mixes' }, [
    element('div', { className: 'row-of-buttons' }, [button('Reset all', reset), button('Copy settings', copy), status]),
    note,
    button('Save this mix with the note', save, 'primary'),
    saved,
  ])
}
