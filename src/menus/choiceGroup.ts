import { create, createButton, wrappedStep } from './elements'

const stepOfKey: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1, KeyA: -1, KeyD: 1, KeyW: -1, KeyS: 1 }

type ChoiceGroup<Item> = { label: string; className: string; items: Item[]; fillCard: (item: Item) => (Node | string)[]; onChoose: (item: Item) => void }

export const createChoiceGroup = <Item>({ label, className, items, fillCard, onChoose }: ChoiceGroup<Item>) => {
  const element = create('div', className)
  element.setAttribute('role', 'radiogroup')
  element.setAttribute('aria-label', label)
  let chosen = 0

  const mark = (index: number) => {
    chosen = index
    ;[...element.children].forEach((card, other) => card.setAttribute('aria-checked', String(other === index)))
  }
  const showChosen = () => element.children[chosen].scrollIntoView({ block: 'nearest', inline: 'center' })
  const choose = (index: number) => {
    mark(index)
    onChoose(items[index])
  }

  return {
    element,
    fill(selected: Item) {
      element.replaceChildren(
        ...items.map((item, index) => {
          const card = createButton(`${className}-card glass glass-cut`, () => choose(index), ...fillCard(item))
          card.setAttribute('role', 'radio')
          return card
        }),
      )
      mark(Math.max(0, items.indexOf(selected)))
      if (chosen) showChosen()
    },
    handleKey(event: KeyboardEvent) {
      const step = stepOfKey[event.code]
      if (!step) return false
      choose(wrappedStep(chosen, step, items.length))
      showChosen()
      return true
    },
  }
}
