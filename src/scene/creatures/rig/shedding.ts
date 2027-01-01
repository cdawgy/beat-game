import { Euler, Matrix4, Quaternion, Vector3 } from 'three'
import type { Triple } from '../parts'

const gravity = 26
const usualRest = 0.35
const longestFall = 3
const fallStep = 1 / 60

type Shed = { from: Matrix4; velocity: Vector3; spin: Triple; age: number; lasts: number; rests: number }

export const createShedding = (heightAt: (x: number, z: number) => number) => {
  const sheds = new Map<string, Shed>()
  const place = new Vector3()
  const turn = new Quaternion()
  const stretch = new Vector3()
  const tumble = new Quaternion()
  const euler = new Euler()
  const shown = new Matrix4()

  const placeAfter = ({ from, velocity }: Shed, seconds: number) => {
    place.setFromMatrixPosition(from).addScaledVector(velocity, seconds)
    place.y -= (gravity * seconds * seconds) / 2
    return place
  }

  const secondsUntilGround = (shed: Shed) => {
    for (let seconds = fallStep; seconds < longestFall; seconds += fallStep) {
      const { x, y, z } = placeAfter(shed, seconds)
      if (y <= heightAt(x, z) + shed.rests) return seconds
    }
    return longestFall
  }

  return {
    has: (name: string) => sheds.has(name),
    drop(name: string, from: Matrix4, [sideways, up, ahead]: Triple, spin: Triple, facing: number, rests = usualRest) {
      const sine = Math.sin(facing)
      const cosine = Math.cos(facing)
      const shed: Shed = { from: from.clone(), velocity: new Vector3(ahead * sine + sideways * cosine, up, ahead * cosine - sideways * sine), spin, age: 0, lasts: 0, rests }
      shed.lasts = secondsUntilGround(shed)
      sheds.set(name, shed)
    },
    matrixOf(name: string, seconds: number, isCalm: boolean) {
      const shed = sheds.get(name)!
      shed.age = isCalm ? shed.lasts : Math.min(shed.lasts, shed.age + seconds)
      shed.from.decompose(place, turn, stretch)
      const [x, y, z] = shed.spin
      turn.premultiply(tumble.setFromEuler(euler.set(x * shed.age, y * shed.age, z * shed.age)))
      return shown.compose(placeAfter(shed, shed.age), turn, stretch)
    },
    forget: () => sheds.clear(),
  }
}

export type Shedding = ReturnType<typeof createShedding>
