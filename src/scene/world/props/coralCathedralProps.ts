import { ball, box, buildProp, cone, dome, gem, glow, hoop, rock, tube } from '../parts'

export const coralArch = () =>
  buildProp([
    tube('#e8589a', 0.35, 0.55, 3, [-1.6, 1.5, 0], [0, 0, -0.08]),
    tube('#e8589a', 0.35, 0.55, 3, [1.6, 1.5, 0], [0, 0, 0.08]),
    hoop('#ff7ac0', 1.75, 0.34, Math.PI, [0, 2.9, 0]),
    ...[-1.2, 0, 1.2].map((x) => cone('#ffa0d4', 0.18, 0.9, [x, 4.95 - Math.abs(x) * 0.45, 0], [0, 0, -x * 0.45], 5)),
    glow(gem('#60fff0', [0.3, 0.45, 0.3], [0, 4.1, 0])),
  ])

export const organPipes = () =>
  buildProp([
    box('#8a3a78', [3.2, 0.6, 1.2], [0, 0.3, 0]),
    ...[2.2, 3.1, 4.2, 3.4, 2.5].flatMap((height, index) => [
      tube(index % 2 ? '#ffc8e4' : '#ffe4f2', 0.28, 0.28, height, [-1.2 + index * 0.6, height / 2 + 0.5, 0], undefined, 8),
      tube('#c8488c', 0.34, 0.34, 0.14, [-1.2 + index * 0.6, height + 0.45, 0], undefined, 8),
      glow(box('#60fff0', [0.16, 0.4, 0.08], [-1.2 + index * 0.6, height - 0.1, 0.3])),
    ]),
  ])

export const stagCoral = () =>
  buildProp([
    tube('#d8488c', 0.22, 0.4, 1.4, [0, 0.7, 0]),
    tube('#ff6fb8', 0.12, 0.2, 1.5, [-0.5, 1.75, 0], [0, 0, 0.7]),
    tube('#ff6fb8', 0.12, 0.2, 1.7, [0.5, 1.9, 0.1], [0, 0, -0.6]),
    tube('#ff8cc8', 0.08, 0.14, 1, [0.05, 1.9, -0.35], [-0.7, 0, 0]),
    ...[[-1, 2.35, 0], [1, 2.6, 0.1], [0.05, 2.3, -0.68]].map(([x, y, z]) => ball('#ffd0e8', [0.16, 0.16, 0.16], [x, y, z])),
  ])

export const brainCoral = () =>
  buildProp([
    dome('#30b8b0', 0.75, 0.75, [0, 0, 0]),
    hoop('#1c807c', 0.56, 0.06, Math.PI * 2, [0, 0.34, 0], [Math.PI / 2, 0, 0]),
    hoop('#1c807c', 0.28, 0.05, Math.PI * 2, [0, 0.52, 0], [Math.PI / 2, 0, 0]),
  ])

export const seaFan = () =>
  buildProp([
    tube('#a84890', 0.07, 0.1, 0.5, [0, 0.25, 0]),
    ...[-1, -0.5, 0, 0.5, 1].map((lean) => box('#ff9ad0', [0.09, 1.2 - Math.abs(lean) * 0.25, 0.06], [lean * 0.45, 0.95 - Math.abs(lean) * 0.18, 0], [0, 0, -lean * 0.7])),
    hoop('#ffb8dc', 0.55, 0.05, Math.PI, [0, 0.8, 0]),
  ])

export const pearlShell = () =>
  buildProp([
    dome('#ffd8ec', 0.5, 0.35, [0, 0, 0]),
    dome('#f0a8d0', 0.48, 0.3, [0, 0.45, -0.42]),
    glow(ball('#e8fffc', [0.17, 0.17, 0.17], [0, 0.3, 0.05])),
  ])

export const stainedSpire = () =>
  buildProp([
    rock('#6a2e70', [1.3, 0.8, 1.2], [0, 0.4, 0]),
    tube('#a84890', 0.4, 0.8, 3.4, [0, 2.2, 0], undefined, 7),
    cone('#ff7ac0', 0.6, 2.2, [0, 5, 0], undefined, 7),
    glow(box('#60fff0', [0.35, 1.3, 0.12], [0, 2.4, 0.62], [-0.11, 0, 0])),
    glow(box('#ffd070', [0.12, 1, 0.3], [0.62, 2.2, 0], [0, 0, 0.11])),
    glow(box('#c070ff', [0.12, 1, 0.3], [-0.62, 2.2, 0], [0, 0, -0.11])),
  ])
