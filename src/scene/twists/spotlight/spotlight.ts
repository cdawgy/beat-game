import { Group } from 'three'
import { easeToward } from '../../../world/maths'
import { currentSettings } from '../../../profile/profile'
import type { BattleEvents } from '../../../world/state'
import { countingLampAt, isDark, isDimmed, isOver, landingsOf } from '../../../world/twists/spotlight/lights'
import { spotlightOf, type Light, type Place } from '../../../world/twists/spotlight/state'
import type { Frame, ReactiveLayer } from '../../frame'
import { createBeam, type Look } from './beam'
import { createClaps } from './claps'
import { createDots } from './dots'

const mostBeams = 3
const fadeRate = 2.5
const warningBars = 0.4
const furthestLaid = 60

export const createSpotlight = (): ReactiveLayer => {
  const beams = Array.from({ length: mostBeams }, createBeam)
  const dots = createDots()
  const claps = createClaps()
  const look: Look = { fade: 0, pulse: 0, flare: 0, promise: 0 }
  let shown: Light[] = []
  let ringed: Place | null | undefined
  let fade = 0
  let flare = 0

  return {
    group: new Group().add(...beams.map(({ group }) => group), ...dots.meshes, claps.mesh),
    react({ twist }: BattleEvents, frame: Frame) {
      if (!frame.battle.twist) return
      for (const { kind, position, value } of twist) {
        if (kind === 'clap' && position) claps.clap(position, value ?? 1)
        if (kind !== 'encore') continue
        flare = 1
        for (const light of spotlightOf(frame.battle).lights) claps.burst(light.position, 36, 1, light.radius * 1.6)
      }
    },
    update(frame: Frame) {
      const { battle, player, beatPulse, seconds } = frame
      if (!battle.twist) return
      const state = spotlightOf(battle)
      const isCalm = currentSettings().reducedMotion
      const isGone = isOver(battle, state) || isDark(state) || !state.lights.length
      if (state.lights.length) shown = state.lights
      fade = easeToward(fade, isGone ? 0 : 1, fadeRate, seconds)
      flare = easeToward(flare, 0, 2, seconds)
      const time = state.clock.time
      let isAboutToSwitch = false
      for (const { counts, isFalse } of shown) if (!counts && !isFalse) isAboutToSwitch = countingLampAt(time) !== countingLampAt(time + warningBars)
      look.fade = fade * (isDimmed(state) && !isDark(state) ? 0.55 : 1)
      look.pulse = isCalm ? 0 : beatPulse
      look.flare = flare
      look.promise = isAboutToSwitch ? 1 : 0
      for (let index = 0; index < mostBeams; index++) {
        const light = shown[index]
        if (light && Math.hypot(light.position.x - player.position.x, light.position.z - player.position.z) < furthestLaid) beams[index].show(light, look)
        else beams[index].hide()
      }
      const next = isOver(battle, state) ? null : state.next
      if (next !== ringed) {
        ringed = next
        dots.draw(next ? landingsOf(battle, state) : [])
      }
      dots.breathe(look.pulse)
      claps.update(frame)
    },
  }
}
