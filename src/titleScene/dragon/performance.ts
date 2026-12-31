import { Vector3 } from 'three'
import { sides, type Side } from './anatomy'
import type { DragonPose, Grip, LimbName } from './dragonRig'
import { flightPath, steadyTrack, track, type Waypoint } from './tracks'
import { clamp, degToRad, lerp, smoothstep } from './vectors'
import { bodyHeave, pushMoment, strokePush, wingShape, type WingMix } from './wingbeat'

export const loopBars = 26
export const calmBar = 12.1
export const moves = { cruise: 0, dive: 8.6, flare: 9.9, land: 10.6, perch: 11.4, stalk: 14.6, takeoff: 17.6, hover: 20.6, breath: 21.8 }

export const launchBar = 18.5
export const touchdownBar = 11
export const breathBars = { from: 22.95, until: 24.5 }

const turn = degToRad

export const createPerformance = (size: number, rimHeight: number) => {
  const perchYaw = turn(-66)
  const ahead = new Vector3(Math.sin(perchYaw), 0, Math.cos(perchYaw))
  const leftward = new Vector3().crossVectors(new Vector3(0, 1, 0), ahead)
  const standing = rimHeight + 2.45 * size
  const landing = new Vector3(5.5, standing, 15.5)
  const strideLength = 1.15 * size
  const lookout = landing.clone().addScaledVector(ahead, strideLength * 2)
  const still = () => new Vector3()

  const point = (bar: number, x: number, y: number, z: number, velocity?: Vector3): Waypoint => ({ bar, place: new Vector3(x, y, z), velocity })
  const rest = (bar: number, place: Vector3, lift = 0): Waypoint => ({ bar, place: place.clone().add(new Vector3(0, lift * size, 0)), velocity: still() })
  const ending = new Vector3(-24, -14, 26)

  const whereabouts = flightPath(
    [
      point(0, -37, 60, 36, ending),
      point(1, -34, 54, 62),
      point(2.1, 4, 57, 76),
      point(3.2, 44, 67, 60),
      point(4.3, 58, 79, 22),
      point(5.4, 32, 86, -12),
      point(6.5, -12, 85, -14),
      point(7.4, -36, 76, 14),
      point(8.2, -12, 74, 42),
      point(8.9, 22, 80.5, 42, new Vector3(34, 9, -8)),
      point(9.25, 31, 80, 35, new Vector3(4, -22, -22)),
      point(9.75, 26, 59, 26, new Vector3(-18, -60, -12)),
      point(10.15, 16, 44, 21, new Vector3(-28, -8, -10)),
      point(10.55, 7.5, 54.5, 17, new Vector3(-9, 10, -4)),
      { bar: touchdownBar, place: landing, velocity: new Vector3(0, -7, 0) },
      rest(11.18, landing, -0.75),
      rest(11.75, landing, -0.1),
      rest(14.7, landing, -0.2),
      { bar: 15.1, place: landing.clone().add(new Vector3(0, -0.55 * size, 0)), velocity: ahead.clone().multiplyScalar(strideLength * 0.7) },
      { bar: 16.7, place: lookout.clone().add(new Vector3(0, -0.55 * size, 0)), velocity: ahead.clone().multiplyScalar(strideLength * 0.6) },
      rest(17.2, lookout, -0.25),
      rest(17.7, lookout, -0.15),
      rest(18.25, lookout.clone().addScaledVector(ahead, -0.35 * size), -1.15),
      rest(18.42, lookout.clone().addScaledVector(ahead, -0.35 * size), -1.2),
      point(18.75, lookout.x - 2.5, lookout.y + 7, lookout.z + 1, new Vector3(-7, 17, 3)),
      point(19.6, lookout.x - 8.5, lookout.y + 13, lookout.z + 5, new Vector3(-8, 8, 5)),
      point(20.6, -18, 71, 20, new Vector3(-3, 3, 2)),
      point(21.6, -19, 71.5, 21, still()),
      point(23.4, -17, 71, 20, still()),
      point(24.7, -18, 71, 21, still()),
      point(loopBars, -37, 60, 36, ending),
    ],
    loopBars,
  )

  const steered = track([0, 1], [10, 1], [10.35, 0], [24.9, 0], [25.7, 1])
  const keyedYaw = track([0, perchYaw], [19, perchYaw], [20.8, turn(-62)], [25, turn(-58)])
  const keyedPitch = track([0, 0], [8.7, 0], [8.95, turn(16)], [9.2, 0], [9.9, 0], [10.2, turn(18)], [10.6, turn(66)], [11, turn(34)], [11.2, turn(8)], [11.8, turn(12)], [14.6, turn(8)], [15.1, turn(-5)], [16.8, turn(-4)], [17.3, turn(12)], [17.7, turn(6)], [18.3, turn(-4)], [18.42, turn(4)], [18.75, turn(50)], [19.8, turn(40)], [20.8, turn(46)], [22.2, turn(56)], [22.66, turn(58)], [22.92, turn(38)], [24.4, turn(42)], [24.9, turn(30)], [25.4, turn(-12)], [26, 0])
  const spine = track([0, turn(3)], [8.8, turn(5)], [9.3, turn(-4)], [10, turn(2)], [10.5, turn(12)], [11.1, turn(-10)], [11.8, turn(2)], [14.8, turn(0)], [17.7, turn(2)], [18.4, turn(-12)], [18.8, turn(12)], [21, turn(4)], [22.6, turn(13)], [22.9, turn(-7)], [24.4, turn(-3)], [25.2, turn(3)])

  const strokes = steadyTrack([0, 0], [8.5, 17], [9, 18], [10, 19], [10.25, 19.5], [11, 21], [18, 21], [18.5, 22], [19.25, 23], [20, 24], [20.5, 25], [25, 35], [26, 37])
  const reach = track([0, 0.72], [1.4, 0.7], [1.8, 0.1], [2.5, 0.1], [3, 0.8], [5.4, 0.72], [5.9, 0.08], [6.9, 0.1], [7.4, 0.85], [8.6, 0.8], [9, 0.15], [9.9, 0], [10.3, 0.4], [10.6, 0.62], [11.1, 0.1], [11.5, 0], [18.1, 0], [18.4, 1.05], [19.6, 1.1], [20.8, 0.85], [22.4, 0.7], [23, 0.62], [24.5, 0.75], [25.3, 0.3], [26, 0.72])
  const figureEight = track([0, 0.12], [18, 0.2], [20.6, 0.55], [24.6, 0.55], [25.5, 0.12])
  const heave = track([0, 0.42], [1.5, 0.42], [2, 0.08], [2.6, 0.08], [3.1, 0.45], [5.5, 0.4], [6, 0.06], [6.9, 0.06], [7.5, 0.5], [8.6, 0.4], [9, 0], [18.7, 0], [19, 0.55], [20.8, 0.55], [22.6, 0.45], [24.5, 0.5], [25.4, 0.1], [26, 0.42])

  const tucked = track([0, 0], [8.95, 0], [9.3, 1], [10.02, 1], [10.24, 0], [24.95, 0], [25.35, 0.55], [25.8, 0])
  const flared = track([0, 0], [10.05, 0], [10.3, 1], [10.55, 0.55], [10.9, 0.8], [11.15, 0])
  const landed = track([0, 0], [11, 0], [11.45, 1], [17.75, 1], [18.2, 0])
  const raised = track([0, 0], [17.75, 0], [18.22, 1], [18.32, 1], [18.46, 0])

  const gusts = [
    { bar: 12.6, strength: 0.6, side: -1 },
    { bar: 13.75, strength: 1, side: 1 },
    { bar: 17.35, strength: 0.4, side: 1 },
  ]
  const gustAt = (bar: number) =>
    gusts.reduce(
      (sum, { bar: peak, strength, side }) => {
        const force = strength * smoothstep(bar, peak - 0.35, peak) * (1 - smoothstep(bar, peak + 0.25, peak + 0.8))
        return { force: sum.force + force, lean: sum.lean + force * side }
      },
      { force: 0, lean: 0 },
    )

  type Step = { lift: number; plant: number; to: Vector3 }
  const spotFrom = (centre: Vector3, forward: number, side: number, jag = 0) =>
    centre.clone().setY(rimHeight + jag * size).addScaledVector(ahead, forward * size).addScaledVector(leftward, side * size)
  const limbs: Record<LimbName, { first: Vector3; arrives: number; leaves: number; steps: Step[] }> = {
    hind1: {
      first: spotFrom(landing, -0.95, 0.95),
      arrives: touchdownBar,
      leaves: 18.52,
      steps: [
        { lift: 13.1, plant: 13.35, to: spotFrom(landing, -1.15, 1.2, 0.12) },
        { lift: 15.5, plant: 15.85, to: spotFrom(landing, 0.15, 1, 0.05) },
        { lift: 16.5, plant: 16.85, to: spotFrom(lookout, -0.95, 1) },
      ],
    },
    'hind-1': {
      first: spotFrom(landing, -0.8, -0.95, 0.08),
      arrives: touchdownBar - 0.03,
      leaves: 18.5,
      steps: [
        { lift: 12.3, plant: 12.55, to: spotFrom(landing, -1.05, -1.1) },
        { lift: 15, plant: 15.35, to: spotFrom(landing, -0.05, -1) },
        { lift: 16, plant: 16.35, to: spotFrom(landing, 1.2, -0.95, 0.08) },
      ],
    },
    wing1: {
      first: spotFrom(landing, 2.5, 1.5, 0.1),
      arrives: 11.5,
      leaves: 17.85,
      steps: [
        { lift: 13.4, plant: 14.4, to: spotFrom(landing, 2.35, 1.75, 0.05) },
        { lift: 14.75, plant: 15.1, to: spotFrom(landing, 3.55, 1.5, 0.1) },
        { lift: 15.75, plant: 16.1, to: spotFrom(landing, 4.7, 1.55) },
      ],
    },
    'wing-1': {
      first: spotFrom(landing, 2.2, -1.5),
      arrives: 11.62,
      leaves: 17.9,
      steps: [
        { lift: 12.3, plant: 13.1, to: spotFrom(landing, 2.4, -1.7, 0.1) },
        { lift: 15.25, plant: 15.6, to: spotFrom(landing, 3.9, -1.5) },
        { lift: 16.25, plant: 16.6, to: spotFrom(landing, 4.85, -1.5, 0.12) },
      ],
    },
  }

  const gripAt = (name: LimbName, bar: number): Grip & { load: number } => {
    const { first, arrives, leaves, steps } = limbs[name]
    const isWing = name.startsWith('wing')
    const hold = smoothstep(bar, arrives - (isWing ? 0.38 : 0.3), arrives) * (1 - smoothstep(bar, leaves, leaves + (isWing ? 0.28 : 0.2)))
    const spot = first.clone()
    let raisedShare = 0
    let flexed = 0
    for (const { lift, plant, to } of steps) {
      if (bar <= lift) break
      const share = clamp((bar - lift) / (plant - lift), 0, 1)
      raisedShare = Math.sin(Math.PI * share)
      const height = (isWing ? 0.8 : 0.6) * size
      spot.lerp(to, smoothstep(share, 0.12, 0.95))
      spot.y += raisedShare * height
      flexed = isWing && plant - lift > 0.5 ? smoothstep(raisedShare, 0, 0.75) : 0
    }
    return { spot, hold: hold * (1 - flexed), load: hold * (1 - raisedShare) }
  }

  const neckBase = track([0, turn(26)], [8.6, turn(30)], [9.3, turn(6)], [10.1, turn(8)], [10.5, turn(-8)], [11, turn(24)], [11.25, turn(20)], [11.9, turn(64)], [12.7, turn(48)], [13.2, turn(66)], [13.8, turn(40)], [14.4, turn(60)], [15, turn(6)], [16.8, turn(2)], [17.3, turn(70)], [17.8, turn(58)], [18.35, turn(8)], [18.8, turn(-6)], [20.4, turn(16)], [21.6, turn(24)], [22.45, turn(94)], [22.66, turn(98)], [22.88, turn(8)], [24.4, turn(10)], [24.9, turn(26)])
  const neckTip = track([0, turn(-10)], [8.6, turn(-4)], [9.3, turn(-2)], [10.1, turn(2)], [10.5, turn(-52)], [11, turn(-24)], [11.3, turn(-14)], [11.9, turn(6)], [13.8, turn(-14)], [14.4, turn(4)], [15, turn(2)], [16.8, turn(6)], [17.3, turn(16)], [17.8, turn(-4)], [18.35, turn(14)], [18.8, turn(-34)], [20.4, turn(-44)], [21.6, turn(-46)], [22.4, turn(-28)], [22.66, turn(-34)], [22.88, turn(-54)], [24.4, turn(-60)], [24.9, turn(-30)], [25.6, turn(-10)])
  const neckYaw = track([0, 0], [11.5, 0], [12, turn(24)], [12.6, turn(24)], [13.1, turn(-30)], [13.7, turn(-26)], [14.3, turn(8)], [15, 0], [17, 0], [17.4, turn(-14)], [17.9, 0], [22.8, 0], [23.4, turn(10)], [24.2, turn(-12)], [24.8, 0])
  const headPitch = track([0, turn(-4)], [10.4, turn(-8)], [11.2, turn(4)], [11.9, turn(-14)], [14.6, turn(-10)], [15.1, turn(-2)], [16.9, 0], [17.35, turn(12)], [17.8, turn(-8)], [18.4, turn(4)], [21, turn(-6)], [22.6, turn(-24)], [22.95, turn(4)], [24.4, 0], [25, turn(-4)])
  const steadiness = track([0, 0], [22.66, 0], [22.95, 0.9], [24.4, 0.9], [24.8, 0])
  const jaw = track([0, turn(5)], [10.9, turn(5)], [11.1, turn(18)], [11.5, turn(4)], [17.05, turn(5)], [17.3, turn(40)], [17.65, turn(34)], [17.8, turn(4)], [22.3, turn(6)], [22.7, turn(14)], [22.85, turn(44)], [24.35, turn(40)], [24.6, turn(6)])
  const tailBase = track([0, turn(4)], [9.3, turn(8)], [10.2, turn(-6)], [10.55, turn(-38)], [11, turn(-14)], [11.6, turn(-22)], [14.8, turn(-12)], [16.8, turn(-8)], [18.3, turn(6)], [18.8, turn(-30)], [20.6, turn(-24)], [22.6, turn(-34)], [23, turn(-12)], [24.6, turn(-22)], [25.4, turn(4)])
  const tailTip = track([0, turn(-4)], [9.3, turn(4)], [10.2, turn(-10)], [10.55, turn(14)], [11, turn(10)], [11.6, turn(-46)], [14.8, turn(10)], [16.8, turn(14)], [18.3, turn(24)], [18.8, turn(-50)], [20.6, turn(-36)], [22.6, turn(-52)], [23, turn(18)], [24.6, turn(-20)], [25.4, turn(-4)])
  const tailSway = track([0, turn(20)], [9.2, turn(4)], [10.5, turn(6)], [11.8, turn(26)], [14.8, turn(38)], [16.9, turn(34)], [18.2, turn(16)], [19, turn(14)], [21, turn(26)], [25, turn(18)])
  const fan = track([0, 0.1], [10.05, 0.1], [10.35, 1], [11, 0.9], [11.6, 0], [18.5, 0], [18.8, 0.8], [24.6, 0.6], [25.6, 0.1])
  const legTrail = track([0, 1], [10.1, 1], [10.55, 0.05], [11.5, 0], [18.6, 0], [19.2, 0.35], [20.6, 0.42], [22.6, 0.25], [23, 0.6], [24.7, 0.45], [25.6, 1])

  const aimAt = (bar: number, shudder: number) => {
    const sweep = perchYaw - 0.1 + Math.sin((bar - 23) * Math.PI) * 0.22
    return new Vector3(Math.sin(sweep), -0.3 + Math.cos((bar - 23) * Math.PI * 1.3) * 0.1 + shudder * 0.03, Math.cos(sweep)).normalize()
  }

  const before = new Vector3()
  const now = new Vector3()
  const after = new Vector3()
  const nudge = 0.07
  const wholeTurn = Math.PI * 2
  const nearest = (angle: number, to: number) => angle - Math.round((angle - to) / wholeTurn) * wholeTurn

  return (anyBar: number, elapsed: number): DragonPose => {
    const bar = ((anyBar % loopBars) + loopBars) % loopBars
    whereabouts(bar - nudge, before)
    whereabouts(bar, now)
    whereabouts(bar + nudge, after)
    const place = now.clone()
    const speed = after.clone().sub(before).divideScalar(nudge * 2)
    const push = after.clone().add(before).addScaledVector(now, -2).divideScalar(nudge * nudge)
    const pace = Math.hypot(speed.x, speed.z)
    const control = steered(bar)
    const headingYaw = nearest(Math.atan2(speed.x, speed.z), perchYaw)
    const yaw = lerp(headingYaw, keyedYaw(bar), 1 - control)
    const climb = Math.atan2(speed.y, Math.max(pace, 6))
    const sideways = (push.x * speed.z - push.z * speed.x) / Math.max(pace, 12)
    const bank = clamp(Math.atan(sideways / 62), -1, 1) * control

    const phase = strokes(bar) + pushMoment
    const lift = heave(bar)
    place.y += bodyHeave(phase) * lift * size
    const gust = gustAt(bar)
    const grips = Object.fromEntries((Object.keys(limbs) as LimbName[]).map((name) => [name, gripAt(name, bar)])) as Record<LimbName, Grip & { load: number }>
    const heldFeet = grips.hind1.hold * grips['hind-1'].hold
    const leftLoad = grips.hind1.load + grips.wing1.load
    const rightLoad = grips['hind-1'].load + grips['wing-1'].load
    const shift = ((leftLoad - rightLoad) / Math.max(1, leftLoad + rightLoad)) * heldFeet
    const wristLoad = (grips.wing1.load - grips['wing-1'].load) * heldFeet
    const breathing = Math.sin(elapsed * 1.5) * heldFeet
    place.addScaledVector(leftward, (shift * 0.7 + gust.lean * -0.22) * size)
    place.y += (breathing * 0.05 - Math.abs(shift) * 0.14 - gust.force * 0.22) * size
    const breath = smoothstep(bar, breathBars.from, breathBars.from + 0.12) * (1 - smoothstep(bar, breathBars.until - 0.2, breathBars.until))
    const shudder = breath * (Math.sin(elapsed * 31) * 0.6 + Math.sin(elapsed * 47) * 0.4)
    place.addScaledVector(ahead, breath * -0.75 * size + shudder * 0.05 * size)

    const flying = 1 - heldFeet
    const wingFor = (side: Side) => {
      const isWindward = gust.lean * side > 0
      const braced = clamp(gust.force * (isWindward ? 1.1 : 0.3), 0, 1)
      const mix: WingMix = { tucked: tucked(bar), flared: flared(bar), folded: landed(bar), walking: landed(bar) * grips[`wing${side}`].hold, raised: raised(bar), braced: braced * landed(bar) }
      const flutter = Math.sin(elapsed * 9 + side) * 0.05 * (gust.force + 0.1) + Math.sin(elapsed * 1.5 - 0.5) * 0.025 * heldFeet
      return wingShape({ phase, reach: reach(bar) * (1 + bank * side * 0.12), figureEight: figureEight(bar) }, mix).map(([elevation, sweep], index) => [elevation + flutter * (1 + index * 0.4), sweep] as [number, number])
    }

    return {
      place,
      yaw: yaw + gust.lean * 0.1 + wristLoad * 0.11,
      pitch: climb * control * 0.85 + keyedPitch(bar) + Math.sin((phase - 0.05) * Math.PI * 2) * 0.07 * lift * flying + breathing * 0.012 + breath * 0.05 + shudder * 0.012,
      roll: -bank + shift * 0.12 + wristLoad * -0.2 + gust.lean * 0.16,
      spine: spine(bar) + strokePush(phase) * lift * -0.1 + breathing * 0.015 + shudder * 0.02,
      wings: { [-1]: wingFor(sides[0]), 1: wingFor(sides[1]) } as Record<Side, ReturnType<typeof wingFor>>,
      neck: {
        base: neckBase(bar) - Math.sin((phase - 0.2) * Math.PI * 2) * 0.12 * lift + breathing * 0.02 - gust.force * 0.3 * heldFeet,
        tip: neckTip(bar) + Math.sin((phase - 0.2) * Math.PI * 2) * 0.1 * lift + shudder * 0.03,
        yaw: neckYaw(bar) + bank * 0.45 + Math.sin(elapsed * 0.7) * 0.05,
      },
      head: { pitch: headPitch(bar) + shudder * 0.04, yaw: neckYaw(bar) * 0.45 + bank * 0.2, aim: aimAt(bar, shudder), steadiness: steadiness(bar) },
      jaw: jaw(bar) + shudder * 0.05 + breathing * 0.015,
      tail: {
        base: tailBase(bar) + Math.sin((phase - 0.3) * Math.PI * 2) * 0.13 * lift,
        tip: tailTip(bar) + Math.sin((phase - 0.65) * Math.PI * 2) * 0.32 * lift,
        sway: tailSway(bar) + gust.force * 0.35,
        swayPhase: bar * Math.PI,
        fan: fan(bar),
      },
      legTrail: legTrail(bar),
      legSwing: Math.sin((phase - 0.35) * Math.PI * 2) * lift * 1.6,
      grips,
    }
  }
}
