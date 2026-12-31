import { Color, DoubleSide, Mesh, PlaneGeometry, ShaderMaterial } from 'three'
import type { Frame } from '../frame'
import { noiseShader } from './noiseShader'

const vertexShader = `
  varying vec2 across;

  void main() {
    across = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const fragmentShader = `
  uniform float seconds;
  uniform float beatPulse;
  uniform float gone;
  uniform vec2 extent;
  uniform vec3 colour;
  varying vec2 across;
  ${noiseShader}

  void main() {
    vec2 place = across * extent;
    float sideways = across.x * 2.0 - 1.0;
    float crown = 1.0 - pow(abs(sideways), 2.4) * 0.34;
    if (across.y > crown) discard;
    float grain = smoothNoise(place * 1.3 + 7.0);
    if (grain < gone * 1.1) discard;
    float warp = smoothNoise(place * 0.6 + vec2(0.0, -seconds * 0.7));
    float weave = pow(1.0 - abs(sin(place.x * 1.9 + warp * 5.0 + seconds)), 5.0);
    float rise = pow(1.0 - abs(sin(place.y * 2.4 - seconds * 2.2 + warp * 4.0)), 6.0);
    float rim = smoothstep(crown - 0.1, crown, across.y) + smoothstep(0.86, 1.0, abs(sideways)) + smoothstep(0.1, 0.0, across.y);
    float burning = smoothstep(0.12, 0.0, grain - gone * 1.1) * step(0.01, gone);
    float shine = weave * 0.45 + rise * 0.35 + rim * 0.8 + burning * 2.0;
    vec3 lit = colour * (0.55 + shine * 0.9 + beatPulse * 0.3);
    float alpha = min(0.85, 0.2 + shine * 0.45 + beatPulse * 0.08);
    gl_FragColor = vec4(lit, alpha);
  }
`

export const createBarrier = (width: number, height: number) => {
  const uniforms = {
    seconds: { value: 0 },
    beatPulse: { value: 0 },
    gone: { value: 0 },
    extent: { value: [width, height] },
    colour: { value: new Color() },
  }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthWrite: false, side: DoubleSide })
  const mesh = new Mesh(new PlaneGeometry(width, height).translate(0, height / 2, 0), material)
  return {
    mesh,
    update({ elapsed, beatPulse }: Frame, gone: number, colour: Color) {
      mesh.visible = gone < 1
      uniforms.seconds.value = elapsed
      uniforms.beatPulse.value = beatPulse
      uniforms.gone.value = gone
      uniforms.colour.value.copy(colour)
    },
  }
}
