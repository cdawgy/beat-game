import { create, createCanvas, createRune } from '../elements'
import { creatureSpecimen, spin } from '../turntable'
import { slainCount, type BestiaryEntry } from './bestiaryEntries'

const mostTallyMarks = 25
const marksPerBundle = 5

const createTally = (count: number) => {
  const shown = Math.min(count, mostTallyMarks)
  const bundles = Array.from({ length: Math.ceil(shown / marksPerBundle) }, (_, bundle) => {
    const marks = Math.min(marksPerBundle, shown - bundle * marksPerBundle)
    return create('span', marks === marksPerBundle ? 'm-bundle m-crossed' : 'm-bundle', ...Array.from({ length: Math.min(marks, 4) }, () => create('i', '')))
  })
  const tally = create('div', 'm-marks', ...bundles, ...(count > shown ? [create('span', 'm-more', 'and more')] : []))
  tally.setAttribute('aria-hidden', 'true')
  return tally
}

const knownNotes = (entry: BestiaryEntry, count: number) => [
  create('h3', 'm-name', entry.name),
  create('dl', 'm-facts',
    create('div', '', create('dt', '', 'Haunts'), create('dd', '', entry.realm.name)),
    create('div', '', create('dt', '', 'Kind'), create('dd', '', entry.role)),
  ),
  create('p', 'm-description', entry.attack),
  create('div', 'm-slain', create('p', '', create('strong', '', count.toLocaleString('en')), ' slain'), createTally(count)),
]

const unknownNotes = (entry: BestiaryEntry) => [
  create('h3', 'm-name', '???'),
  create('dl', 'm-facts', create('div', '', create('dt', '', 'Haunts'), create('dd', '', entry.realm.name))),
  create('p', 'm-description', 'Only a shadow so far. Slay one to learn what it is.'),
  create('div', 'm-scrawl', ...Array.from({ length: 4 }, () => create('i', ''))),
]

export const createFieldNotes = () => {
  const sketch = create('div', 'm-sketch window glazed')
  const stampPlace = create('div', 'm-stamp-place')
  const notes = create('div', 'm-notes')
  notes.setAttribute('aria-live', 'polite')
  const element = create('article', 'm-journal-page glass glass-arch', sketch, stampPlace, notes)
  let release = () => {}

  const clear = () => {
    release()
    release = () => {}
    sketch.replaceChildren()
  }

  const present = (entry: BestiaryEntry) => {
    clear()
    const count = slainCount(entry)
    const canvas = createCanvas(count ? entry.name : 'An unknown shape', count ? 'm-model' : 'm-model m-silhouette')
    const stamp = create('span', 'm-stamp glass glass-ribbon', createRune('ᛣ'), entry.isBoss ? 'Boss felled' : 'Hunted')
    stamp.hidden = !count
    sketch.style.setProperty('--item-colour', entry.realm.palette[0])
    sketch.classList.toggle('unlit', !count)
    sketch.replaceChildren(canvas)
    stampPlace.replaceChildren(stamp)
    release = spin(canvas, creatureSpecimen(entry.creature))
    notes.replaceChildren(...(count ? knownNotes(entry, count) : unknownNotes(entry)))
    element.classList.remove('m-fresh')
    void element.offsetWidth
    element.classList.add('m-fresh')
  }

  return { element, present, clear }
}
