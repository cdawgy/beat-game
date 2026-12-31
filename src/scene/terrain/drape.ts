import type { Material } from 'three'
import { terrainUniforms } from './heightTexture'

export const terrainShader = `
  uniform sampler2D terrainHeights;
  uniform vec4 terrainSpan;

  float terrainHeight(vec2 place) {
    ivec2 size = textureSize(terrainHeights, 0);
    vec2 texel = clamp((place - terrainSpan.xy) / terrainSpan.zw * vec2(size) - 0.5, vec2(0.0), vec2(size) - 1.001);
    ivec2 cell = ivec2(texel);
    vec2 blend = fract(texel);
    ivec2 next = min(cell + 1, size - 1);
    float near = mix(texelFetch(terrainHeights, cell, 0).r, texelFetch(terrainHeights, ivec2(next.x, cell.y), 0).r, blend.x);
    float far = mix(texelFetch(terrainHeights, ivec2(cell.x, next.y), 0).r, texelFetch(terrainHeights, next, 0).r, blend.x);
    return mix(near, far, blend.y);
  }

  vec4 drapedPosition(vec3 local) {
    vec4 placed = vec4(local, 1.0);
  #ifdef USE_INSTANCING
    placed = instanceMatrix * placed;
  #endif
    vec4 world = modelMatrix * placed;
    world.y += terrainHeight(world.xz);
    return projectionMatrix * viewMatrix * world;
  }
`

export const drape = <Draped extends Material>(material: Draped) => {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, terrainUniforms)
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', `${terrainShader}\nvoid main() {`)
      .replace('#include <project_vertex>', 'vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);\ngl_Position = drapedPosition(transformed);')
  }
  material.customProgramCacheKey = () => 'draped'
  return material
}
