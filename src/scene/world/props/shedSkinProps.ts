import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube } from '../parts'

export const skinArch = () =>
  buildProp([
    hoop('#f4e4c8', 2.4, 0.22, Math.PI, [0, 0.6, 0]),
    hoop('#e4ccac', 2.4, 0.14, Math.PI, [0, 0.6, -0.8]),
    hoop('#fff1d8', 2.4, 0.14, Math.PI, [0, 0.6, 0.8]),
    ...[-2.4, 2.4].map((x) => box('#d8bc9c', [0.5, 0.7, 2], [x, 0.35, 0])),
    ...[0.9, 1.57, 2.24].map((angle) => glow(gem('#ff9ab0', [0.14, 0.24, 0.14], [Math.cos(angle) * 2.4, 0.3 + Math.sin(angle) * 2.4, 0]))),
  ])

export const hangingSilk = () =>
  buildProp([
    tube('#5a2838', 0.11, 0.14, 5, [-1.1, 2.5, 0]),
    tube('#5a2838', 0.11, 0.14, 5, [1.1, 2.5, 0]),
    box('#5a2838', [2.8, 0.16, 0.16], [0, 5, 0]),
    ...[-0.7, 0, 0.7].map((x, fold) => box(fold % 2 ? '#c02c58' : '#98204a', [0.62, 3.4 - fold * 0.3, 0.08], [x, 3.2 + fold * 0.15, fold % 2 ? 0.12 : -0.04], [0, 0, x * 0.08])),
    glow(box('#ffd8a0', [2.4, 0.07, 0.2], [0, 4.85, 0])),
  ])

export const coiledScales = () =>
  buildProp([
    hoop('#ead4b4', 1.1, 0.36, Math.PI * 2, [0, 0.3, 0], [Math.PI / 2, 0, 0]),
    hoop('#fff1d8', 0.85, 0.28, Math.PI * 2, [0.1, 0.8, 0], [Math.PI / 2 + 0.15, 0, 0]),
    hoop('#e0c4a0', 0.55, 0.22, Math.PI * 1.6, [0.05, 1.2, 0.05], [Math.PI / 2 - 0.2, 0, 0]),
  ])

export const silkScreen = () =>
  buildProp([
    ...[-1, 0, 1].map((panel) => box(panel ? '#8c1c42' : '#a8244e', [0.9, 2.5 - Math.abs(panel) * 0.3, 0.14], [panel * 0.9, 1.3 - Math.abs(panel) * 0.15, Math.abs(panel) * 0.25], [0, -panel * 0.4, 0])),
    box('#fff1d8', [0.95, 0.18, 0.2], [0, 2.65, 0]),
    glow(gem('#ffd8a0', [0.2, 0.32, 0.1], [0, 1.6, 0.14])),
  ])

export const skinPillar = () =>
  buildProp([
    dome('#c4a484', 1, 0.5, [0, 0, 0]),
    ...[0, 1, 2, 3].map((ring) => tube(ring % 2 ? '#e4ccac' : '#fff1d8', 0.56 - ring * 0.04, 0.68 - ring * 0.04, 0.95, [Math.sin(ring * 2) * 0.1, 0.7 + ring * 0.92, 0], undefined, 7)),
    cone('#a8244e', 0.7, 0.7, [0, 4.5, 0], [Math.PI, 0, 0], 7),
    glow(ball('#ffb8a0', [0.3, 0.36, 0.3], [0, 5, 0])),
  ])

export const fallenFan = () =>
  buildProp([
    ...[-2, -1, 0, 1, 2].map((rib) => cone(rib % 2 ? '#fff1d8' : '#b02850', 0.24, 1.1, [Math.sin(rib * 0.45) * 0.55, 0.08, Math.cos(rib * 0.45) * 0.55], [Math.PI / 2, rib * 0.45, 0], 3)),
    rock('#e8b870', [0.14, 0.1, 0.14], [0, 0.1, 0]),
  ])

export const candelabrum = () =>
  buildProp([
    cone('#b08858', 0.45, 0.4, [0, 0.2, 0]),
    tube('#c8a068', 0.08, 0.1, 2, [0, 1.3, 0]),
    box('#c8a068', [1.1, 0.1, 0.1], [0, 2.1, 0]),
    ...[-0.5, 0, 0.5].flatMap((x) => [tube('#fff1d8', 0.08, 0.08, 0.35, [x, 2.35, 0]), glow(gem('#ffcc70', [0.1, 0.2, 0.1], [x, 2.7, 0]))]),
  ])
