import { button, element } from '../shared/dom'
import type { SoundDefinition } from '../sound/soundList'

export const createSoundBar = (onPlay: (sound: SoundDefinition) => void, onNote: (sound: SoundDefinition) => void) => {
  const bar = element('div', { className: 'sounds' })
  let shown: SoundDefinition[] = []

  const pair = (sound: SoundDefinition) => {
    const note = button('Note', () => onNote(sound), 'note-button')
    note.setAttribute('aria-label', `Write a note about ${sound.name}`)
    return element('div', { className: 'sound' }, [button(sound.name, () => onPlay(sound), 'play'), note])
  }

  return {
    bar,
    show(sounds: SoundDefinition[]) {
      shown = sounds
      bar.replaceChildren(...(sounds.length ? sounds.map(pair) : [element('p', { className: 'empty', textContent: 'This model makes no sound of its own.' })]))
    },
    playFirst() {
      if (shown[0]) onPlay(shown[0])
    },
  }
}
