import { Mesh, PlaneGeometry, ShaderMaterial } from 'three'

const vertexShader = `
  varying vec2 onScreen;

  void main() {
    onScreen = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const fragmentShader = `
  uniform float cover;
  varying vec2 onScreen;

  void main() {
    float reach = length(onScreen - vec2(0.5, 0.46));
    float alpha = clamp(cover * 2.0 - reach * 1.4 * (1.0 - cover), 0.0, 1.0);
    vec3 colour = mix(vec3(1.25, 0.66, 0.26), vec3(0.42, 0.13, 0.07), smoothstep(0.0, 0.8, reach));
    gl_FragColor = vec4(colour, alpha);
  }
`

const shadeShader = `
  uniform float amount;
  uniform float upright;
  varying vec2 onScreen;

  void main() {
    float beside = smoothstep(0.55, 0.0, onScreen.x);
    float below = smoothstep(0.5, 0.0, onScreen.y);
    float edge = smoothstep(0.35, 0.85, length(onScreen - 0.5));
    float alpha = (mix(beside, below, upright) * 0.5 + edge * 0.35) * amount;
    gl_FragColor = vec4(0.008, 0.004, 0.025, alpha);
  }
`

export const createMenuShade = () => {
  const uniforms = { amount: { value: 1 }, upright: { value: 0 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader: shadeShader, uniforms, transparent: true, depthTest: false, depthWrite: false })
  const mesh = new Mesh(new PlaneGeometry(2, 2), material)
  mesh.frustumCulled = false
  mesh.renderOrder = 90

  return {
    mesh,
    arrange(aspect: number) {
      uniforms.upright.value = aspect < 1 ? 1 : 0
    },
  }
}

export const createWarmVeil = () => {
  const uniforms = { cover: { value: 0 } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, transparent: true, depthTest: false, depthWrite: false })
  const mesh = new Mesh(new PlaneGeometry(2, 2), material)
  mesh.frustumCulled = false
  mesh.renderOrder = 100
  mesh.visible = false

  return {
    mesh,
    cover(amount: number) {
      uniforms.cover.value = amount
      mesh.visible = amount > 0
    },
  }
}
