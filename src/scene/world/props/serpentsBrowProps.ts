import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube } from '../parts'

export const goldHorn = () =>
  buildProp([
    cone('#e8b020', 0.7, 2.2, [0, 1, 0], [0, 0, 0.12], 6),
    cone('#ffc838', 0.42, 1.9, [-0.45, 2.7, 0], [0, 0, 0.45], 6),
    cone('#ffe070', 0.2, 1.4, [-1.15, 3.95, 0], [0, 0, 0.9], 6),
    hoop('#1c9c70', 0.58, 0.14, Math.PI * 2, [-0.05, 0.6, 0], [Math.PI / 2, 0, 0.12]),
    glow(hoop('#70ffc0', 0.34, 0.06, Math.PI * 2, [-0.3, 2.2, 0], [Math.PI / 2, 0, 0.45])),
  ])

export const jadePlates = () =>
  buildProp([
    box('#1c8c68', [2.2, 1.5, 0.7], [0, 0.6, 0], [-0.3, 0, 0]),
    cone('#2cb88a', 1.25, 1.2, [0, 1.75, -0.3], [-0.3, Math.PI / 4, 0], 4),
    cone('#46d8a4', 0.7, 0.9, [-0.85, 1.2, 0.25], [-0.2, Math.PI / 4, 0.2], 4),
    cone('#46d8a4', 0.7, 0.9, [0.85, 1.2, 0.25], [-0.2, Math.PI / 4, -0.2], 4),
    box('#ffc838', [2.3, 0.14, 0.8], [0, 1.32, -0.2], [-0.3, 0, 0]),
  ])

export const jadeObelisk = () =>
  buildProp([
    box('#12503e', [1.6, 0.5, 1.6], [0, 0.25, 0]),
    tube('#1c8c68', 0.45, 0.7, 4, [0, 2.4, 0], [0, Math.PI / 4, 0], 4),
    cone('#ffc838', 0.62, 1.1, [0, 4.95, 0], [0, Math.PI / 4, 0], 4),
    ...[1.6, 3.2].map((y) => glow(box('#70ffc0', [0.2, 0.55, 0.1], [0, y, 0.56 - y * 0.04]))),
  ])

export const stormRod = () =>
  buildProp([
    tube('#8c6c18', 0.09, 0.14, 4, [0, 2, 0]),
    hoop('#ffc838', 0.6, 0.08, Math.PI * 2, [0, 3.7, 0]),
    glow(gem('#d8f8ff', [0.3, 0.5, 0.3], [0, 4.6, 0])),
    dome('#1c8c68', 0.6, 0.5, [0, 0, 0]),
  ])

export const scaleShards = () =>
  buildProp([
    cone('#2cb88a', 0.45, 0.9, [0, 0.3, 0], [0.2, 0.5, 0.35], 4),
    cone('#46d8a4', 0.3, 0.6, [0.45, 0.22, 0.2], [-0.3, 1.2, -0.4], 4),
    rock('#ffc838', [0.16, 0.12, 0.16], [-0.35, 0.12, 0.25]),
  ])

export const incenseBowl = () =>
  buildProp([
    tube('#8c6c18', 0.25, 0.45, 0.9, [0, 0.45, 0], undefined, 6),
    tube('#ffc838', 0.8, 0.45, 0.4, [0, 1.1, 0], undefined, 8),
    glow(ball('#70ffc0', [0.4, 0.3, 0.4], [0, 1.35, 0])),
    glow(gem('#d8fff0', [0.18, 0.45, 0.18], [0, 1.9, 0])),
  ])
