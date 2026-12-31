import { Bone, Matrix4, Quaternion, Skeleton, SkinnedMesh, Vector3 } from 'three'
import { createSkins } from '../../scene/creatures/skins'
import { boneNames, fingerLengths, foreWing, legShapes, neckBones, neckLength, neckRoot, sides, tailBones, tailLength, tailRoot, upperWing, wingRoot, type LegKind, type Side } from './anatomy'
import { dragonGeometry, wingRests } from './dragonBody'
import { bendJoint, facing, hanging, lerp, wingDirection } from './vectors'
import { glide as restShape, type WingShape } from './wingbeat'

export type Grip = { spot: Vector3; hold: number }
export type LimbName = `${'hind' | 'wing'}${Side}`

export type DragonPose = {
  place: Vector3
  yaw: number
  pitch: number
  roll: number
  spine: number
  wings: Record<Side, WingShape>
  neck: { base: number; tip: number; yaw: number }
  head: { pitch: number; yaw: number; aim: Vector3; steadiness: number }
  jaw: number
  tail: { base: number; tip: number; sway: number; swayPhase: number; fan: number }
  legTrail: number
  legSwing: number
  grips: Record<LimbName, Grip>
}

type Link = { direction: Vector3; speed: Vector3 }

const forwardAxis = new Vector3(0, 0, 1)
const upAxis = new Vector3(0, 1, 0)

const createLinks = (count: number): Link[] => Array.from({ length: count }, () => ({ direction: new Vector3(), speed: new Vector3() }))

const chase = (link: Link, target: Vector3, stiffness: number, seconds: number, isSettling: boolean) => {
  if (isSettling || link.direction.lengthSq() < 0.5) {
    link.direction.copy(target)
    link.speed.set(0, 0, 0)
    return
  }
  const pull = target.clone().sub(link.direction).multiplyScalar(stiffness * stiffness)
  link.speed.addScaledVector(pull, seconds).multiplyScalar(Math.exp(-2 * 0.55 * stiffness * seconds))
  link.direction.addScaledVector(link.speed, seconds).normalize()
}

export const createDragonRig = (size: number) => {
  const skins = createSkins()
  skins.solid.fog = false
  skins.solid.roughness = 0.95
  skins.solid.emissive.set('#140720')
  skins.solid.color.set('#8c5e9c')
  const bones = new Map(boneNames.map((name) => [name, Object.assign(new Bone(), { name })]))
  const rests = new Map<string, Vector3>()
  for (const side of sides) {
    const { shoulder, elbow, wrist } = wingRests(side)
    rests.set(`upperWing${side}`, shoulder).set(`foreWing${side}`, elbow)
    fingerLengths.forEach((_, index) => rests.set(`finger${index}${side}`, wrist))
  }
  const inverses = boneNames.map((name) => {
    const rest = rests.get(name)
    return rest ? new Matrix4().makeTranslation(-rest.x, -rest.y, -rest.z) : new Matrix4()
  })
  const mesh = new SkinnedMesh(dragonGeometry(), skins.solid)
  mesh.frustumCulled = false
  mesh.add(...bones.values())
  mesh.bind(new Skeleton([...bones.values()], inverses), new Matrix4())
  bones.forEach((bone) => bone.scale.setScalar(size))

  const neckLinks = createLinks(neckBones)
  const tailLinks = createLinks(tailBones)
  const mouth = { place: new Vector3(), direction: new Vector3() }

  const set = (name: string, place: Vector3, turn: Quaternion) => {
    const bone = bones.get(name)!
    bone.position.copy(place)
    bone.quaternion.copy(turn)
  }

  const chain = (names: string, links: Link[], root: Vector3, frame: Quaternion, heading: 1 | -1, bend: (index: number) => { pitch: number; yaw: number }, lengthOf: (index: number) => number, stiffness: (index: number) => number, seconds: number, isSettling: boolean) => {
    const joint = root.clone()
    const frameUp = upAxis.clone().applyQuaternion(frame)
    const carried = new Quaternion()
    const turn = new Quaternion()
    links.forEach((link, index) => {
      const { pitch, yaw } = bend(index)
      const rest = new Vector3(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), heading * Math.cos(yaw) * Math.cos(pitch)).applyQuaternion(frame)
      const target = rest.clone().applyQuaternion(carried)
      chase(link, target, stiffness(index), seconds, isSettling)
      carried.setFromUnitVectors(rest, link.direction)
      set(`${names}${index}`, joint, facing(turn, link.direction.clone().multiplyScalar(heading), frameUp))
      joint.addScaledVector(link.direction, lengthOf(index) * size)
    })
    return { end: joint, turn, frameUp }
  }

  const placeLeg = (kind: LegKind, side: Side, trunk: Quaternion, at: (local: readonly [number, number, number], turn: Quaternion) => Vector3, pose: DragonPose) => {
    const { root, thigh, shin, foot } = legShapes[kind]
    const socket = at([side * root[0], root[1], root[2]], trunk)
    const ahead = forwardAxis.clone().applyQuaternion(trunk)
    const above = upAxis.clone().applyQuaternion(trunk)
    const level = new Vector3(Math.sin(pose.yaw), 0, Math.cos(pose.yaw))
    const grip = kind === 'hind' ? pose.grips[`hind${side}`] : undefined
    const hold = grip?.hold ?? 0
    const { legTrail, legSwing } = pose
    const tuckedAnkle =
      kind === 'hind'
        ? at([side * 0.8, lerp(-2.15, -0.75, legTrail) + legSwing * 0.3, lerp(-0.7, -3.3, legTrail) + legSwing * 0.12], trunk)
        : at([side * 0.72, lerp(-1.75, -1.0, legTrail) + legSwing * 0.18, lerp(1.95, 0.55, legTrail)], trunk)
    const tuckedFoot =
      kind === 'hind'
        ? above.clone().multiplyScalar(lerp(-0.6, -0.25, legTrail)).addScaledVector(ahead, lerp(0.7, -1, legTrail)).normalize()
        : above.clone().multiplyScalar(-0.8).addScaledVector(ahead, lerp(0.7, -0.6, legTrail)).normalize()
    const plantedFoot = new Vector3(0, -0.86, 0).addScaledVector(level, 0.5).normalize()
    const footDirection = tuckedFoot.lerp(plantedFoot, hold).normalize()
    const ankle = grip ? tuckedAnkle.lerp(grip.spot.clone().addScaledVector(plantedFoot, -foot * size), hold) : tuckedAnkle
    const pole = kind === 'hind' ? ahead.clone().addScaledVector(above, 0.25) : ahead.clone().multiplyScalar(-1).addScaledVector(above, 0.1)
    const { middle, end } = bendJoint(socket, ankle, thigh * size, shin * size, pole)
    const turn = new Quaternion()
    set(`${kind}Thigh${side}`, socket, hanging(turn, middle.clone().sub(socket).normalize(), ahead))
    set(`${kind}Shin${side}`, middle, hanging(turn, end.clone().sub(middle).normalize(), ahead))
    set(`${kind}Foot${side}`, end, hanging(turn, footDirection, ahead))
    const toesTrail = above.clone().multiplyScalar(-0.75).addScaledVector(ahead, kind === 'hind' ? -0.55 : 0.2).normalize()
    const toes = toesTrail.lerp(level.clone().addScaledVector(upAxis, -0.22), hold).normalize()
    set(`${kind}Toes${side}`, end.clone().addScaledVector(footDirection, foot * size), facing(turn, toes, hold > 0.5 ? upAxis : ahead))
  }

  const placeWing = (side: Side, trunk: Quaternion, at: (local: readonly [number, number, number], turn: Quaternion) => Vector3, pose: DragonPose) => {
    const shape = pose.wings[side]
    const { spot, hold } = pose.grips[`wing${side}`]
    const pointing = (index: number) => wingDirection(side, ...shape[index]).applyQuaternion(trunk)
    const shoulder = at([side * wingRoot[0], wingRoot[1], wingRoot[2]], trunk)
    const freeElbow = shoulder.clone().addScaledVector(pointing(0), upperWing * size)
    const freeWrist = freeElbow.clone().addScaledVector(pointing(1), foreWing * size)
    const wrist = freeWrist.clone().lerp(spot, hold)
    const freePole = freeElbow.clone().sub(shoulder.clone().add(freeWrist).multiplyScalar(0.5)).normalize()
    const plantedPole = new Vector3(side * 0.55, 0.85, -0.6).applyQuaternion(trunk).normalize()
    const { middle, end } = bendJoint(shoulder, wrist, upperWing * size, foreWing * size, freePole.lerp(plantedPole, hold).normalize())
    const turn = new Quaternion()
    const rested = (index: number) => wingDirection(side, ...restShape[index])
    const swingTo = (index: number, direction: Vector3) => turn.setFromUnitVectors(rested(index), direction.clone().applyQuaternion(trunk.clone().invert())).premultiply(trunk)
    set(`upperWing${side}`, shoulder, swingTo(0, middle.clone().sub(shoulder).normalize()))
    set(`foreWing${side}`, middle, swingTo(1, end.clone().sub(middle).normalize()))
    fingerLengths.forEach((_, index) => set(`finger${index}${side}`, end, swingTo(index + 2, pointing(index + 2))))
  }

  return {
    mesh,
    mouth,
    shine: skins.uniforms.shine,
    take(pose: DragonPose, seconds: number, isSettling: boolean) {
      const trunk = new Quaternion().setFromAxisAngle(upAxis, pose.yaw).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -pose.pitch)).multiply(new Quaternion().setFromAxisAngle(forwardAxis, pose.roll))
      const chest = trunk.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -pose.spine))
      const hips = trunk.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), pose.spine))
      const at = (local: readonly [number, number, number], turn: Quaternion) => new Vector3(...local).multiplyScalar(size).applyQuaternion(turn).add(pose.place)
      set('chest', pose.place, chest)
      set('hips', pose.place, hips)

      const { neck, head, tail } = pose
      const neckEnd = chain('neck', neckLinks, at(neckRoot, chest), chest, 1, (index) => {
        const share = index / (neckBones - 1)
        return { pitch: lerp(neck.base, neck.tip, share), yaw: neck.yaw * (0.3 + share * 0.7) }
      }, () => neckLength, (index) => 13 - index * 0.8, seconds, isSettling)
      const headTurn = neckEnd.turn.clone().multiply(new Quaternion().setFromAxisAngle(upAxis, head.yaw)).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -head.pitch))
      headTurn.slerp(facing(new Quaternion(), head.aim, upAxis), head.steadiness)
      set('head', neckEnd.end, headTurn)
      const jawPlace = new Vector3(0, -0.42, 0.55).multiplyScalar(size).applyQuaternion(headTurn).add(neckEnd.end)
      set('jaw', jawPlace, headTurn.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), pose.jaw)))
      mouth.direction.set(0, -pose.jaw * 0.35, 1).normalize().applyQuaternion(headTurn)
      mouth.place.set(0, -0.2, 2).multiplyScalar(size).applyQuaternion(headTurn).add(neckEnd.end)

      const tailEnd = chain('tail', tailLinks, at(tailRoot, hips), hips, -1, (index) => {
        const share = index / (tailBones - 1)
        return { pitch: lerp(tail.base, tail.tip, share), yaw: tail.sway * share * Math.sin(tail.swayPhase - share * 2.6) }
      }, tailLength, (index) => 9 - index * 0.5, seconds, isSettling)
      const finRoot = tailEnd.end.clone().addScaledVector(tailLinks[tailBones - 1].direction, -0.3 * size)
      for (const side of sides) {
        set(`tailFin${side}`, finRoot, tailEnd.turn.clone().multiply(new Quaternion().setFromAxisAngle(upAxis, -side * lerp(0.12, 0.75, tail.fan))))
        placeLeg('hind', side, hips, at, pose)
        placeLeg('fore', side, chest, at, pose)
        placeWing(side, chest, at, pose)
      }
    },
  }
}
