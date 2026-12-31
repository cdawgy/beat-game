import { BufferAttribute, BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute, Vector3 } from 'three'
import { combine, type Triple } from '../../scene/creatures/parts'
import { block, eyes, limb, mirror, orb, rock, sheet, spike } from '../../scene/creatures/shapes'
import { boneNames, fingerLengths, foreWing, legShapes, neckBones, neckLength, sides, tailBones, tailLength, upperWing, wingRear, wingRoot, type LegKind } from './anatomy'
import { wingDirection } from './vectors'
import { glide } from './wingbeat'

const scale = '#8a3ad8'
const scaleDark = '#4c1f85'
const wingSkin = '#e04fc0'
const wingInner = '#ff7a3a'
const hornColour = '#f0dca0'
const fire = '#ff9a2a'
const whiteFire = '#ffd24a'

const boneIndex = (name: string) => boneNames.indexOf(name)

const bindTo = (geometry: BufferGeometry, bones: (vertex: number) => [string, string]) => {
  const count = geometry.getAttribute('position').count
  const indices: number[] = []
  const weights: number[] = []
  for (let vertex = 0; vertex < count; vertex++) {
    const [first, second] = bones(vertex)
    indices.push(boneIndex(first), boneIndex(second), 0, 0)
    weights.push(0.5, 0.5, 0, 0)
  }
  geometry.setAttribute('skinIndex', new Uint16BufferAttribute(indices, 4))
  geometry.setAttribute('skinWeight', new Float32BufferAttribute(weights, 4))
  return geometry
}

const onBone = (bone: string, parts: BufferGeometry[]) => bindTo(combine(parts), () => [bone, bone])

const trunk = () => [
  onBone('chest', [
    rock(1.45, scale, [0, 0.1, 0.35], [0.95, 0.98, 1.3]),
    rock(1.1, scaleDark, [0, 0.4, 1.35], [1.1, 1, 0.95]),
    rock(0.95, whiteFire, [0, -0.62, 0.7], [0.85, 0.75, 1.5], 1.2),
    orb(0.45, fire, [0, -0.1, 2.25], [1, 1.1, 0.7], 2.6),
    ...sides.flatMap((side) => [rock(0.72, scaleDark, mirror(side, [0.95, 0.85, 0.75]), [1, 1, 1.25]), block([0.1, 0.12, 1.2], fire, mirror(side, [1.36, 0.2, 0.2]), [0, 0, 0], 2.6)]),
    ...[1.2, 0.3].map((z) => spike([0, 1.2, z], [0, 2.5, z - 0.75], 0.32, hornColour, 1.2)),
  ]),
  onBone('hips', [
    rock(1.2, scale, [0, 0, -0.9], [0.92, 0.95, 1.35]),
    ...sides.map((side) => rock(0.72, scale, mirror(side, [0.8, -0.2, -1.3]), [0.9, 1.15, 1.2])),
    ...[-0.6, -1.5].map((z) => spike([0, 1, z], [0, 2.2, z - 0.75], 0.3, hornColour, 1.2)),
  ]),
]

const neck = () =>
  Array.from({ length: neckBones }, (_, index) => {
    const girth = 0.86 - index * 0.075
    return onBone(`neck${index}`, [
      rock(girth * 0.98, index % 2 ? scale : scaleDark, [0, 0, 0], [0.92, 1, 1]),
      limb([0, 0, -0.1], [0, 0, neckLength + 0.1], girth, girth - 0.07, scale),
      spike([0, girth * 0.7, 0.4], [0, girth + 0.75, -0.25], 0.24, hornColour, 1.2),
    ])
  })

const headParts = () => {
  const lift = -5.15
  const back = -3.95
  const at = (x: number, y: number, z: number): Triple => [x, y + lift, z + back]
  return [
    rock(0.92, scale, at(0, 5.25, 4.3), [1.02, 0.85, 1.1]),
    block([0.9, 0.4, 1.65], scale, at(0, 5.28, 5.5), [0.08, 0, 0]),
    ...eyes(whiteFire, 0.55, 5.6 + lift, 5 + back, 0.34, 3.8),
    spike(at(0, 5.55, 6), at(0, 6.2, 5.8), 0.18, hornColour, 1.2),
    ...sides.flatMap((side) => [
      limb(mirror(side, at(0.5, 5.8, 4)), mirror(side, at(1.05, 6.35, 2.7)), 0.32, 0.2, hornColour, 1.2),
      spike(mirror(side, at(1.05, 6.35, 2.7)), mirror(side, at(1.15, 7.05, 1.1)), 0.21, whiteFire, 1.5),
      spike(mirror(side, at(0.75, 5.2, 4)), mirror(side, at(1.75, 5.1, 2.7)), 0.24, hornColour, 1.2),
      spike(mirror(side, at(0.35, 5.15, 6.05)), mirror(side, at(0.4, 4.5, 6.2)), 0.11, '#ffffff', 1.4),
    ]),
  ]
}

const jawParts = () => [
  block([0.72, 0.22, 1.5], scaleDark, [0, -0.12, 0.8]),
  orb(0.32, fire, [0, 0.04, 0.62], [1, 0.45, 1.7], 2.8),
  spike([0, -0.15, 0.2], [0, -0.75, -0.35], 0.16, hornColour, 1.2),
  ...sides.map((side) => spike(mirror(side, [0.28, 0, 1.4]), mirror(side, [0.3, 0.42, 1.5]), 0.08, '#ffffff', 1.4)),
]

const tail = () => [
  ...Array.from({ length: tailBones }, (_, index) => {
    const girth = 0.84 * (1 - index / (tailBones + 1.2)) + 0.04
    const length = tailLength(index)
    const isTip = index === tailBones - 1
    return onBone(`tail${index}`, [
      rock(girth * 0.95, index % 2 ? scaleDark : scale, [0, 0, 0]),
      limb([0, 0, 0.1], [0, 0, -length - 0.08], girth, girth * 0.88, index > 4 ? scaleDark : scale),
      ...(isTip ? [spike([0, 0, -length + 0.2], [0, 0.05, -length - 1.9], 0.42, fire, 1.8)] : [spike([0, girth * 0.6, -0.3], [0, girth + 0.72 - index * 0.05, -1.05], 0.24, hornColour, 1.2)]),
    ])
  }),
  ...sides.map((side) => onBone(`tailFin${side}`, [sheet([[0, 0, 0.2], [side * 0.12, 0, -2.3], [side * 0.85, 0, -1.7], [side * 0.75, 0, -0.75], [0, 0, 0.2]], fire, 1.25)])),
]

const leg = (kind: LegKind, side: number) => {
  const { thigh, shin, foot, girth } = legShapes[kind]
  return [
    onBone(`${kind}Thigh${side}`, [rock(0.66 * girth, scale, [0, -0.25, 0], [0.8, 1.25, 1.1]), limb([0, 0, 0], [0, -thigh - 0.05, 0], 0.52 * girth, 0.32 * girth, scale)]),
    onBone(`${kind}Shin${side}`, [rock(0.36 * girth, scaleDark, [0, 0, 0]), limb([0, 0, 0], [0, -shin - 0.05, 0], 0.36 * girth, 0.21 * girth, scaleDark), spike([0, 0.05, 0.15], [0, 0.35, 0.75], 0.15 * girth, hornColour, 1.2)]),
    onBone(`${kind}Foot${side}`, [rock(0.24 * girth, scaleDark, [0, 0, 0]), limb([0, 0, 0], [0, -foot, 0], 0.22 * girth, 0.26 * girth, scaleDark)]),
    onBone(`${kind}Toes${side}`, [
      ...[-0.42, 0, 0.42].map((spread) => spike([spread * 0.4 * girth, 0, 0], [spread * 1.5 * girth, -0.1, 1.25 * girth], 0.19 * girth, hornColour, 1.2)),
      spike([0, 0, 0], [0, -0.08, -0.75 * girth], 0.16 * girth, hornColour, 1.2),
    ]),
  ]
}

export const wingRests = (side: number) => {
  const shoulder = new Vector3(...mirror(side, wingRoot))
  const elbow = shoulder.clone().addScaledVector(wingDirection(side, ...glide[0]), upperWing)
  const wrist = elbow.clone().addScaledVector(wingDirection(side, ...glide[1]), foreWing)
  const tips = fingerLengths.map((length, index) => wrist.clone().addScaledVector(wingDirection(side, ...glide[index + 2]), length))
  return { shoulder, elbow, wrist, tips }
}

const membrane = (side: number) => {
  const { shoulder, elbow, wrist, tips } = wingRests(side)
  const rear = new Vector3(...mirror(side, wingRear))
  const chest = 'chest'
  const hips = 'hips'
  const upper = `upperWing${side}`
  const fore = `foreWing${side}`
  const [first, second, third] = fingerLengths.map((_, index) => `finger${index}${side}`)
  const scallop = (from: Vector3, to: Vector3, hub: Vector3, depth: number) => from.clone().lerp(to, 0.5).lerp(hub, depth)
  type Corner = { place: Vector3; bones: [string, string] }
  const corner = (place: Vector3, one: string, other = one): Corner => ({ place, bones: [one, other] })
  const atShoulder = corner(shoulder, chest)
  const atElbow = corner(elbow, upper, fore)
  const atWrist = corner(wrist, fore)
  const atTips = [corner(tips[0], first), corner(tips[1], second), corner(tips[2], third)]
  const outerScallop = corner(scallop(tips[0], tips[1], wrist, 0.2), first, second)
  const middleScallop = corner(scallop(tips[1], tips[2], wrist, 0.2), second, third)
  const innerScallop = corner(scallop(tips[2], rear, elbow, 0.24), third, hips)
  const atRear = corner(rear, hips)
  const atFlank = corner(rear.clone().lerp(shoulder, 0.5), chest, hips)
  const faces: [Corner, Corner, Corner, string, number][] = [
    [atWrist, atTips[0], outerScallop, wingSkin, 1.1],
    [atWrist, outerScallop, atTips[1], wingSkin, 1],
    [atWrist, atTips[1], middleScallop, wingSkin, 1.1],
    [atWrist, middleScallop, atTips[2], wingSkin, 1],
    [atElbow, atWrist, atTips[2], wingInner, 1.05],
    [atElbow, atTips[2], innerScallop, wingInner, 1.2],
    [atElbow, innerScallop, atRear, wingSkin, 1.05],
    [atElbow, atRear, atFlank, wingInner, 1.05],
    [atElbow, atFlank, atShoulder, wingSkin, 1],
    [atShoulder, atWrist, atElbow, wingSkin, 0.95],
  ]
  return faces.map(([one, two, three, colour, glow]) => {
    const corners = [one, two, three]
    const geometry = sheet(corners.map(({ place }) => place.toArray()), colour, glow)
    const order = [0, 1, 2, 0, 2, 1]
    return bindTo(geometry, (vertex) => corners[order[vertex]].bones)
  })
}

const wing = (side: number) => {
  const { shoulder, elbow, wrist, tips } = wingRests(side)
  const triple = (place: Vector3) => place.toArray() as Triple
  return [
    onBone(`upperWing${side}`, [limb(triple(shoulder), triple(elbow), 0.44, 0.28, scaleDark), rock(0.32, scaleDark, triple(elbow))]),
    onBone(`foreWing${side}`, [
      limb(triple(elbow), triple(wrist), 0.29, 0.21, scaleDark),
      rock(0.28, scaleDark, triple(wrist)),
      spike(triple(wrist), [wrist.x + side * 0.35, wrist.y + 0.35, wrist.z + 1.15], 0.24, hornColour, 1.3),
    ]),
    ...tips.map((tip, index) => onBone(`finger${index}${side}`, [limb(triple(wrist), triple(tip), 0.17 - index * 0.02, 0.05, scaleDark), ...(index ? [] : [orb(0.16, whiteFire, triple(tip), [1, 1, 1], 2.4)])])),
    ...membrane(side),
  ]
}

export const dragonGeometry = () => {
  const geometry = combine([
    ...trunk(),
    ...neck(),
    onBone('head', headParts()),
    onBone('jaw', jawParts()),
    ...tail(),
    ...sides.flatMap((side) => [...leg('hind', side), ...leg('fore', side), ...wing(side)]),
  ])
  const count = geometry.getAttribute('position').count
  geometry.setAttribute('flapWeight', new BufferAttribute(new Float32Array(count), 1))
  geometry.setAttribute('instanceFlash', new BufferAttribute(new Float32Array(count), 1))
  return geometry
}
