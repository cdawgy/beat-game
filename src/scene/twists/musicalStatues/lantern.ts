import { Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial, OctahedronGeometry, TorusGeometry } from 'three'
import type { Point } from '../../../world/maths'
import { currentRealm } from '../../../world/progress'
import { currentSettings } from '../../../profile/profile'
import { lanternLight, type CrownsState } from '../../../world/twists/musicalStatues/objectives/crowns'
import { rulesOfRealm } from '../../../world/twists/musicalStatues/realmRules'
import type { MusicalStatuesState } from '../../../world/twists/musicalStatues/state'
import type { Frame } from '../../frame'
import { createGroundRing } from '../../quest/groundRing'
import { createLightColumn } from '../../quest/lightColumn'
import { groundHeight } from '../../terrain/ground'

const hangsAt = 7
const crownHangsAt = 4.6
const headHeight = 2.7
const crownPoints = 5

const createCrown = () => {
  const gold = new MeshBasicMaterial({ color: '#ffb81f' })
  const shade = new MeshLambertMaterial({ color: '#e09a12', flatShading: true })
  const spikes = Array.from({ length: crownPoints }, (_, index) => {
    const angle = (index / crownPoints) * Math.PI * 2
    const spike = new Mesh(new OctahedronGeometry(0.24), gold)
    spike.scale.y = 1.9
    spike.position.set(Math.sin(angle) * 0.72, 0.5, Math.cos(angle) * 0.72)
    return spike
  })
  const crown = new Group().add(new Mesh(new CylinderGeometry(0.84, 0.72, 0.44, 10, 1, false), shade), new Mesh(new TorusGeometry(0.8, 0.1, 4, 10).rotateX(Math.PI / 2).translate(0, 0.22, 0), gold), ...spikes)
  crown.scale.setScalar(1.5)
  return crown
}

const createBody = () => {
  const glow = new MeshBasicMaterial({ color: '#ffd76a' })
  const frame = new MeshBasicMaterial({ color: '#8a6a2c' })
  const body = new Group().add(
    new Mesh(new CylinderGeometry(1.3, 1.3, 2.2, 6), glow),
    new Mesh(new CylinderGeometry(0.3, 1.7, 0.9, 6).translate(0, 1.5, 0), frame),
    new Mesh(new CylinderGeometry(1.7, 0.6, 0.5, 6).translate(0, -1.35, 0), frame),
    new Mesh(new TorusGeometry(0.6, 0.14, 4, 6).translate(0, 2.4, 0), frame),
  )
  body.position.y = hangsAt
  return { body, glow }
}

export const createLantern = () => {
  const { body, glow } = createBody()
  const crown = createCrown()
  const column = createLightColumn('#ffd76a', 1.6, 34)
  const post = new Group().add(body, column.mesh)
  const pool = createGroundRing('#ffd76a', 0, 0, lanternLight)
  const group = new Group().add(post, crown, pool.mesh)
  let shown: Point | null = null
  let fall = 0

  const songShare = ({ battle, barPosition }: Frame, { clock, isHushed }: MusicalStatuesState) => {
    const { songBars } = rulesOfRealm(currentRealm(battle))
    if (isHushed) return 1
    return clock.start === null || clock.time < 0 ? 0 : Math.min(1, (((barPosition - clock.start) % songBars) + songBars) % songBars / (songBars - 1))
  }

  return {
    group,
    update(frame: Frame, state: MusicalStatuesState, objective: CrownsState | null) {
      const lantern = objective?.lantern ?? null
      group.visible = Boolean(lantern)
      if (!lantern || !objective) return void (shown = null)
      const { battle, player, elapsed, beatPulse, barPosition } = frame
      const floor = groundHeight(lantern.x, lantern.z)
      if (lantern !== shown) {
        shown = lantern
        fall = 0
        post.position.set(lantern.x, floor, lantern.z)
        pool.mesh.position.set(lantern.x, 0.3, lantern.z)
        glow.color = new Color(currentRealm(battle).palette[0])
        pool.uniforms.colour.value.copy(glow.color)
      }
      const isCalm = currentSettings().reducedMotion
      body.rotation.y = isCalm ? 0 : elapsed * 0.6
      body.scale.setScalar(1 + (isCalm ? 0 : beatPulse * 0.08))
      column.shine(0.45 + beatPulse * 0.15, glow.color)
      pool.uniforms.filled.value = songShare(frame, state)
      pool.uniforms.brightness.value = (objective.isInLight ? 0.75 : 0.5) + beatPulse * 0.15
      fall = state.isHushed && objective.isInLight ? Math.min(1, Math.max(0, barPosition - state.hushStartBar)) : 0
      const { x, z } = player.position
      crown.position.set(lantern.x + (x - lantern.x) * Math.min(1, fall * 2), floor + crownHangsAt + (groundHeight(x, z) - floor + headHeight - crownHangsAt) * fall * fall, lantern.z + (z - lantern.z) * Math.min(1, fall * 2))
      crown.rotation.y = isCalm ? 0 : elapsed * 1.4
    },
  }
}
