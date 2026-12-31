import { ball, box, buildProp, cone, gem, glow, hoop, rock, tube } from '../parts'

export const blackColumn = () =>
  buildProp([
    box('#35315a', [1.9, 0.5, 1.9], [0, 0.25, 0]),
    tube('#2a2648', 0.6, 0.72, 4.4, [0, 2.7, 0], undefined, 6),
    box('#46407a', [1.7, 0.4, 1.7], [0, 5.1, 0]),
    glow(tube('#a8ff2a', 0.74, 0.74, 0.12, [0, 1.3, 0], undefined, 6)),
    glow(tube('#a8ff2a', 0.64, 0.64, 0.12, [0, 4.2, 0], undefined, 6)),
    glow(gem('#d0ff70', [0.35, 0.6, 0.35], [0, 5.95, 0])),
  ])

export const brokenColumn = () =>
  buildProp([
    box('#35315a', [1.8, 0.45, 1.8], [0, 0.22, 0]),
    tube('#2a2648', 0.62, 0.72, 1.9, [0, 1.4, 0], undefined, 6),
    tube('#2a2648', 0.6, 0.6, 1.5, [1.1, 0.5, 0.6], [Math.PI / 2, 0.6, 0]),
    glow(tube('#a8ff2a', 0.5, 0.5, 0.08, [0, 2.38, 0], undefined, 6)),
  ])

export const palaceWall = () =>
  buildProp([
    box('#2c2850', [2.3, 2.4, 1.2], [0, 1.2, 0]),
    box('#c89a30', [2.4, 0.2, 1.35], [0, 2.5, 0]),
    box('#46407a', [0.6, 0.6, 1.3], [-0.75, 2.9, 0]),
    box('#46407a', [0.6, 0.6, 1.3], [0.75, 2.9, 0]),
    glow(box('#a8ff2a', [0.22, 1.1, 0.08], [0, 1.3, 0.62])),
  ])

export const glowWeed = () =>
  buildProp(
    [[0, 0, 1.5, 0], [0.35, 0.15, 1, -0.3], [-0.3, 0.2, 1.15, 0.3], [0.05, -0.32, 0.8, 0.1]].flatMap(([x, z, height, lean]) => [
      cone('#2a7a3a', 0.09, height, [x, height / 2, z], [0, 0, lean], 4),
      glow(ball('#b4ff30', [0.09, 0.13, 0.09], [x - Math.sin(lean) * height * 0.5, height, z])),
    ]),
  )

export const sunkenGold = () =>
  buildProp([
    cone('#c89a30', 0.55, 0.35, [0, 0.17, 0], undefined, 7),
    ...[[0.45, 0.2], [-0.4, 0.3], [-0.15, -0.45], [0.2, 0.5]].map(([x, z]) => tube('#ffd24a', 0.14, 0.14, 0.07, [x, 0.05, z], undefined, 8)),
    tube('#ffd24a', 0.2, 0.1, 0.3, [0.05, 0.48, 0], [0, 0, 0.2], 7),
    glow(gem('#fff0a0', [0.08, 0.12, 0.08], [0.2, 0.46, 0.2])),
  ])

export const fallenCrown = () =>
  buildProp([
    rock('#2c2850', [1.2, 0.7, 1.1], [0, 0.35, 0]),
    hoop('#ffd24a', 1.1, 0.2, Math.PI * 2, [0, 1.35, 0], [Math.PI / 2 + 0.3, 0, 0]),
    ...[0, 1.26, 2.51, 3.77, 5.03].map((angle) => cone('#ffd24a', 0.2, 0.8, [Math.sin(angle) * 1.1, 1.75 - Math.cos(angle) * 0.32, Math.cos(angle) * 1.05], undefined, 4)),
    glow(gem('#a8ff2a', [0.3, 0.4, 0.3], [0, 1.55, 1.1])),
  ])

export const tideThrone = () =>
  buildProp([
    box('#2a2648', [5.4, 0.9, 3.4], [0, 0.45, 0]),
    box('#35315a', [3.4, 1.2, 2.2], [0, 1.5, 0]),
    box('#2a2648', [3.4, 5.2, 0.7], [0, 4.6, -0.85]),
    box('#c89a30', [0.5, 1.4, 2], [-1.7, 2.6, 0]),
    box('#c89a30', [0.5, 1.4, 2], [1.7, 2.6, 0]),
    ...[-1.45, -0.72, 0, 0.72, 1.45].map((x) => cone('#ffd24a', 0.28, 1.5 - Math.abs(x) * 0.4, [x, 7.85 - Math.abs(x) * 0.2, -0.85], undefined, 4)),
    glow(gem('#a8ff2a', [0.55, 0.85, 0.3], [0, 5.6, -0.4])),
  ])
