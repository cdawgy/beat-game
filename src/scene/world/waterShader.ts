import { noiseShader } from './noiseShader'
import { tileRadius } from './tiles'

export const waterVertexShader = `
  #include <fog_pars_vertex>
  attribute vec3 eastEdges;
  attribute vec3 westEdges;
  varying vec3 east;
  varying vec3 west;
  varying vec2 onTile;
  varying vec2 place;

  void main() {
    east = eastEdges;
    west = westEdges;
    onTile = position.xz;
    vec4 world = instanceMatrix * vec4(position, 1.0);
    place = world.xz;
    vec4 mvPosition = modelViewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

export const waterFragmentShader = `
  #include <fog_pars_fragment>
  uniform float beat;
  uniform float seconds;
  uniform vec3 deepColour;
  uniform vec3 glintColour;
  uniform vec3 shallowColour;
  uniform vec3 foamColour;
  varying vec3 east;
  varying vec3 west;
  varying vec2 onTile;
  varying vec2 place;
  ${noiseShader}

  float towards(float isEdge, float x, float z) {
    return isEdge * dot(onTile, vec2(x, z)) / ${(tileRadius * 0.866).toFixed(3)};
  }

  float nearEdge() {
    float side = max(max(towards(east.x, 1.0, 0.0), towards(east.y, 0.5, 0.866)), towards(east.z, -0.5, 0.866));
    float other = max(max(towards(west.x, -1.0, 0.0), towards(west.y, -0.5, -0.866)), towards(west.z, 0.5, -0.866));
    return clamp(max(side, other), 0.0, 1.0);
  }

  float ridge(vec2 at, float width) {
    return smoothstep(width, 0.0, abs(smoothNoise(at) - 0.5));
  }

  void main() {
    float pulse = exp(-fract(beat) * 3.0);
    float edge = nearEdge();
    float wobble = smoothNoise(place * 1.7 + seconds * 0.6);
  #if DEEP == 1
    #if STYLE == 4
      vec2 flow = place * 0.16 + vec2(sin(place.y * 0.07 + seconds * 0.3), seconds * 0.11);
      float churn = smoothNoise(flow) * 0.65 + smoothNoise(flow * 3.0 + seconds * 0.2) * 0.35;
      float vein = smoothstep(0.14, 0.0, abs(churn - 0.5));
      vec3 colour = mix(deepColour * (0.55 + churn * 0.8), glintColour, vein * (0.75 + pulse * 0.25));
    #else
      float swell = sin(place.x * 0.34 + place.y * 0.22 + seconds * 0.9 + smoothNoise(place * 0.13 + seconds * 0.05) * 5.0);
      vec3 colour = deepColour * (0.82 + swell * 0.22);
      vec2 sparkAt = place * 2.4 + vec2(seconds * 0.5, 0.0);
      float spark = step(0.98, scatter(floor(sparkAt))) * smoothstep(0.45, 0.1, length((fract(sparkAt) - 0.5) * vec2(0.6, 1.6))) * pow(0.5 + 0.5 * sin(seconds * 3.0 + scatter(floor(place * 2.4)) * 30.0), 6.0);
      colour += glintColour * (spark * 0.9 + pow(max(swell, 0.0), 12.0) * 0.16 + pulse * 0.035);
    #endif
    float dropOff = smoothstep(0.45, 1.0, edge);
    colour = mix(colour, shallowColour * 0.55, dropOff * 0.5);
    colour = mix(colour, foamColour, smoothstep(0.88, 0.96, edge + (wobble - 0.5) * 0.08) * 0.35);
    gl_FragColor = vec4(colour, 1.0);
  #else
    float ripples = ridge(place * 0.85 + vec2(seconds * 0.35, -seconds * 0.2), 0.07) + ridge(place * 1.4 - vec2(seconds * 0.25, seconds * 0.3), 0.05) * 0.6;
    float surf = smoothstep(0.8, 0.9, edge + (wobble - 0.5) * 0.34 + sin(seconds * 2.0 + place.x + place.y) * 0.05 + pulse * 0.08);
    float lap = smoothstep(0.08, 0.0, abs(edge - fract(-seconds * 0.45) * 0.7 - 0.2)) * step(0.05, edge);
    #if STYLE == 4
      float cracks = ridge(place * 0.75 + 4.0, 0.055);
      vec3 colour = mix(shallowColour * (0.7 + wobble * 0.5), glintColour, cracks * (0.55 + pulse * 0.45));
      colour = mix(colour, foamColour, surf * 0.55);
      float alpha = 1.0;
    #elif STYLE == 1
      float cracks = max(ridge(place * 0.45, 0.022), ridge(place * 0.9 + 17.0, 0.02));
      float sheen = pow(0.5 + 0.5 * sin((place.x + place.y) * 0.5 + smoothNoise(place * 0.2) * 4.0), 8.0);
      vec3 colour = shallowColour * (0.86 + wobble * 0.2) + vec3(0.2) * sheen;
      colour = mix(colour, foamColour, max(cracks * 0.9, surf));
      float alpha = 0.66 + cracks * 0.3 + surf * 0.3;
    #else
      vec3 colour = shallowColour * (0.92 + wobble * 0.2 + pulse * 0.1);
      colour = mix(colour, foamColour, clamp(ripples * 0.4 + lap * 0.3 + surf * 0.6, 0.0, 1.0));
      float alpha = clamp(0.4 + ripples * 0.22 + lap * 0.18 + surf * 0.35, 0.0, 0.88);
    #endif
    gl_FragColor = vec4(colour, alpha);
  #endif
    #include <fog_fragment>
  }
`
