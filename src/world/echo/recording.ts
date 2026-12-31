import { distanceBetween, type Point } from '../maths'
import type { Player } from '../player'

export type Pose = { x: number; z: number; facing: number }
export type Recording = {
  x: Float32Array
  z: Float32Array
  facing: Float32Array
  first: number
  latest: number
  last: Pose & { bar: number | null }
}

export const samplesPerBar = 16
const barsKept = 19
const capacity = samplesPerBar * barsKept
const longestStep = 4

export const createRecording = (): Recording => ({
  x: new Float32Array(capacity), z: new Float32Array(capacity), facing: new Float32Array(capacity),
  first: 0, latest: -1, last: { x: 0, z: 0, facing: 0, bar: null },
})

const turnBetween = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

export const record = (recording: Recording, { position, facing }: Player, sinceStart: number) => {
  if (sinceStart < 0) return
  const { last } = recording
  const sample = sinceStart * samplesPerBar
  const wasMoved = last.bar === null || distanceBetween(last, position) > longestStep || sample - recording.latest > capacity
  if (wasMoved) {
    recording.first = Math.ceil(sample)
    recording.latest = recording.first - 1
    Object.assign(last, { x: position.x, z: position.z, facing, bar: sinceStart })
  }
  const from = last.bar!
  for (let index = recording.latest + 1; index <= sample; index++) {
    const share = sinceStart > from ? Math.min(1, Math.max(0, (index / samplesPerBar - from) / (sinceStart - from))) : 1
    const slot = index % capacity
    recording.x[slot] = last.x + (position.x - last.x) * share
    recording.z[slot] = last.z + (position.z - last.z) * share
    recording.facing[slot] = last.facing + turnBetween(last.facing, facing) * share
    recording.latest = index
  }
  recording.first = Math.max(recording.first, recording.latest - capacity + 1)
  Object.assign(last, { x: position.x, z: position.z, facing, bar: sinceStart })
}

export const poseAt = (recording: Recording, sinceStart: number, pose: Pose) => {
  const sample = sinceStart * samplesPerBar
  if (sample < recording.first || sample > recording.latest) return false
  const index = Math.floor(sample)
  const share = sample - index
  const here = index % capacity
  const next = Math.min(index + 1, recording.latest) % capacity
  pose.x = recording.x[here] + (recording.x[next] - recording.x[here]) * share
  pose.z = recording.z[here] + (recording.z[next] - recording.z[here]) * share
  pose.facing = recording.facing[here] + turnBetween(recording.facing[here], recording.facing[next]) * share
  return true
}

export const hasStayedPut = (recording: Recording, point: Point, bars: number, reach: number) => {
  const oldest = recording.latest - bars * samplesPerBar
  if (oldest < recording.first) return false
  for (let index = recording.latest; index >= oldest; index--) {
    const slot = index % capacity
    if (Math.hypot(recording.x[slot] - point.x, recording.z[slot] - point.z) > reach) return false
  }
  return true
}
