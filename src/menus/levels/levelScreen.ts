import '../styles/beforeRun.css'
import { chooseLevel, chosenLevel, isLevelOpen } from '../../profile/roster'
import { everyLevel, type Level } from '../../world/levels'
import { createChoiceGroup } from '../choiceGroup'
import { create } from '../elements'
import { createForwardButton } from '../forwardButton'
import { createPage } from '../page'
import type { MenuScreen } from '../screen'
import { fillLevelCard } from './levelCard'

type LevelScreenOptions = { onBack: () => void; onBegin: () => void }

export const createLevelScreen = ({ onBack, onBegin }: LevelScreenOptions): MenuScreen => {
  const page = createPage('level-choice', 'Choose your level', onBack)
  const begin = createForwardButton('Begin', () => {
    begin.wait('Warming up')
    onBegin()
  })
  const choose = (level: Level) => {
    begin.allow(isLevelOpen(level))
    if (isLevelOpen(level)) chooseLevel(level)
  }
  const levels = createChoiceGroup({ label: 'Levels', className: 'm-level-choices', items: everyLevel, fillCard: fillLevelCard, onChoose: choose })
  page.body.append(create('div', 'm-level-hall', levels.element, begin.element))

  return {
    element: page.element,
    open() {
      begin.settle()
      begin.allow(true)
      levels.fill(chosenLevel())
    },
    close() {},
    handleKey: levels.handleKey,
  }
}
