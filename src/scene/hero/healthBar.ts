import { Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry } from 'three'

const width = 3
const height = 0.3
const liftAboveGround = 5.5
const cameraTilt = -Math.atan2(27, 18)
const trailDelaySeconds = 0.3
const trailDrainPerSecond = 0.55
const healthy = new Color('#12a526')
const worried = new Color('#d97800')
const dire = new Color('#c80c06')

const layer = (colour: string, planeWidth: number, planeHeight: number, order: number) => {
  const material = new MeshBasicMaterial({ color: colour, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })
  const mesh = new Mesh(new PlaneGeometry(planeWidth, planeHeight).translate(planeWidth / 2, 0, 0), material)
  mesh.position.x = -planeWidth / 2
  mesh.renderOrder = order
  return mesh
}

export const createHealthBar = () => {
  const group = new Group()
  const frame = layer('#140d1c', width + 0.16, height + 0.16, 1000)
  const trail = layer('#b9ab98', width, height, 1001)
  const fill = layer('#12a526', width, height, 1002)
  group.add(frame, trail, fill)
  group.position.y = liftAboveGround
  group.rotation.x = cameraTilt

  let trailShare = 1
  let lastShare = 1
  let holdSeconds = 0
  return {
    group,
    update(health: number, fullHealth: number, seconds: number) {
      const share = Math.max(0, Math.min(1, health / fullHealth))
      if (share < lastShare) holdSeconds = trailDelaySeconds
      lastShare = share
      holdSeconds -= seconds
      if (holdSeconds <= 0) trailShare -= trailDrainPerSecond * seconds
      trailShare = Math.max(share, trailShare)
      fill.scale.x = Math.max(0.001, share)
      trail.scale.x = Math.max(0.001, trailShare)
      if (share > 0.5) fill.material.color.lerpColors(worried, healthy, Math.min(1, (share - 0.5) * 3))
      else fill.material.color.lerpColors(dire, worried, Math.max(0, (share - 0.25) * 4))
    },
  }
}
