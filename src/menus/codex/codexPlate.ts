import { showItem, portraitOf } from '../../scene/items/itemShowcase'
import { currentSettings } from '../../profile/profile'
import { create, createCanvas, createPicture } from '../elements'
import { itemSpecimen, snapshotOf, spin } from '../turntable'
import { isFound, type CodexEntry } from './codexEntries'
import { colourOf, nameOf } from './codexText'

export const thumbnailOf = (entry: CodexEntry) =>
  isFound(entry)
    ? createPicture(portraitOf(entry.id, entry.isEvolved))
    : createPicture(snapshotOf(`item.${entry.key}`, () => itemSpecimen(entry.id, entry.isEvolved)), 'm-silhouette')

export const createPlate = () => {
  const frame = create('div', 'm-plate window glazed')
  let release = () => {}

  const clear = () => {
    release()
    release = () => {}
    frame.replaceChildren()
  }

  const present = (entry: CodexEntry) => {
    clear()
    const isKnown = isFound(entry)
    const canvas = createCanvas(isKnown ? nameOf(entry) : 'An unknown shape', isKnown ? 'm-model' : 'm-model m-silhouette')
    frame.append(canvas)
    frame.style.setProperty('--item-colour', colourOf(entry))
    frame.classList.toggle('unlit', !isKnown)
    frame.classList.toggle('golden', isKnown && entry.isEvolved)
    release = isKnown && !currentSettings().reducedMotion
      ? showItem(canvas, entry.id, entry.isEvolved)
      : spin(canvas, itemSpecimen(entry.id, entry.isEvolved))
  }

  return { element: frame, present, clear }
}
