import { buildProp, cone, rock, type Prop } from './parts'

export const jaggedPeak = (body: string, shade: string, crest: string): Prop =>
  buildProp([
    cone(body, 1.15, 3.4, [0, 1.4, 0], [0.06, 0.4, 0.08], 5),
    cone(crest, 0.42, 1.25, [0.1, 2.6, 0.04], [0.06, 0.4, 0.08], 5),
    cone(shade, 0.75, 2.1, [-0.75, 0.8, 0.35], [0.2, 1.2, 0.3], 4),
    cone(shade, 0.6, 1.6, [0.75, 0.6, -0.3], [-0.2, 2.4, -0.35], 4),
    rock(shade, [0.8, 0.55, 0.7], [0.5, 0.15, 0.65]),
  ])

export const boulderStack = (body: string, shade: string): Prop =>
  buildProp([
    rock(shade, [1.25, 0.9, 1.15], [0, 0.45, 0]),
    rock(body, [0.85, 0.8, 0.8], [0.2, 1.45, -0.1], [0.3, 0.8, 0.2]),
    cone(body, 0.45, 1.7, [-0.5, 1.6, 0.2], [0, 0, 0.3], 4),
  ])
