import { shownRealms } from '../../world/levels'
import { create, createButton, wrappedStep } from '../elements'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { creatureSpecimen, snapshotSoon } from '../turntable'
import { bestiaryEntries, foundInBestiary, slainCount, type BestiaryEntry } from './bestiaryEntries'
import { createFieldNotes } from './fieldNotes'

const stepOfKey: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 }

export const createBestiaryScreen = (onBack: () => void): MenuScreen => {
  const page = createPage('bestiary', 'Bestiary', onBack)
  const fieldNotes = createFieldNotes()
  const index = create('nav', 'm-hunt')
  index.setAttribute('aria-label', 'Creatures by realm')
  const tally = create('p', 'm-tally')
  let specimens: HTMLButtonElement[] = []
  let chosen = 0

  const choose = (position: number) => {
    chosen = position
    specimens.forEach((specimen, other) => specimen.setAttribute('aria-current', String(other === position)))
    fieldNotes.present(bestiaryEntries[position])
  }

  const createSpecimenButton = (entry: BestiaryEntry, position: number) => {
    const isKnown = slainCount(entry) > 0
    const picture = create('img', isKnown ? '' : 'm-silhouette')
    picture.alt = ''
    snapshotSoon(picture, `creature.${entry.key}`, () => creatureSpecimen(entry.creature))
    const button = createButton(entry.isBoss ? 'm-quarry m-boss' : 'm-quarry', () => {
      choose(position)
      fieldNotes.element.scrollIntoView({ block: 'nearest' })
    }, create('span', 'm-medal glass glass-hex', picture), create('span', '', isKnown ? entry.name : '???'))
    return button
  }

  const fillIndex = () => {
    specimens = bestiaryEntries.map(createSpecimenButton)
    index.replaceChildren(...shownRealms.map((realm) => {
      const own = bestiaryEntries.flatMap((entry, position) => (entry.realm === realm ? [specimens[position]] : []))
      const heading = create('h4', '', realm.name)
      const section = create('section', 'm-realm glazed', heading, create('div', 'm-quarries', ...own))
      section.style.setProperty('--item-colour', realm.palette[0])
      return section
    }))
  }

  page.aside.append(tally)
  page.body.append(create('div', 'm-journal', create('div', 'm-hunt-pane glass glass-cut', index), fieldNotes.element))

  return {
    element: page.element,
    open() {
      const [found, total] = foundInBestiary()
      tally.replaceChildren(create('strong', '', `${found}`), ` of ${total} hunted`)
      fillIndex()
      choose(chosen)
    },
    close: fieldNotes.clear,
    handleKey(event) {
      const step = stepOfKey[event.code]
      if (!step) return false
      const wasOnList = index.contains(document.activeElement)
      choose(wrappedStep(chosen, step, bestiaryEntries.length))
      specimens[chosen].scrollIntoView({ block: 'nearest' })
      if (wasOnList) specimens[chosen].focus({ focusVisible: true })
      return true
    },
  }
}
