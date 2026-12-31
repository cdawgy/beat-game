import { AdditiveBlending, DynamicDrawUsage, InstancedBufferAttribute, NormalBlending, PlaneGeometry, ShaderMaterial, type Blending, type Color } from 'three'
import { terrainShader } from '../../terrain/drape'
import { terrainUniforms } from '../../terrain/heightTexture'
import { createInstances, uploadOnly } from '../instances'
import { swathPatterns, swathPatternShader, type SwathPattern } from './swathPatterns'

const segments = 20

const vertexShader = `
  ${terrainShader}
  attribute vec4 swathForm;
  attribute vec4 swathTurn;
  attribute vec3 swathTrim;
  flat varying vec4 form;
  flat varying vec4 turn;
  flat varying vec3 trim;
  flat varying vec3 tint;
  flat varying vec2 reach;
  varying vec2 spot;

  void main() {
    form = swathForm;
    turn = swathTurn;
    trim = swathTrim;
    tint = instanceColor;
    reach = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[2].xyz)) * 0.5;
    spot = position.xz * 2.0;
    gl_Position = drapedPosition(position);
  }
`

const fragmentShader = `
  uniform float exposure;
  flat varying vec4 form;
  flat varying vec4 turn;
  flat varying vec3 trim;
  flat varying vec3 tint;
  flat varying vec2 reach;
  varying vec2 spot;

  #define pattern form.x
  #define progress form.y
  #define strength form.z
  #define grandeur form.w
  #define halfAngle turn.x
  #define side turn.y
  #define clock turn.z
  #define detail turn.w

  ${swathPatternShader}

  void main() {
    vec3 drawn = drawPattern();
    float alpha = clamp(drawn.x * strength, 0.0, 1.0) * exposure;
    if (alpha < 0.004) discard;
    vec3 colour = mix(tint, trim, clamp(drawn.y, 0.0, 1.0));
    gl_FragColor = vec4(mix(colour, vec3(1.25), clamp(drawn.z, 0.0, 1.0) * 0.5), alpha);
  }
`

type Swath = {
  pattern: SwathPattern
  x: number
  z: number
  y?: number
  yaw?: number
  width: number
  length?: number
  colour: Color
  trim?: Color
  progress?: number
  strength?: number
  isGrand?: boolean
  halfAngle?: number
  side?: number
  clock?: number
  detail?: number
}

export const createSwaths = (capacity: number, blending: Blending = AdditiveBlending) => {
  const geometry = new PlaneGeometry(1, 1, segments, segments).rotateX(-Math.PI / 2)
  const attribute = (size: number) => new InstancedBufferAttribute(new Float32Array(capacity * size), size).setUsage(DynamicDrawUsage)
  const forms = attribute(4)
  const turns = attribute(4)
  const trims = attribute(3)
  geometry.setAttribute('swathForm', forms).setAttribute('swathTurn', turns).setAttribute('swathTrim', trims)
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...terrainUniforms, exposure: { value: 1 } }, transparent: true, depthWrite: false, blending })
  const swaths = createInstances(geometry, material, capacity, true)
  swaths.mesh.renderOrder = blending === NormalBlending ? 2 : 4

  return {
    mesh: swaths.mesh,
    begin: swaths.begin,
    add({ pattern, x, z, y = 0.3, yaw = 0, width, length = width, colour, trim = colour, progress = 1, strength = 1, isGrand = false, halfAngle = Math.PI, side = 1, clock = 0, detail = 1 }: Swath) {
      const index = swaths.add({ x, y, z, yaw, scaleX: width, scaleY: 1, scaleZ: length, colour })
      if (index < 0) return
      forms.setXYZW(index, swathPatterns.indexOf(pattern), progress, strength, isGrand ? 1 : 0)
      turns.setXYZW(index, halfAngle, side, clock, detail)
      trims.setXYZ(index, trim.r, trim.g, trim.b)
    },
    commit() {
      swaths.commit()
      if (!swaths.mesh.count) return
      for (const each of [forms, turns, trims]) uploadOnly(each, swaths.mesh.count)
    },
  }
}
