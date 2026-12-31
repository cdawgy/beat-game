import type { Battle } from '../state'

export const isQuestOpen = ({ stage, quest }: Battle) => stage === 'travelling' && !quest.isComplete
