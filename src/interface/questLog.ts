import { describeQuest } from '../world/quests/questStory'
import type { Battle } from '../world/state'
import { createElement, elementById } from './elements'
import { fillBar, onChange, toShare, writeText } from './onChange'

const hasTouch = matchMedia('(pointer: coarse)').matches
const secondsOpen = hasTouch ? 3.5 : 6
const stepsInQuest = 3

const createStepBar = (bar: HTMLElement) => {
  const parts = Array.from({ length: stepsInQuest }, () => {
    const part = createElement('i')
    const light = createElement('b')
    part.append(light)
    return { part, showShare: fillBar(light), showDone: onChange((isDone: boolean) => part.classList.toggle('done', isDone)) }
  })
  bar.append(...parts.map(({ part }) => part))
  return (done: number, progressInStep: number) =>
    parts.forEach(({ showShare, showDone }, index) => {
      showDone(index < done)
      showShare(index < done ? 1 : index === done ? toShare(progressInStep) : 0)
    })
}

export const createQuestLog = () => {
  const log = elementById('quest-log')
  const stepBar = elementById('quest-steps')
  const showRealm = writeText(elementById('quest-realm'))
  const showStory = writeText(elementById('quest-story'))
  const showObjective = writeText(elementById('quest-objective'))
  const showTally = writeText(elementById('quest-tally'))
  const showHint = writeText(elementById('quest-hint'))
  const showSteps = createStepBar(stepBar)
  const showStepsPresence = onChange((isPresent: boolean) => (stepBar.hidden = !isPresent))
  const showHintAlways = onChange((isKept: boolean) => log.classList.toggle('keeps-hint', isKept))
  let rollsUpAt = Infinity

  const open = () => {
    log.dataset.state = 'open'
    rollsUpAt = performance.now() + secondsOpen * 1000
  }

  log.addEventListener('click', open)

  return {
    unroll() {
      log.dataset.state = 'closed'
      void log.offsetWidth
      open()
    },
    celebrate() {
      log.classList.remove('flourish')
      void log.offsetWidth
      log.classList.add('flourish')
      if (hasTouch) open()
    },
    show(battle: Battle) {
      const { realmName, story, objective, tally, hint, keepsHintInView = false } = describeQuest(battle)
      const isTravelling = battle.stage === 'travelling'
      showRealm(realmName)
      showStory(story)
      showObjective(objective)
      showTally(tally)
      showHint(hint)
      showHintAlways(keepsHintInView)
      showStepsPresence(isTravelling)
      showSteps(battle.quest.stepsDone, battle.quest.progressInStep)
      if (performance.now() < rollsUpAt) return
      rollsUpAt = Infinity
      log.dataset.state = 'tracker'
    },
  }
}
