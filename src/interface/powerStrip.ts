import { powerOutlines } from '../scene/effects/powerShapes'
import { powerIds, powers, secondsOfPower, type PowerId } from '../world/powers'
import type { Battle } from '../world/state'
import { createElement, elementById } from './elements'
import { fillBar, onChange, toShare, writeText } from './onChange'

const secondsBlastIsNamed = 1.8

const drawSymbol = (power: PowerId) => {
  const points = powerOutlines[power].map(([x, y]) => `${x},${-y}`).join(' ')
  return `<svg viewBox="-1.5 -1.5 3 3" aria-hidden="true"><polygon points="${points}"/></svg>`
}

const createBadge = (power: PowerId) => {
  const { name, effect, colour } = powers[power]
  const badge = createElement('div', 'power glass glass-slant')
  badge.style.setProperty('--power-colour', colour)
  badge.innerHTML = drawSymbol(power)
  const time = createElement('span', 'power-time')
  const drain = createElement('i')
  const drainTrack = createElement('span', 'power-drain')
  drainTrack.append(drain)
  badge.append(createElement('strong', '', name), createElement('small', '', effect), time, drainTrack)
  badge.hidden = true
  const showPresence = onChange((isPresent: boolean) => (badge.hidden = !isPresent))
  const showTime = writeText(time)
  const showDrain = fillBar(drain)
  return {
    badge,
    show(secondsLeft: number, share: number) {
      showPresence(share > 0)
      showTime(secondsLeft > 0 ? String(Math.ceil(secondsLeft)) : '')
      showDrain(toShare(share))
    },
  }
}

export const createPowerStrip = () => {
  const badges = powerIds.map((power) => ({ power, ...createBadge(power) }))
  let blastNamedUntil = 0
  elementById('powers').append(...badges.map(({ badge }) => badge))

  return {
    name(gained: PowerId[]) {
      if (gained.includes('blast')) blastNamedUntil = performance.now() + secondsBlastIsNamed * 1000
    },
    show(battle: Battle) {
      const { powersLeft } = battle
      for (const { power, show } of badges) {
        if (power === 'blast') show(0, performance.now() < blastNamedUntil ? 1 : 0)
        else show(powersLeft[power], powersLeft[power] / secondsOfPower(battle, power))
      }
    },
  }
}
