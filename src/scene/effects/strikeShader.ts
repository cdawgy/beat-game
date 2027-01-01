import { terrainShader } from '../terrain/drape'

export const strikeVertexShader = `
  ${terrainShader}
  attribute vec4 strikeState;
  attribute vec2 strikeSize;
  attribute vec4 strikeArc;
  varying vec4 state;
  varying vec2 size;
  varying vec2 spot;
  varying vec4 arc;

  void main() {
    state = strikeState;
    arc = strikeArc;
    size = strikeSize;
    spot = position.xz + 0.5;
    gl_Position = drapedPosition(position);
  }
`

export const strikeFragmentShader = `
  uniform vec3 dangerColour;
  uniform vec3 goldColour;
  uniform float beatPulse;
  uniform float paleRim;
  uniform float flashStrength;
  varying vec4 state;
  varying vec2 size;
  varying vec2 spot;
  varying vec4 arc;

  void main() {
    float isCircle = state.x;
    float progress = state.y;
    float flash = state.z;
    float isLater = step(3.5, state.w);
    float isWaiting = step(2.5, state.w) * (1.0 - isLater);
    float isGold = step(1.5, state.w) * (1.0 - step(2.5, state.w));
    float isShot = step(0.5, state.w) * (1.0 - step(1.5, state.w)) + step(4.5, state.w);
    vec3 markColour = mix(dangerColour, goldColour, isGold);

    float edgeDistance;
    float reached;
    float havenRim = 0.0;
    float isHaven = 0.0;
    if (isCircle > 1.5) {
      vec2 offset = (spot - 0.5) * size;
      float away = length(offset);
      float fromHaven = length(offset - arc.zw) - arc.x;
      float sideways = arc.y < 3.14 ? away * sin(clamp(arc.y - abs(atan(offset.x, offset.y)), -1.57, 1.57)) : 1000.0;
      float fromHollow = arc.x > 0.0 ? fromHaven : 1000.0;
      edgeDistance = min(min(size.x * 0.5 - away, fromHollow), sideways);
      if (edgeDistance < 0.0) discard;
      isHaven = step(0.01, length(arc.zw));
      reached = isHaven > 0.5 || arc.x <= 0.0 ? away / (size.x * 0.5) : (away - arc.x) / (size.x * 0.5 - arc.x);
      havenRim = isHaven > 0.5 ? 1.0 - smoothstep(0.3, 0.55, fromHollow) : 0.0;
    } else if (isCircle > 0.5) {
      float fromCentre = length(spot - 0.5) * 2.0;
      if (fromCentre > 1.0) discard;
      edgeDistance = (1.0 - fromCentre) * size.x * 0.5;
      reached = fromCentre;
    } else {
      vec2 inside = min(spot, 1.0 - spot) * size;
      edgeDistance = min(inside.x, inside.y);
      reached = spot.y;
    }

    float outlineWidth = mix(0.22, 0.09, isShot);
    float outline = 1.0 - smoothstep(outlineWidth, outlineWidth + 0.05, edgeDistance);
    float filled = 1.0 - step(progress, reached);
    float front = filled * (1.0 - smoothstep(0.0, 0.5, (progress - reached) * (isCircle > 0.5 ? size.x * 0.5 : size.y)));
    float rim = paleRim * (1.0 - isGold) * (1.0 - smoothstep(outlineWidth * 0.5, outlineWidth * 0.5 + 0.04, edgeDistance));
    rim = max(rim, havenRim);
    float lightness = mix(1.0, 0.6, isShot);

    vec3 colour = markColour * (0.72 + outline * (0.35 + beatPulse * 0.25) + front * 0.3);
    colour = mix(colour, vec3(1.0, 0.9, 0.8), rim);
    float alpha = 0.42 + filled * 0.3 + front * 0.15 + beatPulse * 0.05;
    alpha = max(alpha * mix(1.0, 0.32, isLater), outline * mix(0.98, 0.5, isLater)) * lightness;

    if (flash >= 0.0) {
      float isWide = isCircle > 1.5 ? 1.0 : arc.x;
      colour = mix(markColour * mix(1.6, 1.2, isWide), mix(vec3(3.0, 1.2, 1.0), vec3(1.25, 0.5, 0.36), isWide), flash * flash);
      alpha = sqrt(flash) * mix(mix(0.85, 0.6, isShot), mix(0.62, 0.34, isHaven) * (0.5 + 0.5 * flashStrength), isWide);
    }
    alpha *= mix(1.0, havenRim * 0.55, isWaiting);

    gl_FragColor = vec4(colour, alpha);
  }
`
