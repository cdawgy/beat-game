import { Group, Mesh, MeshBasicMaterial, PointLight, RingGeometry } from 'three'
import { firstHero, heroOf } from '../../world/heroes'
import { currentSettings } from '../../profile/profile'
import type { Battle, BattleEvents } from '../../world/state'
import type { Frame, ReactiveLayer } from '../frame'
import { drape } from '../terrain/drape'
import { groundHeight, hoverHeight } from '../terrain/ground'
import { createFigure } from './createFigure'
import { heightWhileFalling, heroFall } from './falling'
import { createHealthBar } from './healthBar'

const topSpeed = 12
const healGlowSeconds = 0.6

const createFlashRing = () => {
  const material = drape(new MeshBasicMaterial({ color: '#ffe9a8', transparent: true, opacity: 0, depthWrite: false }))
  const ring = new Mesh(new RingGeometry(0.82, 1, 40).rotateX(-Math.PI / 2), material)
  ring.position.y = 0.45
  ring.renderOrder = 12
  return ring
}

const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

export const createHero = (): ReactiveLayer => {
  const group = new Group()
  const turner = new Group()
  const lamp = new PointLight('#ffe2b0', 7, 11)
  lamp.position.set(0, 3.8, 1.2)
  const footRing = new Mesh(new RingGeometry(0.95, 1.12, 32).rotateX(-Math.PI / 2), drape(new MeshBasicMaterial({ color: '#fff4d6', transparent: true, opacity: 0.75, depthWrite: false })))
  footRing.position.y = 0.4
  footRing.renderOrder = 11
  const flashRing = createFlashRing()
  const healthBar = createHealthBar()
  const standing = new Group()
  const underfoot = new Group().add(footRing, flashRing)
  let figure = createFigure(firstHero.id)
  turner.add(figure.group)
  standing.add(turner, lamp, healthBar.group)
  group.add(standing, underfoot)

  let sinceHeal = 1
  let lastHealth = 0
  let shownBattle: Battle | undefined
  let shownLoadout: Battle['loadout'] | undefined
  let shownEvolved: Battle['evolved'] | undefined
  let stride = 0
  let lastFacing = 0
  let sinceFell = heroFall.seconds
  let fellFrom = { x: 0, z: 0 }

  const become = (hero: Battle['hero']) => {
    if (hero === figure.hero) return
    turner.remove(figure.group)
    figure.dispose()
    figure = createFigure(hero)
    turner.add(figure.group)
  }

  const refresh = (battle: Battle, isQuiet: boolean) => {
    figure.wearGear(battle, isQuiet)
    const rank = figure.rank()
    lamp.color.set(figure.body.lampAt(rank))
    lamp.intensity = 7 + rank * 0.4
    footRing.material.color.set(rank > 1 ? '#ffd96b' : '#fff4d6')
  }

  const standWhereFalling = (x: number, z: number, floor: number) => {
    const isDropping = sinceFell < heroFall.outOfViewAt
    const place = isDropping ? fellFrom : { x, z }
    const height = currentSettings().reducedMotion ? 0 : heightWhileFalling(sinceFell)
    standing.visible = isDropping || sinceFell >= heroFall.backInViewAt
    underfoot.visible = sinceFell >= heroFall.seconds
    standing.position.set(place.x, (isDropping ? hoverHeight(place.x, place.z) : floor) + height, place.z)
    const squash = Math.max(0, 1 - Math.abs(sinceFell - heroFall.seconds) / 0.12) * 0.22
    standing.scale.set(1 + squash, 1 - squash, 1 + squash)
  }

  return {
    group,
    react(events: BattleEvents) {
      if (!events.playerFell) return
      sinceFell = 0
      fellFrom = events.playerFell
    },
    update({ player, battle, barPosition, elapsed, seconds }: Frame) {
      const isNewRun = battle !== shownBattle
      if (isNewRun) {
        shownBattle = battle
        lastHealth = battle.health
        lastFacing = player.facing
        become(battle.hero)
        sinceFell = heroFall.seconds + 1
      }
      sinceFell += seconds
      if (isNewRun || battle.loadout !== shownLoadout || battle.evolved !== shownEvolved) {
        shownLoadout = battle.loadout
        shownEvolved = battle.evolved
        refresh(battle, isNewRun)
      }

      const speed = Math.hypot(player.velocity.x, player.velocity.z)
      const { x, z } = player.position
      stride += speed * seconds * 1.1
      const turning = seconds ? turnBetween(lastFacing, player.facing) / seconds : 0
      lastFacing = player.facing
      standWhereFalling(x, z, heroOf(battle).hoverSeconds === null ? groundHeight(x, z) : hoverHeight(x, z))
      underfoot.position.set(x, 0, z)
      turner.rotation.y = player.facing

      if (battle.health > lastHealth) sinceHeal = 0
      lastHealth = battle.health
      sinceHeal += seconds
      const mood = {
        hurt: battle.secondsSinceHurt < 0.15 && battle.health < battle.fullHealth ? 1 : 0,
        heal: Math.max(0, 1 - sinceHeal / healGlowSeconds),
      }
      figure.strikeOut(battle, barPosition, seconds)
      figure.move({ effort: Math.min(1, speed / topSpeed), stride, turning, nod: Math.exp(-((barPosition * 4) % 1) * 5), elapsed, seconds, gust: 0 }, player.facing, mood)
      const sinceFlash = figure.secondsSinceNewGear()
      flashRing.material.opacity = Math.max(0, 0.6 - sinceFlash * 1.2)
      flashRing.scale.setScalar(1 + Math.min(0.5, sinceFlash) * 5)
      healthBar.update(battle.health, battle.fullHealth, seconds)
    },
  }
}
