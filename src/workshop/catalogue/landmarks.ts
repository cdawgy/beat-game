import { createBeacons } from '../../scene/quest/beacons'
import { createDrums } from '../../scene/quest/drums'
import type { QuestPiece } from '../../scene/quest/questPiece'
import { createWisp } from '../../scene/quest/wisp'
import { createPropMaterials, type PropMaterials } from '../../scene/world/instances'
import { createPortal } from '../../scene/world/portal'
import { createShrines } from '../../scene/world/shrines'
import { looks } from '../../scene/looks'
import type { Theme } from '../../scene/world/themes'
import { everyLevel } from '../../world/levels'
import type { Quest, QuestKind } from '../../world/quest'
import type { RealmMap } from '../../world/realmMap'
import { terrainKinds } from '../../world/realmMap'
import { everyRealm, type Realm } from '../../world/realms'
import { emptyBattle, exhibitOf, frameOf } from './frames'
import { worldGroupOf } from './props'
import type { Entry, Exhibit } from './types'

const altarBehind = 1.6
const cellsAcross = 32
const chargeBars = 4
const drumOffsets = [{ x: -3.6, z: 0 }, { x: 0, z: -2.4 }, { x: 3.6, z: 0 }]
const farAway = { x: 400, z: 400 }

export const flatMap = (realm: Realm, changes: Partial<RealmMap> = {}) =>
  ({
    realm, realmIndex: 0, seed: 'WORKSHOP', radius: 32, cellSize: 2, cellsAcross,
    kinds: new Uint8Array(cellsAcross * cellsAcross).fill(terrainKinds.indexOf('ground')),
    heights: new Float32Array(cellsAcross * cellsAcross),
    start: { x: 0, z: 0 }, landmarks: [], shrines: [], obstacles: [],
    corridorEntrance: farAway, corridorWidth: 12, arena: { position: { x: 0, z: 0 }, radius: 27 }, arenaEntrance: { x: 0, z: 26 }, exit: { x: 0, z: 1.2 },
    ...changes,
  }) as RealmMap

const emptyQuest = (changes: Partial<Quest>) => ({ kind: 'thinTheHorde', stepsDone: 0, stepsNeeded: 3, progressInStep: 0, isComplete: false, beacons: [], wisp: null, drums: [], drumCall: null, ...changes }) as Quest

const realmBehindDoor = (realm: Realm) => everyLevel.flatMap(({ realms }) => realms.filter((_, index) => realms[index - 1] === realm))[0]

const createExitPortal = (theme: Theme, materials: PropMaterials, realm: Realm): Exhibit => {
  const portal = createPortal(flatMap(realm), realmBehindDoor(realm), theme, materials)
  const battle = emptyBattle({ stage: 'bossDefeated' })
  let isOpened = false
  return exhibitOf([portal.group], (tick) => {
    portal.update(frameOf({ ...tick, seconds: isOpened ? tick.seconds : 5 }, battle, realm))
    isOpened = true
  })
}

const createShrine = (theme: Theme, materials: PropMaterials, realm: Realm): Exhibit => {
  const shrines = createShrines(flatMap(realm, { shrines: [{ x: 0, z: altarBehind }] }), theme, materials)
  return exhibitOf([shrines.group], ({ beatPulse }) => shrines.update(beatPulse))
}

const showQuestPiece = (piece: QuestPiece, quest: Quest, realm: Realm, advance: (barPosition: number) => void): Exhibit => {
  const battle = emptyBattle({ quest })
  return exhibitOf([piece.group], (tick) => {
    advance(tick.barPosition)
    piece.update(frameOf(tick, battle, realm))
  })
}

const createBeacon = (_: Theme, materials: PropMaterials, realm: Realm) => {
  const beacon: Quest['beacons'][number] = { position: { x: 0, z: 0 }, radius: 6, charge: 0, isLit: false, isBurning: true }
  const quest = emptyQuest({ kind: 'lightTheBeacons', beacons: [beacon] })
  return showQuestPiece(createBeacons(flatMap(realm), quest.beacons, materials), quest, realm, (barPosition) => {
    const share = (barPosition % (chargeBars * 2)) / chargeBars
    Object.assign(beacon, { charge: Math.min(1, share), isLit: share >= 1 })
  })
}

const createWarDrums = (_: Theme, materials: PropMaterials, realm: Realm) => {
  const drums = drumOffsets.map((position, order) => ({ position, radius: 1.6, order, circle: 0, isGlowing: false, isSounded: false, secondsSinceStruck: 100 })) as Quest['drums']
  const quest = emptyQuest({ kind: 'soundTheWarDrums', drums })
  return showQuestPiece(createDrums(flatMap(realm), drums, materials), quest, realm, (barPosition) => {
    const beat = Math.floor(barPosition * 4) % 4
    drums.forEach((drum) => (drum.isGlowing = drum.order === beat))
  })
}

const createLostWisp = (_: Theme, materials: PropMaterials, realm: Realm) => {
  const wisp = { position: { x: 0, z: 0 }, health: 100, fullHealth: 100, isWaiting: false, restingPlaces: [], nextPlace: 0 } as Quest['wisp'] & object
  const quest = emptyQuest({ kind: 'guideTheWisp', wisp })
  return showQuestPiece(createWisp(flatMap(realm), wisp, materials), quest, realm, (barPosition) => {
    wisp.health = 60 + Math.cos(barPosition * 0.8) * 40
  })
}

type LandmarkKind = { id: string; name: string; file: string; radius: number; soundIds: string[]; quest?: QuestKind; create: (theme: Theme, materials: PropMaterials, realm: Realm) => Exhibit }

const landmarks: LandmarkKind[] = [
  { id: 'portal', name: 'Exit portal', file: 'world/portal', radius: 10, soundIds: ['world.gate'], create: createExitPortal },
  { id: 'shrine', name: 'Shrine', file: 'world/shrines', radius: 4.5, soundIds: ['pickup.potion'], create: createShrine },
  { id: 'beacon', name: 'Beacon', file: 'quest/beacons', radius: 8, soundIds: ['world.gate'], quest: 'lightTheBeacons', create: createBeacon },
  { id: 'wisp', name: 'Lost wisp', file: 'quest/wisp', radius: 4, soundIds: [], quest: 'guideTheWisp', create: createLostWisp },
  { id: 'drums', name: 'War drums', file: 'quest/drums', radius: 8, soundIds: ['world.gate'], quest: 'soundTheWarDrums', create: createWarDrums },
]

export const landmarkEntries = (): Entry[] =>
  everyRealm.flatMap((realm) =>
    landmarks
      .filter((landmark) => (landmark.quest ? landmark.quest === realm.quest.kind : landmark.id !== 'portal' || realmBehindDoor(realm)))
      .map(({ id, name, file, radius, soundIds, create }) => ({
        id: `${id}.${realm.id}`,
        name: `${name} (${realm.name})`,
        group: worldGroupOf(realm),
        kind: 'world',
        sourceFile: `src/scene/${file}.ts`,
        soundIds,
        states: [],
        realm,
        viewRadius: radius,
        make: () => create(looks[realm.id].theme, createPropMaterials(), realm),
      })),
  )
