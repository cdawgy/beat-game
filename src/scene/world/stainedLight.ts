import { AdditiveBlending, InstancedMesh, Matrix4, PlaneGeometry, ShaderMaterial } from 'three'
import type { Point } from '../../world/maths'

const windowSize = 11

const vertexShader = `
  varying vec2 onWindow;

  void main() {
    onWindow = position.xz * 2.0;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float brightness;
  varying vec2 onWindow;

  void main() {
    float away = length(onWindow);
    if (away > 1.0) discard;
    float turn = atan(onWindow.y, onWindow.x) / 6.2831853 * 8.0;
    float ring = step(0.55, away);
    float slice = mod(floor(turn + ring * 0.5), 4.0);
    vec3 colour = slice < 1.0 ? vec3(0.45, 0.1, 1.0) : slice < 2.0 ? vec3(0.05, 0.7, 0.5) : slice < 3.0 ? vec3(0.1, 0.25, 1.0) : vec3(0.75, 0.1, 0.65);
    float spoke = smoothstep(0.02, 0.07, abs(fract(turn + ring * 0.5) - 0.5) * -1.0 + 0.5);
    float rim = smoothstep(0.015, 0.045, abs(away - 0.55)) * smoothstep(0.02, 0.06, abs(away - 0.22)) * smoothstep(1.0, 0.95, away);
    float pane = spoke * rim;
    gl_FragColor = vec4(colour, pane * brightness * (1.0 - away * 0.35));
  }
`

export const createStainedLight = (windows: Point[]) => {
  const uniforms = { brightness: { value: 0.2 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending })
  const mesh = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material, windows.length)
  const matrix = new Matrix4()
  windows.forEach(({ x, z }, index) => mesh.setMatrixAt(index, matrix.makeScale(windowSize, 1, windowSize).setPosition(x, 0.12, z)))
  mesh.frustumCulled = false
  return {
    mesh,
    update(beatPulse: number) {
      uniforms.brightness.value = 0.1 + beatPulse * 0.08
    },
  }
}
