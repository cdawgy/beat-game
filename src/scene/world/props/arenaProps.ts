import { box, buildProp, cone, dome, gem, glow, rock, tube } from '../parts'

export const caveRock = () =>
  buildProp([
    rock('#7a5a42', [2.6, 3, 2.3], [0, 1.6, 0], [0.2, 0, 0.1]),
    rock('#5a4030', [1.8, 2, 1.7], [1.6, 0.8, 0.9]),
    rock('#94704e', [1.3, 1.4, 1.3], [-1.3, 3.6, -0.2]),
  ])

export const stalagmite = () =>
  buildProp([
    cone('#6a5040', 0.7, 3.2, [0, 1.5, 0], undefined, 5),
    cone('#54402f', 0.45, 1.9, [0.8, 0.9, 0.3], [0, 0, -0.2], 5),
    cone('#7a5c48', 0.35, 1.2, [-0.6, 0.55, -0.4], [0, 0, 0.3], 5),
  ])

export const torch = () =>
  buildProp([
    tube('#3a2416', 0.14, 0.2, 2.6, [0, 1.3, 0]),
    tube('#54545c', 0.4, 0.22, 0.4, [0, 2.7, 0]),
    glow(gem('#ff9a20', [0.34, 0.75, 0.34], [0, 3.35, 0])),
    glow(gem('#ffe070', [0.2, 0.45, 0.2], [0.05, 3.2, 0.1])),
  ])

export const goldPile = () =>
  buildProp([
    dome('#a87818', 1.7, 0.5, [0, 0, 0]),
    dome('#c89420', 1, 0.7, [1.2, 0, 0.6]),
    ...Array.from({ length: 16 }, (_, coin) => {
      const angle = coin * 2.4
      const reach = 0.3 + (coin % 5) * 0.32
      return glow(tube(coin % 3 ? '#d8a020' : '#ffd860', 0.2, 0.2, 0.07, [Math.cos(angle) * reach, 0.9 - reach * 0.4, Math.sin(angle) * reach], [Math.sin(angle) * 0.6, 0, 0.3]))
    }),
    glow(gem('#40d8a0', [0.22, 0.32, 0.22], [-0.3, 1.1, 0.4])),
  ])

export const crudeThrone = () =>
  buildProp([
    box('#54402f', [5, 0.8, 3.6], [0, 0.4, 0]),
    box('#6a4a30', [2.6, 1, 2], [0, 1.3, 0]),
    box('#5a3c26', [2.8, 3.6, 0.6], [0, 3.2, -0.9]),
    box('#8a6030', [0.6, 1, 2], [-1.6, 2, 0]),
    box('#8a6030', [0.6, 1, 2], [1.6, 2, 0]),
    ...[-1.2, 0, 1.2].map((x, index) => cone('#d8c8a0', 0.3, 1.6 + (index % 2) * 0.7, [x, 5.6 + (index % 2) * 0.3, -0.9], undefined, 4)),
    glow(gem('#ff9a20', [0.4, 0.55, 0.2], [0, 4.2, -0.5])),
  ])
