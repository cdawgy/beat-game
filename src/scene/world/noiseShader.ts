export const noiseShader = `
  float scatter(vec2 seed) {
    return fract(sin(dot(seed, vec2(12.9898, 78.233))) * 43758.5453);
  }

  float smoothNoise(vec2 place) {
    vec2 cell = floor(place);
    vec2 blend = smoothstep(0.0, 1.0, fract(place));
    float near = mix(scatter(cell), scatter(cell + vec2(1.0, 0.0)), blend.x);
    float far = mix(scatter(cell + vec2(0.0, 1.0)), scatter(cell + vec2(1.0, 1.0)), blend.x);
    return mix(near, far, blend.y);
  }
`
