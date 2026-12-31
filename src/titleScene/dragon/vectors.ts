import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three'

export const { clamp, lerp, smoothstep, degToRad } = MathUtils

export const upward = new Vector3(0, 1, 0)

const across = new Vector3()
const raised = new Vector3()
const basis = new Matrix4()

export const facing = (into: Quaternion, forward: Vector3, up: Vector3) => {
  across.crossVectors(up, forward)
  if (across.lengthSq() < 1e-6) across.set(1, 0, 0)
  across.normalize()
  raised.crossVectors(forward, across)
  return into.setFromRotationMatrix(basis.makeBasis(across, raised, forward))
}

export const hanging = (into: Quaternion, down: Vector3, forward: Vector3) => {
  raised.copy(down).negate()
  across.crossVectors(raised, forward)
  if (across.lengthSq() < 1e-6) across.set(1, 0, 0)
  across.normalize()
  const ahead = new Vector3().crossVectors(across, raised)
  return into.setFromRotationMatrix(basis.makeBasis(across, raised, ahead))
}

export const bendJoint = (root: Vector3, target: Vector3, upper: number, lower: number, pole: Vector3) => {
  const reach = target.clone().sub(root)
  const span = clamp(reach.length(), Math.abs(upper - lower) + 0.01, upper + lower - 0.01)
  reach.normalize()
  const along = (upper * upper - lower * lower + span * span) / (2 * span)
  const out = Math.sqrt(Math.max(0, upper * upper - along * along))
  const side = pole.clone().addScaledVector(reach, -pole.dot(reach)).normalize()
  return {
    middle: root.clone().addScaledVector(reach, along).addScaledVector(side, out),
    end: root.clone().addScaledVector(reach, span),
  }
}

export const wingDirection = (side: number, elevation: number, sweep: number) =>
  new Vector3(side * Math.cos(elevation) * Math.cos(sweep), Math.sin(elevation), -Math.cos(elevation) * Math.sin(sweep))
