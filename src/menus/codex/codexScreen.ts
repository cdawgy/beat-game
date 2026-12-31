import { create, createButton, createRune, wrappedStep } from '../elements'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { chapters, codexEntries, foundInCodex, isFound, type ChapterId } from './codexEntries'
import { createPlate, thumbnailOf } from './codexPlate'
import { colourOf, nameOf, writeEntry } from './codexText'
import { createPageTurn } from './pageTurn'

const stepOfKey: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, PageUp: -1, PageDown: 1 }

export const createCodexScreen = (onBack: () => void): MenuScreen => {
  const page = createPage('codex', 'The Codex', onBack)
  const plate = createPlate()
  const writing = create('div', 'm-writing')
  writing.setAttribute('aria-live', 'polite')
  const previous = createButton('m-turn m-turn-back glass glass-hex', () => turnBy(-1), '‹')
  const next = createButton('m-turn m-turn-next glass glass-hex', () => turnBy(1), '›')
  previous.setAttribute('aria-label', 'Previous page')
  next.setAttribute('aria-label', 'Next page')
  const book = create('div', 'm-book',
    create('div', 'm-left glass glass-arch', plate.element, previous, next),
    create('div', 'm-right glass glass-cut', writing),
  )
  const turn = createPageTurn(book)
  const ribbons = create('nav', 'm-ribbons')
  ribbons.setAttribute('aria-label', 'Chapters')
  const index = create('nav', 'm-index')
  index.setAttribute('aria-label', 'Pages in this chapter')
  const tally = create('p', 'm-tally')
  let open = 0

  const createRibbon = ({ id, title, rune }: (typeof chapters)[number]) => {
    const count = create('small', '')
    const ribbon = createButton('m-ribbon m-button', () => visit(codexEntries.find((entry) => entry.chapter === id)!.key), createRune(rune), title, count)
    const refresh = () => (count.textContent = foundInCodex(codexEntries.filter((entry) => entry.chapter === id)).join(' of '))
    return { id, element: ribbon, refresh }
  }
  const ribbonList = chapters.map(createRibbon)
  ribbons.append(...ribbonList.map((ribbon) => ribbon.element))

  const fillIndex = (chapter: ChapterId) => {
    index.replaceChildren(...codexEntries.filter((entry) => entry.chapter === chapter).map((entry) => {
      const thumb = createButton('m-thumb glass glass-hex glazed', () => visit(entry.key), thumbnailOf(entry))
      thumb.style.setProperty('--item-colour', colourOf(entry))
      thumb.classList.toggle('unlit', !isFound(entry))
      thumb.classList.toggle('golden', isFound(entry) && entry.isEvolved)
      thumb.setAttribute('aria-label', isFound(entry) ? nameOf(entry) : 'Unknown page')
      thumb.dataset.key = entry.key
      return thumb
    }))
    index.dataset.chapter = chapter
  }

  const markCurrent = () => {
    const entry = codexEntries[open]
    if (index.dataset.chapter !== entry.chapter) fillIndex(entry.chapter)
    ;[...index.children].forEach((thumb) => thumb.setAttribute('aria-current', String((thumb as HTMLElement).dataset.key === entry.key)))
    ribbonList.forEach((ribbon) => ribbon.element.setAttribute('aria-current', String(ribbon.id === entry.chapter)))
  }

  const fillSpread = () => {
    const entry = codexEntries[open]
    plate.present(entry)
    writing.replaceChildren(...writeEntry(entry, visit))
    writing.scrollTop = 0
  }

  const goTo = (target: number) => {
    if (target === open) return
    const direction = Math.sign(target - open)
    const wasInside = writing.contains(document.activeElement)
    open = target
    markCurrent()
    turn(direction, () => {
      fillSpread()
      if (wasInside) page.heading.focus({ preventScroll: true })
    })
  }

  const visit = (key: string) => goTo(codexEntries.findIndex((entry) => entry.key === key))
  const turnBy = (step: number) => goTo(wrappedStep(open, step, codexEntries.length))

  page.aside.append(tally)
  page.body.append(ribbons, book, index)

  return {
    element: page.element,
    open() {
      const [found, total] = foundInCodex()
      tally.replaceChildren(create('strong', '', `${found}`), ` of ${total} found`)
      ribbonList.forEach((ribbon) => ribbon.refresh())
      delete index.dataset.chapter
      markCurrent()
      fillSpread()
    },
    close() {
      turn(0, () => {})
      plate.clear()
    },
    handleKey(event) {
      const step = stepOfKey[event.code]
      if (!step) return false
      turnBy(step)
      return true
    },
  }
}
