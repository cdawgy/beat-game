import { Group } from 'three'
import { buildProp, gem, glow, rock } from '../scene/world/parts'
import { brokenArch, cryptWall, floatingCandles, pillar, sarcophagus, tallPillar } from '../scene/world/props/cryptProps'
import { spreadProp, standProp } from './meshes'

const mound = () =>
  buildProp([
    rock('#2c3438', [17, 3.4, 13], [0, -0.6, 0]),
    rock('#222a30', [8, 2.6, 7], [-12, -0.8, 4]),
    glow(gem('#38e8a0', [0.8, 2.6, 0.8], [0, 7.4, -1])),
    glow(gem('#38e8a0', [0.35, 1.1, 0.35], [2, 5.4, -0.5], [0, 0, -0.4])),
  ])

export const createRuinedCrypt = () =>
  new Group().add(
    standProp(mound(), 2),
    spreadProp(pillar(), [-9, -5, 5, 9].map((x, index) => ({ x, y: 2.2, z: index % 2 ? -3 : 2, size: 1.2, height: index === 2 ? 0.6 : 1.1 }))),
    spreadProp(tallPillar(), [{ x: -1.5, y: 2, z: -7, size: 1 }, { x: 7, y: 1.4, z: -6, size: 0.8, height: 0.7 }]),
    spreadProp(brokenArch(), [{ x: 0, y: 2.6, z: 3, size: 2 }]),
    spreadProp(cryptWall(), [{ x: -6, y: 2, z: -5, turn: 0.3, size: 1.2 }, { x: 11, y: 0.8, z: -1, turn: -0.5, size: 1.1 }]),
    spreadProp(sarcophagus(), [{ x: -3, y: 2.6, z: 7, turn: 0.6 }, { x: 6, y: 2, z: 7, turn: -0.3 }]),
    spreadProp(floatingCandles(), [{ x: -4, y: 2.5, z: 5 }, { x: 4, y: 2.5, z: 5 }, { x: 0, y: 4, z: -2, size: 1.4 }], 2.4),
  )
