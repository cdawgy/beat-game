import { distanceBetween } from '../maths'
import type { Rescue } from './rescue'

export const blowsToOpen = 8

const blowReach = 6.5

export const casing: Rescue = {
  place: 'openGround',
  solidReach: 2.1,
  begin: () => ({ kind: 'casing', blowsLeft: blowsToOpen }),
  advance: ({ captive }) => captive.share === 1,
  whenAttacked: ({ captive, player, weapon, events }) => {
    const { task, cell, needs } = captive
    if (task.kind !== 'casing' || !task.blowsLeft || weapon !== needs || distanceBetween(player, cell.centre) > blowReach) return
    task.blowsLeft -= 1
    captive.share = 1 - task.blowsLeft / blowsToOpen
    if (!task.blowsLeft) events.wallBroken = { ...cell.wall }
  },
}
