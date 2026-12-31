import { Pattern, type Hap } from '@strudel/web'
import type { DeckId } from './layers'
import type { Mix } from './mix'
import type { Track } from './trackList'

export type Place = { bar: number; loop?: number }
export type Takes = { hook: number; bass: number; harmony: number }
export type Segment = {
  pattern: Pattern
  track: Track
  deck: DeckId
  takes: Takes
  mix: Mix
  groove: { swing: number }
  place: Place
  startsAt: number
  endsAt: number
  hookOnlyFrom?: number
  leavesOnApproach?: boolean
  needsApproach?: boolean
}

export const placeAt = ({ place, startsAt }: Segment, bar: number) => {
  const elapsed = Math.max(0, bar - Math.floor(startsAt))
  return place.bar + (place.loop ? elapsed % place.loop : elapsed)
}

const takesAt = ({ takes, place, startsAt }: Segment, bar: number): Takes => {
  const pass = place.loop ? Math.floor(Math.max(0, bar - startsAt) / place.loop) : 0
  return { hook: takes.hook + pass, bass: takes.bass + pass, harmony: takes.harmony + pass }
}

const beginOf = (hap: Hap) => hap.whole?.begin.valueOf() ?? -1

export const createPerformance = (constant: Pattern) => {
  let segments: Segment[] = []

  const pattern = new Pattern((state) =>
    state.span.spanCycles.flatMap((span) => {
      const bar = Math.floor(span.begin.valueOf())
      const during = state.setSpan(span)
      const sounding = segments.filter(({ startsAt, endsAt }) => startsAt < bar + 1 && endsAt > bar)
      return [
        ...constant.query(during),
        ...sounding.flatMap((segment) =>
          segment.pattern
            .late(bar - placeAt(segment, bar))
            .query(during.setControls(takesAt(segment, bar)))
            .filter((hap) => beginOf(hap) >= segment.startsAt && beginOf(hap) < segment.endsAt)
            .map((hap) => hap.withValue((value) => ({ ...value, segment }))),
        ),
      ]
    }),
  )

  return {
    pattern,
    add: (segment: Segment) => void segments.push(segment),
    clear: () => void (segments = []),
    endAllAt: (bar: number) => segments.forEach((segment) => (segment.endsAt = Math.min(segment.endsAt, bar))),
    forget: (position: number) => (segments = segments.filter(({ endsAt }) => endsAt > position - 1)),
  }
}

export type Performance = ReturnType<typeof createPerformance>
