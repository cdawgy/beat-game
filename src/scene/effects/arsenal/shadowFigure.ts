import { BoxGeometry, ConeGeometry, IcosahedronGeometry } from 'three'
import { joined, painted } from '../geometry'

const cloth = '#120b26'
const fold = '#1d1240'

export const shadowFigureGeometry = () =>
  joined(
    painted(new ConeGeometry(0.82, 2, 7).translate(0, 1, 0), cloth),
    painted(new ConeGeometry(0.62, 0.8, 6).translate(0, 1.72, 0), fold),
    painted(new IcosahedronGeometry(0.42, 1).scale(1, 1.15, 1).translate(0, 2.2, 0), cloth),
    painted(new ConeGeometry(0.3, 0.6, 5).rotateX(-0.7).translate(0, 2.6, -0.22), fold),
    painted(new BoxGeometry(0.22, 0.22, 1.1).translate(0.68, 1.45, 0.4), fold),
    painted(new BoxGeometry(0.22, 0.22, 1.1).translate(-0.68, 1.45, 0.4), fold),
  )

export const shadowEyesGeometry = () =>
  joined(new BoxGeometry(0.17, 0.09, 0.1).rotateZ(0.3).translate(0.17, 2.24, 0.42), new BoxGeometry(0.17, 0.09, 0.1).rotateZ(-0.3).translate(-0.17, 2.24, 0.42))

export const shadowClawsGeometry = () =>
  joined(...[-1, 1].flatMap((hand) => [-0.16, 0, 0.16].map((finger) => new ConeGeometry(0.06, 0.75, 4).rotateX(Math.PI / 2).translate(hand * 0.68 + finger, 1.45, 1.25))))
