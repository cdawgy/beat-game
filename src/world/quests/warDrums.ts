import { distanceBetween, shuffle, type Point } from '../maths'
import type { DrumCall, Quest, WarDrum } from '../quest'
import type { Landmark } from '../realmMap'
import { finishStep, type QuestMoment } from './questStep'

const fewestDrums = 3
const ringShare = 0.72
const drumRadius = 1.7
const beatsPerNote = 2
const glowBeats = 1.3
const beatsBeforeCall = 2
const beatsBeforeReplay = 4
const patienceDistance = 5
const longAgo = 100

const buildCircle = ({ position, radius }: Landmark, circle: number, count: number): WarDrum[] =>
  shuffle(Array.from({ length: count }, (_, index) => index)).map((order, place) => {
    const angle = ((place + 0.5) / count) * Math.PI * 2
    return {
      position: { x: position.x + Math.sin(angle) * radius * ringShare, z: position.z + Math.cos(angle) * radius * ringShare },
      radius: drumRadius, order, isGlowing: false, secondsSinceStruck: longAgo, circle, isSounded: false,
    }
  })

export const raiseDrums = (landmarks: Landmark[]) => landmarks.flatMap((landmark, circle) => buildCircle(landmark, circle, fewestDrums))

const addDrumToRemaining = (quest: Quest, landmarks: Landmark[]) => {
  quest.drums = landmarks.flatMap((landmark, circle) =>
    quest.landmarksDone[circle] ? quest.drums.filter((drum) => drum.circle === circle) : buildCircle(landmark, circle, fewestDrums + quest.stepsDone))
}

const callFrom = (circle: number, beat: number, wait: number): DrumCall => ({
  circle, phase: 'calling', startsAtBeat: Math.ceil((beat + wait) / beatsPerNote) * beatsPerNote, notesAnswered: 0, underfoot: null,
})

const drumUnder = (drums: WarDrum[], player: Point) => drums.find((drum) => distanceBetween(player, drum.position) < drum.radius + 0.3) ?? null

const performCall = ({ from, to, events }: QuestMoment, call: DrumCall, drums: WarDrum[]) => {
  const beat = to * 4
  for (const drum of drums) {
    const glowsAt = call.startsAtBeat + drum.order * beatsPerNote
    drum.isGlowing = beat >= glowsAt && beat < glowsAt + glowBeats
    if (from * 4 < glowsAt && beat >= glowsAt) events.drumBeats.push({ kind: 'called', order: drum.order })
  }
  if (beat >= call.startsAtBeat + (drums.length - 1) * beatsPerNote + glowBeats) call.phase = 'answering'
}

const hearAnswer = (moment: QuestMoment, call: DrumCall, drums: WarDrum[], drum: WarDrum) => {
  const { battle: { quest }, to, events } = moment
  if (drum.order < call.notesAnswered) return
  if (drum.order > call.notesAnswered) {
    events.drumBeats.push({ kind: 'missed', order: drum.order })
    quest.drumCall = { ...callFrom(call.circle, to * 4, beatsBeforeReplay), underfoot: call.underfoot }
    return
  }
  drum.secondsSinceStruck = 0
  call.notesAnswered += 1
  events.drumBeats.push({ kind: 'struck', order: drum.order })
  if (call.notesAnswered < drums.length) return
  drums.forEach((sounded) => (sounded.isSounded = true))
  quest.drumCall = null
  finishStep(moment, call.circle)
  addDrumToRemaining(quest, moment.map.landmarks)
}

const attendCircle = (moment: QuestMoment, call: DrumCall) => {
  const drums = moment.battle.quest.drums.filter(({ circle }) => circle === call.circle)
  const drum = drumUnder(drums, moment.player)
  const hasStepped = drum !== null && drum.order !== call.underfoot
  call.underfoot = drum?.order ?? null
  if (call.phase === 'calling') performCall(moment, call, drums)
  else if (hasStepped) hearAnswer(moment, call, drums, drum)
}

export const soundTheWarDrums = (moment: QuestMoment) => {
  const { battle: { quest }, map, player, to, seconds } = moment
  quest.drums.forEach((drum) => {
    drum.secondsSinceStruck += seconds
    if (drum.circle !== quest.drumCall?.circle || quest.drumCall.phase === 'answering') drum.isGlowing = false
  })
  const isWithin = (circle: number, margin: number) => distanceBetween(player, map.landmarks[circle].position) < map.landmarks[circle].radius + margin
  if (quest.drumCall && !isWithin(quest.drumCall.circle, patienceDistance)) quest.drumCall = null
  if (!quest.drumCall) {
    const entered = map.landmarks.findIndex((_, circle) => !quest.landmarksDone[circle] && isWithin(circle, 0))
    if (entered >= 0) quest.drumCall = callFrom(entered, to * 4, beatsBeforeCall)
  }
  if (quest.drumCall) attendCircle(moment, quest.drumCall)
  if (quest.isComplete) return
  quest.progressInStep = quest.drumCall ? quest.drumCall.notesAnswered / (fewestDrums + quest.stepsDone) : 0
}
