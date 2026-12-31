import { MeshStandardMaterial } from 'three'

export type SkinUniforms = { wingLift: { value: number }; shine: { value: number } }

const vertexHeader = `
  attribute float flapWeight;
  attribute float instanceFlash;
  uniform float wingLift;
  varying float vFlash;
  varying float vGlowing;
`

const vertexBody = `
  #include <begin_vertex>
  transformed.y += flapWeight * wingLift;
  vFlash = instanceFlash;
  vGlowing = smoothstep(1.2, 2.4, max(color.r, max(color.g, color.b)));
`

const fragmentHeader = `
  uniform float shine;
  varying float vFlash;
  varying float vGlowing;
`

const fragmentBody = `
  #include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vGlowing * shine;
  totalEmissiveRadiance = mix(totalEmissiveRadiance, vec3(0.95), vFlash);
  diffuseColor.rgb *= 1.0 - vFlash;
`

const createSkin = (uniforms: SkinUniforms) => {
  const skin = new MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.7 })
  skin.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = `${vertexHeader}${shader.vertexShader}`.replace('#include <begin_vertex>', vertexBody)
    shader.fragmentShader = `${fragmentHeader}${shader.fragmentShader}`.replace('#include <emissivemap_fragment>', fragmentBody)
  }
  skin.customProgramCacheKey = () => 'creature-skin'
  return skin
}

export const createSkins = () => {
  const uniforms: SkinUniforms = { wingLift: { value: 0 }, shine: { value: 0.6 } }
  const solid = createSkin(uniforms)
  const ghostly = createSkin(uniforms)
  ghostly.transparent = true
  ghostly.opacity = 0.84
  ghostly.emissive.set('#1a2250')
  return { solid, ghostly, uniforms }
}
