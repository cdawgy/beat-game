import type { Point } from '../world/maths'
import { line, onward, turned } from '../world/strikeShapes'

export const within = (centre: Point, reach: number): Point => onward(centre, Math.random() * Math.PI * 2, Math.sqrt(Math.random()) * reach)
export const through = (effect: 'dash' | 'beam' | 'shot', point: Point, angle: number, length: number, width: number) => line(effect, onward(point, angle, -length / 2), turned(angle), length, width)
