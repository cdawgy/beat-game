import { button, element } from '../shared/dom'
import { readStored, store } from '../shared/store'
import type { Workbench } from './contract'

const quickBars = [0, 8, 16, 32, 64]

export const createTransport = (workbench: Workbench, trackId: () => string, onStarted: () => void, onError: (error: Error) => void) => {
  const bar = element('input', { type: 'number', min: '0', step: '1', value: String(readStored('bar', 0)), 'aria-label': 'Start at bar' })
  const sectionButtons = element('div', { className: 'row-of-buttons' })
  const found = new Map<string, number>()
  let isPlaying = false

  const play = (fromBar = Number(bar.value) || 0) => {
    isPlaying = true
    bar.value = String(Math.max(0, fromBar))
    store('bar', Number(bar.value))
    workbench.play(trackId(), Number(bar.value)).then(onStarted).catch(onError)
  }

  const stop = () => {
    isPlaying = false
    workbench.stop()
  }

  const nudge = (bars: number) => play(Math.max(0, Math.floor(workbench.barPosition()) + bars))

  return {
    play,
    stop,
    toggle: () => (isPlaying ? stop() : play()),
    isPlaying: () => isPlaying,
    forgetSections() {
      found.clear()
      sectionButtons.replaceChildren()
    },
    noticeSection() {
      const name = workbench.sectionName()
      if (!isPlaying || !name || found.has(name)) return
      found.set(name, Math.floor(workbench.barPosition()))
      sectionButtons.append(button(`${name} (bar ${found.get(name)})`, () => play(found.get(name)), 'small'))
    },
    panel: element('div', { className: 'transport' }, [
      element('div', { className: 'row-of-buttons' }, [
        button('Play', () => play(), 'primary'),
        button('Stop', stop),
        element('label', { className: 'check' }, ['From bar', bar]),
        button('Back 8', () => nudge(-8), 'small'),
        button('Forward 8', () => nudge(8), 'small'),
        ...quickBars.map((each) => button(`Bar ${each}`, () => play(each), 'small')),
      ]),
      sectionButtons,
    ]),
  }
}
