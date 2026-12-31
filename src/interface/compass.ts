import { cameraBack, cameraHeight, viewAngle, viewDistance } from '../scene/cameraView'
import type { Point } from '../world/maths'
import { questTargets, type QuestTarget } from '../world/quests/questTargets'
import type { Battle } from '../world/state'
import { createElement, elementById } from './elements'

type Spot = { left: number; top: number }

const mostMarkers = 3
const edgeInset = 34
const topInset = 96
const breathingRoom = 26
const visibleShare = 0.9
const millisecondsBetweenMeasures = 500
const arrow = '<svg viewBox="-12 -12 24 24"><path d="M10 0 L-6 -8 L-2.5 0 L-6 8 Z"/></svg>'

const cameraReach = Math.hypot(cameraHeight, cameraBack)
const depthPerUnitSouth = -cameraBack / cameraReach
const dropPerUnitSouth = cameraHeight / cameraReach

const viewSpread = () => Math.tan((viewAngle() / 360) * Math.PI)

const isOnScreen = (east: number, south: number) => {
  const depth = cameraReach * viewDistance() + south * depthPerUnitSouth
  if (depth < 3) return false
  const spread = viewSpread() * depth
  return Math.abs(east / (spread * (innerWidth / innerHeight))) < visibleShare && Math.abs((south * dropPerUnitSouth) / spread) < visibleShare
}

const edgeSpot = (east: number, down: number): Spot => {
  const middleX = innerWidth / 2
  const middleY = innerHeight / 2
  const reachY = middleY - (down < 0 ? topInset : edgeInset)
  const scale = Math.min((middleX - edgeInset) / Math.max(0.001, Math.abs(east)), reachY / Math.max(0.001, Math.abs(down)))
  return { left: middleX + east * scale, top: middleY + down * scale }
}

const stepClearOf = (spot: Spot, panels: DOMRect[]): Spot => {
  const covering = panels.find(({ left, right, top, bottom }) =>
    spot.left > left - breathingRoom && spot.left < right + breathingRoom && spot.top > top - breathingRoom && spot.top < bottom + breathingRoom)
  if (!covering) return spot
  const isInLowerHalf = spot.top > innerHeight / 2
  return { ...spot, top: isInLowerHalf ? covering.top - breathingRoom : covering.bottom + breathingRoom }
}

const createMarker = () => {
  const marker = createElement('div', 'marker')
  marker.innerHTML = arrow
  return marker
}

const aimMarker = (marker: HTMLElement, target: QuestTarget | undefined, player: Point, panels: DOMRect[]) => {
  const east = (target?.position.x ?? player.x) - player.x
  const south = (target?.position.z ?? player.z) - player.z
  const isShowing = target !== undefined && !isOnScreen(east, south)
  marker.classList.toggle('showing', isShowing)
  if (!isShowing) return
  marker.dataset.kind = target.kind
  const down = south * dropPerUnitSouth
  const { left, top } = stepClearOf(edgeSpot(east, down), panels)
  marker.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) rotate(${Math.atan2(down, east).toFixed(3)}rad)`
}

export const createCompass = () => {
  const markers = Array.from({ length: mostMarkers }, createMarker)
  const panelElements = [elementById('status'), elementById('clock'), elementById('quest-log'), elementById('belongings')]
  let panels: DOMRect[] = []
  let measuredAt = -Infinity
  elementById('compass').append(...markers)

  return {
    show(battle: Battle, player: Point) {
      if (performance.now() - measuredAt > millisecondsBetweenMeasures) {
        measuredAt = performance.now()
        panels = panelElements.map((panel) => panel.getBoundingClientRect())
      }
      const targets = questTargets(battle, player)
      markers.forEach((marker, index) => aimMarker(marker, targets[index], player, panels))
    },
  }
}
