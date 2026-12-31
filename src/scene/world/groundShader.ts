import { fallFragmentShader, fallVertexShader } from './fallingGround'
import { noiseShader } from './noiseShader'
import { tileRadius } from './tiles'

export const shownShockwaves = 6

export const groundVertexShader = `
  #include <fog_pars_vertex>
  attribute vec4 tileTraits;
  attribute float rockiness;
  attribute vec3 eastDrops;
  attribute vec3 westDrops;
  varying vec3 dropsEast;
  varying vec3 dropsWest;
  uniform float beat;
  uniform float intensity;
  uniform vec2 playerPlace;
  uniform vec4 shockwaves[${shownShockwaves}];
  uniform vec3 waveColour;
  uniform vec3 palette[3];
  varying vec2 onTile;
  varying vec2 tileCentre;
  varying vec4 traits;
  varying float rocky;
  varying float below;
  varying vec3 flashGlow;
  varying vec3 waveGlow;
  varying float facesUp;
  ${noiseShader}
  #if CLIMB
  attribute vec3 climbTraits;
  varying vec4 climbing;
  ${fallVertexShader}
  #endif

  vec3 paletteColourFor(float choice) {
    if (choice < 0.333) return palette[0];
    if (choice < 0.666) return palette[1];
    return palette[2];
  }

  void main() {
    vec3 tilePlace = instanceMatrix[3].xyz;
    onTile = position.xz;
    tileCentre = tilePlace.xz;
    traits = tileTraits;
    rocky = rockiness;
    dropsEast = eastDrops;
    dropsWest = westDrops;
    below = -position.y;
    facesUp = step(0.5, normal.y);
    float beatNumber = mod(floor(beat), 97.0);
    float isLit = step(0.978 - intensity * 0.05, scatter(tilePlace.xz * 0.173 + beatNumber * 0.371)) * (1.0 - step(1.5, tileTraits.x) * step(tileTraits.x, 2.5));
    float flash = isLit * exp(-fract(beat) * 3.2) * (0.45 + intensity * 0.4);
    flashGlow = paletteColourFor(scatter(tilePlace.zx * 0.291 + beatNumber * 0.113)) * flash;
    float lift = flash * 0.08;
    waveGlow = vec3(0.0);
    for (int i = 0; i < ${shownShockwaves}; i++) {
      float gap = distance(tilePlace.xz, shockwaves[i].xy) - shockwaves[i].z;
      float crest = exp(-gap * gap / 1.6) * shockwaves[i].w;
      lift += crest * 0.2;
      waveGlow += waveColour * crest * 0.45;
    }
    vec3 placed = position + tilePlace;
    placed.y += min(lift, 0.18);
  #if CLIMB
    float wave = fallWaveAt(tilePlace.xz);
    climbing = vec4(wave, climbTraits);
    if (position.y < -1.0) {
      below = climbTraits.x;
      placed.y = tilePlace.y - climbTraits.x;
    }
    placed = fallMoved(placed, tilePlace, wave);
  #endif
    vec2 fromPlayer = placed.xz - playerPlace;
    waveGlow += waveColour * exp(-dot(fromPlayer, fromPlayer) / 6.0) * 0.11;
    vec4 mvPosition = modelViewMatrix * vec4(placed, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`

const surfaceShader = `
  vec3 dressSurface(vec3 stone, vec2 place, float land) {
    float walkable = 1.0 - step(1.5, land) * step(land, 2.5);
  #if SURFACE == 0
    float trail = smoothstep(0.6, 0.72, smoothNoise(place * 0.09 + 41.0)) * step(land, 0.5) * (1.0 - traits.w);
    return mix(stone, accentColour * (0.7 + scatter(tileCentre) * 0.5), trail * 0.8);
  #elif SURFACE == 1
    float climb = clamp((mapSpan.x - place.y) / (mapSpan.x - mapSpan.y), 0.0, 1.0);
    float drift = smoothNoise(place * 0.11) * 0.75 + smoothNoise(place * 0.6) * 0.25;
    float snow = smoothstep(0.0, 0.16, drift - (0.78 - climb * 0.3 - traits.y * 0.05));
    return mix(stone, accentColour * (0.85 + smoothNoise(place * 1.7) * 0.25), snow * step(land, 2.5));
  #elif SURFACE == 2
    float crack = smoothstep(0.035, 0.0, abs(smoothNoise(place * 0.75) - 0.5));
    float moss = smoothstep(0.58, 0.75, smoothNoise(place * 0.13 + 9.0));
    return mix(stone, accentColour, moss * 0.45 * walkable) * (1.0 - crack * 0.5);
  #elif SURFACE == 3
    float root = smoothstep(0.035, 0.0, abs(smoothNoise(place * 0.2) - 0.5));
    float fleck = step(0.985, scatter(floor(place * 4.0))) * step(0.55, smoothNoise(place * 0.4));
    return mix(stone, accentColour, root * 0.85 * walkable) + vec3(0.02, 0.16, 0.15) * fleck * (0.5 + beatGlow);
  #else
    float warp = smoothNoise(place * 1.1) * 0.12;
    float crack = smoothstep(0.02, 0.0, abs(smoothNoise(place * 0.21) - 0.5 + warp - 0.06)) * smoothstep(0.45, 0.7, smoothNoise(place * 0.05 + 3.0));
    return stone + accentColour * crack * (0.12 + beatGlow * 0.3) * walkable;
  #endif
  }
`

export const groundFragmentShader = `
  #include <fog_pars_fragment>
  uniform float seconds;
  uniform float beat;
  uniform vec2 arenaCentre;
  uniform vec2 mapSpan;
  uniform vec3 pathColour;
  uniform vec3 patchColour;
  uniform vec3 accentColour;
  uniform vec3 hillColour;
  uniform vec3 rockColour;
  uniform vec3 crestColour;
  uniform vec3 shoreColour;
  uniform vec3 bedColour;
  uniform vec3 arenaColour;
  uniform vec3 arenaPatchColour;
  varying vec2 onTile;
  varying vec2 tileCentre;
  varying vec4 traits;
  varying float rocky;
  varying float below;
  varying vec3 flashGlow;
  varying vec3 waveGlow;
  varying float facesUp;
  varying vec3 dropsEast;
  varying vec3 dropsWest;
  ${noiseShader}

  vec2 stepShade(float drop, float x, float z) {
    float near = smoothstep(0.6, 0.86, dot(onTile, vec2(x, z)) / ${(tileRadius * 0.84).toFixed(3)});
    return near * vec2(smoothstep(0.12, 0.6, drop), smoothstep(0.12, 0.6, -drop));
  }

  vec2 stepsAround() {
    vec2 side = max(max(stepShade(dropsEast.x, 1.0, 0.0), stepShade(dropsEast.y, 0.5, 0.866)), stepShade(dropsEast.z, -0.5, 0.866));
    vec2 other = max(max(stepShade(dropsWest.x, -1.0, 0.0), stepShade(dropsWest.y, -0.5, -0.866)), stepShade(dropsWest.z, 0.5, -0.866));
    return max(side, other);
  }

  float beatGlow;
  ${surfaceShader}
  #if CLIMB
  uniform vec2 fallCracks;
  uniform vec2 litPath;
  uniform vec3 fallColour;
  uniform vec3 undersideColour;
  uniform vec3 depthsColour;
  varying vec4 climbing;
  ${fallFragmentShader}
  #endif

  void main() {
    beatGlow = exp(-fract(beat) * 3.0);
    float land = traits.x;
    float height = traits.y;
    vec2 folded = abs(onTile) / ${(tileRadius * 0.97).toFixed(3)};
    float fromMiddle = max(folded.x, folded.x * 0.5 + folded.y * 0.866) / 0.866;
    float edge = smoothstep(0.76, 0.98, fromMiddle);
    vec2 place = tileCentre + onTile;
    float blotch = smoothNoise(place * 0.21) - 0.5;
    float patchiness = smoothstep(0.4, 0.66, smoothNoise(tileCentre * 0.11) * 0.7 + scatter(tileCentre) * 0.3);
    vec3 stone = mix(pathColour, patchColour, patchiness);
    stone = mix(stone, hillColour, smoothstep(0.4, 3.4, height + blotch * 2.2));
    stone = mix(stone, shoreColour, smoothstep(0.08, 0.42, traits.w + blotch * 0.3) * step(land, 1.5));
    stone = mix(stone, rockColour, smoothstep(0.2, 0.75, rocky + blotch * 0.7) * 0.85 * step(land, 1.5));
    if (land > 1.5 && land < 2.5) stone = mix(rockColour, crestColour, smoothstep(2.5, 9.0, height + blotch * 4.0) * 0.75);
    if (land > 2.5 && land < 3.5) stone = bedColour * (0.8 + smoothNoise(place * 1.6) * 0.45);
    if (land > 3.5) {
      float arenaRing = smoothstep(2.0, 0.0, abs(distance(tileCentre, arenaCentre) - 14.0));
      stone = mix(arenaColour, arenaPatchColour, max(patchiness * 0.6, arenaRing));
    }
    float grain = smoothNoise(place * 2.3) * 0.6 + smoothNoise(place * 6.0) * 0.4;
    stone *= 0.72 + scatter(tileCentre.yx) * 0.26 + grain * 0.28;
    stone = dressSurface(stone, place, land);
    stone *= land > 3.5 ? 1.0 : land > 1.5 && land < 2.5 ? 0.9 + scatter(tileCentre) * 0.3 : clamp(0.8 + height * 0.15 + traits.z * 0.35, 0.55, 1.65);
    float sunward = dot(normalize(onTile + 0.0001), vec2(-0.6, 0.8));
    vec3 top = stone * (1.0 + edge * sunward * 0.45);
    vec2 steps = stepsAround();
    top *= 1.0 + steps.x * 0.55 - steps.y * 0.45;
    top += flashGlow * (0.13 + edge * 0.5);
    top += waveGlow * (0.34 + edge * 0.8);
    float lip = smoothstep(0.22, 0.0, below);
    vec3 side = stone * (0.22 + lip * 0.55 + 0.18 * smoothstep(4.0, 0.0, below)) + (flashGlow + waveGlow) * 0.12;
  #if CLIMB
    float wave = climbing.x;
    float stands = step(0.5, wave) * step(fallNow.x + 0.5, wave);
    float warned = stands * step(abs(wave - fallNow.z), 0.5) * fallNow.w;
    float cracked = stands * smoothstep(wave - 1.0, wave - 0.4, fallCracks.x - scatter(tileCentre * 0.7) * 0.4);
    float rim = smoothstep(0.84, 0.99, fromMiddle);
    float fissure = smoothstep(0.05, 0.0, abs(smoothNoise(place * 0.55 + 13.0) - 0.5)) * smoothstep(0.2, 0.75, cracked);
    float throb = 0.4 + beatGlow * 0.9 + fallCracks.y * 0.5;
    vec3 glowing = fallColour * cracked * (rim * 0.95 + fissure * 0.8) * throb;
    glowing += fallColour * warned * (0.22 + beatGlow * 0.5 + rim * 0.9);
    float bolt = smoothstep(0.07, 0.0, abs(smoothNoise(place * 0.3 + floor(tileCentre / 7.0) * 0.61) - 0.5));
    glowing += mix(fallColour, vec3(1.0), 0.6) * warned * fallLight.z * bolt * (0.6 + beatGlow * 2.2);
    float falls = step(0.001, fallFade);
    glowing += mix(fallColour, vec3(1.0), 0.5) * falls * (fallLight.y * (0.6 + fallFade * 2.4) + fallLight.z * (1.0 - fallFade) * 1.6);
    float onPath = step(abs(climbing.z - litPath.x), 0.5) * step(0.5, climbing.z) * litPath.y;
    float chase = pow(1.0 - fract(beat * 0.5 - climbing.w * 5.0), 3.0);
    glowing += fallColour * onPath * (0.05 + rim * 0.3 + chase * (0.22 + rim * 0.5));
    top += glowing * fallComfort.y;
    side = mix(side, undersideColour * (0.3 + lip * 0.5 + scatter(tileCentre) * 0.14), smoothstep(0.2, 1.6, below));
    side = mix(side, depthsColour, smoothstep(2.5, 15.0, below) * 0.72);
    side += glowing * 0.25 * fallComfort.y * lip;
    fallAway(warned * fallLight.w);
  #endif
    gl_FragColor = vec4(mix(side, top, facesUp), 1.0);
    #include <fog_fragment>
  }
`
