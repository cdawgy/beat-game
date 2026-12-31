import { ball, part, tube } from '../../scene/creatures/parts'
import { assemble, spinning } from '../../scene/items/model'
import { gem, gold, leather, orbit, rays, ring, shard, whiteGold } from '../../scene/items/pieces'
import { positioned } from '../../scene/items/positioned'

const sunFace = (radius: number, rayCount: number, rayLength: number, colour: string) =>
  assemble(
    [part(tube(radius, radius, 0.2, 10), '#ffb01f', { turn: [Math.PI / 2, 0, 0] })],
    [
      ...rays(rayCount, radius * 0.94, rayLength, colour),
      ...[-1, 1].flatMap((face) => [ring(radius * 0.72, radius * 0.1, '#fff0a8', [0, 0, face * 0.1]), part(gem(radius * 0.42), '#fffbe0', { at: [0, 0, face * 0.12], stretch: [1, 1, 0.6], glow: 1.2 })]),
    ],
  )

const uprightLance = (metal: string, stripe: string, grip: string) =>
  assemble(
    [
      part(tube(0.02, 0.32, 1.8, 6), metal, { at: [0, 0.84, 0] }),
      ...[0.3, 0.72, 1.14].map((y) => part(tube(0.3 - y * 0.15, 0.335 - y * 0.15, 0.13, 6), stripe, { at: [0, y, 0] })),
      part(tube(0.11, 0.11, 0.7), grip, { at: [0, -0.6, 0] }),
      part(tube(0.12, 0.17, 0.2), gold, { at: [0, -0.42, 0] }),
      part(ball(0.2), gold, { at: [0, -1, 0] }),
    ],
    [part(gem(0.1), '#fffbe0', { at: [0, 1.78, 0], stretch: [0.9, 2.2, 0.9], glow: 1.3 })],
  )

export const armedLance = () => {
  const lance = uprightLance('#ffe28a', '#ff9d2a', leather)
  const face = sunFace(0.48, 10, 0.44, '#ffc933')
  lance.add(positioned(face, [0, -0.16, 0.06]))
  return lance
}

export const sunLance = () => {
  const lance = armedLance()
  lance.rotation.z = 0.62
  return assemble([], [], lance)
}

export const divineLance = () => {
  const lance = uprightLance(whiteGold, gold, '#e0782a')
  const wheel = assemble([], [ring(0.86, 0.045, gold), ...rays(12, 0.88, 0.4, '#ffb92e')])
  const face = sunFace(0.5, 8, 0.3, '#fff0a8')
  lance.add(spinning(positioned(wheel, [0, -0.16, -0.12]), 0.06, 'z'), positioned(face, [0, -0.16, 0.08]))
  return lance
}

export const dawnbreaker = () => {
  const lance = divineLance()
  lance.rotation.z = 0.5
  return assemble([], [], lance, orbit(4, 1.15, () => [shard(0.13, '#ffe06a')], 0.2, -0.1))
}
