import { aidIds, type AidId } from '../world/runAids'
import type { Battle } from '../world/state'
import { createElement } from './elements'

const words: Record<AidId, { name: string; effect: string; key: string }> = {
  reroll: { name: 'Reroll', effect: 'New cards', key: 'R' },
  skip: { name: 'Skip', effect: 'No card, a little XP', key: 'X' },
  banish: { name: 'Banish', effect: 'Never see a card again', key: 'B' },
}

const createButton = (aid: AidId, onPress: (aid: AidId) => void) => {
  const { name, effect, key } = words[aid]
  const button = createElement('button', `run-aid glass glass-long ${aid}`)
  button.type = 'button'
  const left = createElement('span', 'uses-left')
  button.append(createElement('strong', '', name), createElement('small', '', effect), left, createElement('kbd', '', key))
  button.addEventListener('click', () => onPress(aid))
  return { aid, button, left }
}

export const createRunAidButtons = (container: HTMLElement, onPress: (aid: AidId) => void) => {
  const buttons = aidIds.map((aid) => createButton(aid, onPress))
  container.append(...buttons.map(({ button }) => button))

  return {
    usable: () => buttons.filter(({ button }) => !button.hidden && button.getAttribute('aria-disabled') !== 'true').map(({ button }) => button),
    aidOfKey: ({ key, ctrlKey, metaKey, altKey }: KeyboardEvent) => (ctrlKey || metaKey || altKey ? undefined : aidIds.find((aid) => words[aid].key === key.toUpperCase())),
    show(battle: Battle, canUse: (aid: AidId) => boolean, isBanishing: boolean) {
      container.hidden = aidIds.every((aid) => !battle.aids.uses[aid])
      for (const { aid, button, left } of buttons) {
        const count = battle.aidsLeft[aid]
        button.hidden = !battle.aids.uses[aid]
        button.setAttribute('aria-disabled', String(!canUse(aid)))
        button.setAttribute('aria-label', `${words[aid].name}: ${words[aid].effect}. ${count} left`)
        left.textContent = `${count} left`
      }
      const banish = buttons.find(({ aid }) => aid === 'banish')!.button
      banish.setAttribute('aria-pressed', String(isBanishing))
    },
  }
}
