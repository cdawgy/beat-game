import { ACESFilmicToneMapping, Color, DirectionalLight, Fog, HemisphereLight, PerspectiveCamera, Scene, Vector2, Vector3, WebGLRenderer } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { currentSettings } from '../profile/profile'
import { firstLevel } from '../world/levels'
import { mapBeforeAnyFall, sealedMapOf } from '../world/mapOf'
import { easeToward } from '../world/maths'
import type { Player } from '../world/player'
import { currentRealm } from '../world/progress'
import type { RealmMap } from '../world/realmMap'
import type { Battle, BattleEvents } from '../world/state'
import { cameraBack, cameraHeight, viewAngle, viewDistance } from './cameraView'
import { createCreatures } from './creatures/createCreatures'
import { createEffects } from './effects/createEffects'
import type { Frame } from './frame'
import { createHero } from './hero/createHero'
import { looks } from './looks'
import { createQuestPieces } from './quest/createQuestPieces'
import { groundHeight } from './terrain/ground'
import { showTerrain } from './terrain/showTerrain'
import { createTwistLayer } from './twists/twistLayer'
import type { Atmosphere } from './world/atmosphere'
import { createWorld } from './world/createWorld'
import { atmosphereAt } from './world/daybreak'

const nearestOffset = new Vector3(0, cameraHeight, cameraBack)
const lookAheadSeconds = 0.25
const cameraFollowRate = 4.5
const paletteShiftRate = 0.8
const atmosphereShiftRate = 1.2
const targetColour = new Color()

export type StageView = Omit<Frame, 'palette' | 'beatPulse'>

export const createStage = (canvas: HTMLCanvasElement) => {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.toneMapping = ACESFilmicToneMapping
  const scene = new Scene()
  const fog = new Fog('#000000', 40, 85)
  const skyLight = new HemisphereLight('#ffffff', '#000000', 1.5)
  const sun = new DirectionalLight('#ffffff', 2)
  sun.position.set(-10, 20, 8)
  scene.fog = fog
  scene.background = fog.color
  scene.add(skyLight, sun, sun.target)

  const cameraOffset = nearestOffset.clone()
  let extraDistance = 0

  const settleAtmosphere = ({ background, fogNear, fogFar, skyColour, groundColour, skyBrightness, sunColour, sunBrightness }: Atmosphere, share: number) => {
    fog.color.lerp(targetColour.set(background), share)
    fog.near += (fogNear + extraDistance - fog.near) * share
    fog.far += (fogFar + extraDistance - fog.far) * share
    skyLight.color.lerp(targetColour.set(skyColour), share)
    skyLight.groundColor.lerp(targetColour.set(groundColour), share)
    skyLight.intensity += (skyBrightness - skyLight.intensity) * share
    sun.color.lerp(targetColour.set(sunColour), share)
    sun.intensity += (sunBrightness - sun.intensity) * share
  }

  const world = createWorld()
  const creatures = createCreatures()
  const hero = createHero()
  const effects = createEffects()
  const questPieces = createQuestPieces()
  const twist = createTwistLayer()
  scene.add(world.group, creatures.group, hero.group, effects.group, questPieces.group, twist.group)

  const camera = new PerspectiveCamera(48, 1, 1, 140)
  const composer = new EffectComposer(renderer)
  const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.35, 0.5, 0.8)
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(bloom)
  composer.addPass(new OutputPass())

  const fitWindow = () => {
    camera.aspect = innerWidth / innerHeight
    camera.fov = viewAngle()
    cameraOffset.copy(nearestOffset).multiplyScalar(viewDistance())
    extraDistance = cameraOffset.length() - nearestOffset.length()
    camera.updateProjectionMatrix()
    const pixelRatio = Math.min(devicePixelRatio, 1.5)
    renderer.setPixelRatio(pixelRatio)
    composer.setPixelRatio(pixelRatio)
    renderer.setSize(innerWidth, innerHeight, false)
    composer.setSize(innerWidth, innerHeight)
  }
  addEventListener('resize', fitWindow)
  fitWindow()

  const palette = firstLevel.realms[0].palette.map((colour) => new Color(colour)) as Frame['palette']
  const focus = new Vector3()
  let shake = 0
  let lastFrame: Frame | undefined
  let shownMap: RealmMap | undefined
  let shownGround: RealmMap | undefined

  const followPlayer = (player: Player, elapsed: number, seconds: number) => {
    focus.x = easeToward(focus.x, player.position.x + player.velocity.x * lookAheadSeconds, cameraFollowRate, seconds)
    focus.y = easeToward(focus.y, groundHeight(player.position.x, player.position.z), cameraFollowRate, seconds)
    focus.z = easeToward(focus.z, player.position.z + player.velocity.z * lookAheadSeconds, cameraFollowRate, seconds)
    camera.position.copy(focus).add(cameraOffset)
    camera.lookAt(focus)
    shake = easeToward(shake, 0, 6, seconds)
    const { screenShake, reducedMotion } = currentSettings()
    const sway = reducedMotion ? 0 : shake * screenShake
    camera.position.x += Math.sin(elapsed * 71) * sway * 0.7
    camera.position.y += Math.sin(elapsed * 93) * sway * 0.5
  }

  const shiftPalette = (battle: Battle, seconds: number) => {
    const wanted = currentRealm(battle).palette
    palette.forEach((colour, index) => colour.lerp(targetColour.set(wanted[index]), 1 - Math.exp(-paletteShiftRate * seconds)))
  }

  const enterRealm = (battle: Battle, player: Player) => {
    const map = sealedMapOf(battle)
    const ground = mapBeforeAnyFall(battle)
    if (ground !== shownGround) showTerrain(ground)
    shownGround = ground
    if (map === shownMap) return
    shownMap = map
    settleAtmosphere(looks[map.realm.id].atmosphere.road, 1)
    focus.set(player.position.x, groundHeight(player.position.x, player.position.z), player.position.z)
  }

  return {
    react(events: BattleEvents) {
      if (events.damageTaken) shake = Math.max(shake, Math.min(1.2, 0.35 + events.damageTaken / 30))
      if (events.landed.some((strike) => strike.effect !== 'shot')) shake = Math.max(shake, 0.35)
      if (events.bossFell || events.bossArrived || events.bossesTurned.length) shake = 1.4
      if (events.blastAt) shake = Math.max(shake, 0.9)
      if (events.gateOpened) shake = Math.max(shake, 0.6)
      if (events.wallBroken) shake = Math.max(shake, 1)
      if (events.heroFreed) shake = 1.3
      if (events.heroNamed) shake = Math.max(shake, 0.7)
      if (events.groundFell !== null) shake = Math.max(shake, 0.4)
      if (events.groundCracked !== null || events.summitCracked !== null) shake = Math.max(shake, 0.3)
      if (!lastFrame) return
      hero.react(events, lastFrame)
      creatures.react(events, lastFrame)
      effects.react(events, lastFrame)
      questPieces.react(events, lastFrame)
      twist.react(events, lastFrame)
    },
    render(view: StageView) {
      const beatPulse = Math.exp(-((view.barPosition * 4) % 1) * 5) * currentSettings().flashStrength
      enterRealm(view.battle, view.player)
      settleAtmosphere(atmosphereAt(looks[currentRealm(view.battle).id], view.battle, view.barPosition), 1 - Math.exp(-atmosphereShiftRate * view.seconds))
      shiftPalette(view.battle, view.seconds)
      const frame: Frame = { ...view, palette, beatPulse }
      lastFrame = frame
      world.update(frame)
      creatures.update(frame)
      hero.update(frame)
      effects.update(frame)
      questPieces.update(frame)
      twist.update(frame)
      bloom.strength = 0.3 + view.intensity * 0.06 + beatPulse * 0.08
      followPlayer(view.player, view.elapsed, view.seconds)
      composer.render(view.seconds)
    },
  }
}
