import { terrainShader } from '../terrain/drape'

export const strikeVertexShader = `
  ${terrainShader}
  attribute vec4 strikeState;
  attribute vec2 strikeSize;
  varying vec4 state;
  varying vec2 size;
  varying vec2 spot;

  void main() {
    state = strikeState;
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
  varying vec4 state;
  varying vec2 size;
  varying vec2 spot;

  void main() {
    float isCircle = state.x;
    float progress = state.y;
    float flash = state.z;
    float isGold = step(1.5, state.w);
    float isShot = state.w * (1.0 - isGold);
    vec3 markColour = mix(dangerColour, goldColour, isGold);

    float edgeDistance;
    float reached;
    if (isCircle > 0.5) {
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
    float lightness = mix(1.0, 0.6, isShot);

    vec3 colour = markColour * (0.72 + outline * (0.35 + beatPulse * 0.25) + front * 0.3);
    colour = mix(colour, vec3(1.0, 0.9, 0.8), rim);
    float alpha = 0.42 + filled * 0.3 + front * 0.15 + beatPulse * 0.05;
    alpha = max(alpha, outline * 0.98) * lightness;

    if (flash >= 0.0) {
      colour = mix(markColour * 1.6, vec3(3.0, 1.2, 1.0), flash * flash);
      alpha = sqrt(flash) * mix(0.85, 0.6, isShot);
    }

    gl_FragColor = vec4(colour, alpha);
  }
`
