import { BackSide, Mesh, ShaderMaterial, SphereGeometry, Vector3 } from 'three'
import { noiseShader } from '../scene/world/noiseShader'
import { cameraDepth, eyeHeight, landmarkSpots, placeBySight } from './composition'

const moonHeight = 62

const vertexShader = `
  varying vec3 direction;

  void main() {
    direction = position;
    vec4 seen = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = seen.xyww;
  }
`

const fragmentShader = `
  uniform float time;
  uniform float beat;
  uniform vec3 moonDirection;
  varying vec3 direction;
  ${noiseShader}

  float layeredNoise(vec2 at) {
    return smoothNoise(at) * 0.55 + smoothNoise(at * 2.1 + 5.0) * 0.3 + smoothNoise(at * 4.3 + 11.0) * 0.15;
  }

  vec3 gradient(vec3 way) {
    float height = max(way.y, 0.0);
    float warmSide = smoothstep(-0.75, 0.45, way.x);
    vec3 horizon = mix(vec3(0.22, 0.07, 0.3), vec3(0.92, 0.24, 0.17), warmSide);
    vec3 middle = mix(vec3(0.055, 0.035, 0.17), vec3(0.3, 0.055, 0.27), warmSide);
    vec3 colour = mix(horizon, middle, smoothstep(0.0, 0.14, height));
    colour = mix(colour, vec3(0.028, 0.026, 0.115), smoothstep(0.08, 0.34, height));
    return mix(colour, vec3(0.006, 0.008, 0.038), smoothstep(0.3, 0.9, height));
  }

  float starLayer(vec3 way, float density, float rarity) {
    vec2 grid = vec2(atan(way.x, -way.z), way.y) * density;
    vec2 cell = floor(grid);
    float chosen = step(rarity, scatter(cell));
    vec2 offset = fract(grid) - 0.5 - (vec2(scatter(cell + 3.0), scatter(cell + 7.0)) - 0.5) * 0.7;
    float twinkle = 0.65 + 0.35 * sin(time * (1.0 + scatter(cell + 9.0) * 3.0) + scatter(cell) * 40.0);
    return chosen * smoothstep(0.16, 0.0, length(offset)) * twinkle;
  }

  vec3 aurora(vec3 way) {
    float bearing = atan(way.x, -way.z);
    float wave = way.y - 0.55 - sin(bearing * 2.3 + time * 0.07) * 0.08 - layeredNoise(vec2(bearing * 3.0, time * 0.05)) * 0.14;
    float ribbon = smoothstep(0.0, 0.02, wave) * exp(-max(wave, 0.0) * 9.0);
    float strands = 0.35 + 0.65 * smoothNoise(vec2(bearing * 34.0 + time * 0.3, way.y * 2.0));
    vec3 tint = mix(vec3(0.05, 0.9, 0.6), vec3(0.45, 0.2, 1.0), smoothstep(0.0, 0.22, wave));
    return tint * ribbon * strands * (0.2 + beat * 0.07);
  }

  vec3 moon(vec3 way, vec3 sky) {
    vec3 side = normalize(cross(moonDirection, vec3(0.0, 1.0, 0.0)));
    vec3 up = cross(side, moonDirection);
    vec2 onDisc = vec2(dot(way, side), dot(way, up)) / 0.082;
    float facingMoon = step(0.0, dot(way, moonDirection));
    float radius = length(onDisc);
    float disc = smoothstep(1.0, 0.975, radius) * facingMoon;
    float seas = smoothstep(0.42, 0.72, layeredNoise(onDisc * 2.2 + 3.0));
    float craters = smoothstep(0.62, 0.8, smoothNoise(onDisc * 7.0));
    vec3 face = vec3(1.02, 0.86, 0.72) - seas * vec3(0.4, 0.4, 0.3) - craters * 0.1;
    face *= 0.78 + 0.22 * sqrt(max(1.0 - radius * radius, 0.0)) + onDisc.x * -0.08;
    float halo = exp(-max(radius - 1.0, 0.0) * 2.4) * 0.16 + exp(-radius * 0.5) * 0.1;
    sky += vec3(1.0, 0.55, 0.6) * halo * facingMoon * (1.0 - disc);
    return mix(sky, face, disc);
  }

  void main() {
    vec3 way = normalize(direction);
    vec3 colour = gradient(way);
    float above = smoothstep(0.03, 0.3, way.y);
    colour += vec3(0.85, 0.88, 1.0) * (starLayer(way, 90.0, 0.93) * 0.8 + starLayer(way, 34.0, 0.955) * 1.7) * above;
    colour += aurora(way);
    colour = moon(way, colour);
    float streaks = layeredNoise(vec2(atan(way.x, -way.z) * 4.0 + time * 0.012, way.y * 34.0));
    float cloudBand = smoothstep(0.52, 0.8, streaks) * smoothstep(0.015, 0.07, way.y) * smoothstep(0.24, 0.09, way.y);
    float lit = exp(-distance(way, moonDirection) * 4.0);
    vec3 cloudColour = mix(vec3(0.09, 0.035, 0.16), vec3(0.95, 0.4, 0.42), lit);
    colour = mix(colour, cloudColour, cloudBand * 0.75);
    gl_FragColor = vec4(colour, 1.0);
  }
`

export const createSky = () => {
  const uniforms = { time: { value: 0 }, beat: { value: 0 }, moonDirection: { value: new Vector3(0, 0.2, -1).normalize() } }
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms, side: BackSide, depthWrite: false })
  const mesh = new Mesh(new SphereGeometry(500, 32, 24), material)
  mesh.frustumCulled = false
  mesh.renderOrder = -10
  const moonPlace = new Vector3()

  return {
    mesh,
    moonPlace,
    arrange(aspect: number) {
      const { x, z } = placeBySight(landmarkSpots.moon, aspect)
      moonPlace.set(x, moonHeight, z)
      uniforms.moonDirection.value.set(x, moonHeight - eyeHeight, z - cameraDepth).normalize()
    },
    update(elapsed: number, beat: number) {
      uniforms.time.value = elapsed
      uniforms.beat.value = beat
    },
  }
}
