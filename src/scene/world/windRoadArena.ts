import type { Placement } from './instances'
import { createRing, mouthOf, type Dressing } from './arenaDressing'
import { scatterProp } from './instances'
import type { Prop } from './parts'

type Rim = { edge: () => Prop; wall: () => Prop; post: () => Prop; far: () => Prop; drop: () => Prop; landmark: () => Prop }

export const windRoadArena =
  ({ edge, wall, post, far, drop, landmark }: Rim): Dressing =>
  (map, materials) => {
    const ring = createRing(map)
    const north: Placement = { x: map.arena.position.x, y: -2, z: map.arena.position.z - map.arena.radius - 17, turn: 0, size: 1 }
    return {
      pieces: [
        scatterProp(wall(), materials, ring({ reach: 1.5, count: 22, southSize: 0.45 })),
        scatterProp(post(), materials, [...ring({ reach: 0.5, count: 12, from: 0.26, southSize: 0.6 }), ...mouthOf(map, 6, 1.2)]),
        scatterProp(far(), materials, ring({ reach: 7, count: 16, from: 0.2, size: 1.5, wobble: 2.2, southSize: 0.25, facesIn: false })),
        scatterProp(edge(), materials, ring({ reach: 0.4, count: 40, from: 0.04, y: -6, size: 2.2, wobble: 0.6, facesIn: false, southSize: 0.8 })),
        scatterProp(drop(), materials, ring({ reach: 2.6, count: 44, y: -2.6, wobble: 0.8, facesIn: false })),
        scatterProp(landmark(), materials, [north]),
      ],
      glows: [],
    }
  }
