export const swathPatterns = ['crescent', 'claws', 'lash', 'coil', 'beam', 'whirl', 'flake', 'star', 'rune', 'corona', 'cracks', 'bolt', 'pool', 'sunwheel', 'wash'] as const

export type SwathPattern = (typeof swathPatterns)[number]

const shapes = `
  const float PI = 3.14159265;

  float glow(float away, float width) { return exp(-(away * away) / (width * width)); }
  float scatter(float seed) { return fract(sin(seed * 127.1) * 43758.5453); }
  float foldAngle(float angle, float parts) { float wedge = 2.0 * PI / parts; return abs(mod(angle + wedge * 0.5, wedge) - wedge * 0.5); }
  float toSegment(vec2 place, vec2 start, vec2 end) {
    vec2 offset = place - start;
    vec2 span = end - start;
    return length(offset - span * clamp(dot(offset, span) / dot(span, span), 0.0, 1.0));
  }
  float jagged(float along, float seed) {
    float cell = floor(along);
    return mix(scatter(cell + seed), scatter(cell + 1.0 + seed), fract(along)) - 0.5;
  }
`

const cuts = `
  vec3 crescent() {
    float fromCentre = length(spot);
    float share = atan(spot.x, spot.y) * side / (halfAngle * 2.0) + 0.5;
    if (fromCentre > 1.0 || share < 0.0 || share > 1.0) return vec3(0.0);
    float isRing = step(3.1, halfAngle);
    float behind = progress * 1.5 - share;
    float belly = mix(sin(PI * share), smoothstep(0.0, 0.12, behind) * (1.0 - 0.8 * clamp(behind, 0.0, 1.0)), isRing);
    float depth = (0.97 - fromCentre) / max(0.46 * pow(max(belly, 0.0), 0.75), 0.001);
    if (depth < 0.0 || depth > 1.0) return vec3(0.0);
    float shown = smoothstep(0.0, 0.05, behind) * (1.0 - smoothstep(0.3, 1.15, behind));
    float edge = exp(-depth * 8.0);
    float body = pow(1.0 - depth, 2.0) * (0.3 + 0.12 * sin(fromCentre * 120.0));
    float tip = exp(-max(behind, 0.0) * 12.0) * (1.0 - depth);
    float goldLine = grandeur * glow(depth - 0.42, 0.07) * 0.9;
    return vec3(shown * (edge * 1.2 + body + tip * 0.7 + goldLine), goldLine * 1.1, edge * 0.7 + tip * 0.4);
  }

  vec3 claws() {
    float fromCentre = length(spot);
    float share = atan(spot.x, spot.y) * side / (halfAngle * 2.0) + 0.5;
    if (fromCentre > 1.0 || share < 0.0 || share > 1.0) return vec3(0.0);
    float light = 0.0;
    float hot = 0.0;
    for (int claw = 0; claw < 3; claw++) {
      float late = float(claw) * 0.12;
      float behind = progress * 1.6 - share - late;
      float shown = smoothstep(0.0, 0.05, behind) * (1.0 - smoothstep(0.4, 1.2, behind));
      float middle = 0.92 - float(claw) * 0.22 + jagged(share * 14.0, float(claw) * 7.0) * 0.035;
      float thickness = 0.075 * sin(PI * share);
      float inside = 1.0 - smoothstep(thickness * 0.55, thickness + 0.004, abs(fromCentre - middle));
      light += inside * shown + glow(fromCentre - middle, 0.09) * shown * 0.35 * sin(PI * share);
      hot += (1.0 - smoothstep(0.0, thickness * 0.55, abs(fromCentre - middle))) * shown;
    }
    return vec3(light, grandeur * smoothstep(0.55, 1.0, hot) * 0.8, hot * 0.35);
  }
`

const serpents = `
  vec3 scales(float along, float away, float thickness) {
    float inside = 1.0 - smoothstep(thickness * 0.82, thickness, away);
    float rim = inside * smoothstep(thickness * 0.55, thickness * 0.8, away);
    float diamond = 1.0 - smoothstep(0.24, 0.3, abs(fract(along * 1.25) - 0.5) + away / max(thickness, 0.01) * 0.42);
    float haze = glow(away, thickness * 1.8) * 0.16;
    return vec3(haze + inside * 0.34 + rim * 0.9 + diamond * inside * 0.9, grandeur * diamond * inside, rim * 0.25 + diamond * inside * 0.35);
  }

  vec3 lash() {
    float along = spot.y * 0.5 + 0.5;
    float extent = progress;
    if (along > extent) return vec3(0.0);
    float metres = along * reach.y * 2.0;
    float bend = sin(metres * 1.15 - clock * 16.0) * reach.x * 0.42 * smoothstep(0.0, 0.35, along) * (1.0 - 0.6 * smoothstep(0.7, 1.0, along));
    float thickness = (0.12 + 0.42 * smoothstep(0.0, 0.7, along)) * detail;
    return scales(metres, abs(spot.x * reach.x - bend), thickness) * vec3(1.0 - smoothstep(0.75, 1.0, abs(spot.x)), 1.0, 1.0);
  }

  vec3 coil() {
    float share = fract(atan(spot.x, spot.y) * side / (2.0 * PI) + 1.0);
    float behind = progress - share;
    if (behind < 0.0) return vec3(0.0);
    float middle = reach.x * 0.86 + sin(share * 2.0 * PI * 7.0 - clock * 12.0) * 0.34;
    float thickness = (0.52 - 0.4 * clamp(behind, 0.0, 1.0)) * detail;
    return scales(share * reach.x * 5.0, abs(length(spot) * reach.x - middle), thickness) * vec3(1.0 - smoothstep(0.93, 1.0, length(spot)), 1.0, 1.0);
  }
`

const lights = `
  vec3 beam() {
    float along = spot.y * 0.5 + 0.5;
    float narrowing = mix(1.0, 0.12, progress * progress);
    float away = abs(spot.x);
    float ends = smoothstep(0.02, 0.14, along) * (1.0 - smoothstep(0.86, 1.0, along));
    float core = glow(away, 0.2 * narrowing);
    float body = glow(away, 0.5 * narrowing) * 0.38;
    float rays = pow(0.5 + 0.5 * sin(spot.x * 34.0 + sin(along * 9.0 - clock * 14.0) * 1.4), 6.0) * glow(away, 0.55 * narrowing) * 0.5;
    float twist = sin(along * reach.y * 1.6 - clock * 26.0) * 0.55 * narrowing;
    float strands = grandeur * (glow(spot.x - twist, 0.07) + glow(spot.x + twist, 0.07));
    return vec3(ends * (core * 1.2 + body + rays + strands * 0.9), strands, core * 0.75);
  }

  vec3 bolt() {
    float along = spot.y * 0.5 + 0.5;
    float metres = along * reach.y * 2.0;
    float beat = floor(clock * 24.0);
    float envelope = sin(PI * clamp(along, 0.0, 1.0));
    float first = abs(spot.x - jagged(metres * 1.1, beat * 3.7) * 1.5 * envelope);
    float second = abs(spot.x - jagged(metres * 1.6, beat * 5.3 + 40.0) * 1.9 * envelope);
    float light = glow(first, 0.09) * 1.5 + glow(first, 0.34) * 0.32 + glow(second, 0.06) * (0.6 + grandeur * 0.6);
    return vec3(light * smoothstep(0.0, 0.7, along), glow(second, 0.1) * grandeur, glow(first, 0.08) * 0.8);
  }

  vec3 corona() {
    float fromCentre = length(spot);
    float angle = atan(spot.x, spot.y);
    float outside = fromCentre - 0.7;
    float flicker = 0.5 + 0.5 * sin(angle * 9.0 + clock * 2.3) * sin(angle * 14.0 - clock * 3.1);
    float rays = step(0.0, outside) * exp(-outside * mix(26.0, 8.0, flicker));
    float rim = glow(outside, 0.03);
    float inner = step(outside, 0.0) * exp(outside * 16.0) * 0.25;
    float fade = 1.0 - smoothstep(0.88, 1.0, fromCentre);
    float jewel = grandeur * glow(length(spot - vec2(sin(clock * 1.7), cos(clock * 1.7)) * 0.7), 0.09);
    return vec3((rays * 0.6 + rim + inner + jewel * 0.9) * fade, grandeur * (rays * 0.8 + jewel), rim * 0.4 + jewel * 0.6);
  }

  vec3 sunwheel() {
    float fromCentre = length(spot);
    float angle = foldAngle(atan(spot.x, spot.y) + clock * 0.8, detail);
    float pointed = 1.0 - smoothstep(0.0, 0.03, angle * fromCentre - 0.13 * (1.0 - fromCentre) * step(0.34, fromCentre));
    float spikes = pointed * step(0.38, fromCentre) * (1.0 - fromCentre * 0.6);
    float ring = glow(fromCentre - 0.33, 0.028);
    float heart = glow(fromCentre, 0.2) * 0.6;
    float outer = grandeur * glow(fromCentre - 0.72, 0.014);
    return vec3(spikes * 0.7 + ring + heart + outer, grandeur * (spikes + outer), heart * 0.6 + ring * 0.4);
  }
`

const waters = `
  vec3 whirl() {
    float fromCentre = length(spot);
    if (fromCentre > 1.0) return vec3(0.0);
    float angle = atan(spot.x, spot.y);
    float swirl = angle * 3.0 + log(fromCentre + 0.06) * 6.5 + clock * 9.0;
    float arm = pow(0.5 + 0.5 * sin(swirl), 5.0);
    float foam = pow(0.5 + 0.5 * sin(swirl + 0.5), 26.0);
    float fade = smoothstep(0.05, 0.2, fromCentre) * (1.0 - smoothstep(0.72, 1.0, fromCentre));
    return vec3((arm * 0.45 + foam * 1.1) * fade, foam * grandeur, foam * 0.5);
  }

  vec3 wash() {
    float bowed = spot.y + spot.x * spot.x * 0.55;
    float band = pow(0.5 + 0.5 * sin(bowed * 15.0 - clock * 10.0 + sin(spot.x * 9.0) * 0.6), 9.0);
    float fade = smoothstep(-0.95, 0.5, bowed) * (1.0 - smoothstep(0.62, 0.72, bowed)) * (1.0 - smoothstep(0.75, 1.0, abs(spot.x)));
    float front = glow(bowed - 0.62, 0.06) * (1.0 - smoothstep(0.8, 1.0, abs(spot.x)));
    return vec3(band * fade * 0.6 + front * 1.1 + fade * 0.08, front * grandeur * 0.7, front * 0.5 + band * 0.25);
  }
`

const signs = `
  vec3 flake() {
    float fromCentre = length(spot);
    float angle = foldAngle(atan(spot.x, spot.y) + clock * 0.35, 6.0);
    vec2 place = vec2(cos(angle), sin(angle)) * fromCentre;
    float near = toSegment(place, vec2(0.0), vec2(0.94, 0.0));
    near = min(near, toSegment(place, vec2(0.3, 0.0), vec2(0.41, 0.19)));
    near = min(near, toSegment(place, vec2(0.52, 0.0), vec2(0.67, 0.26)));
    near = min(near, toSegment(place, vec2(0.74, 0.0), vec2(0.84, 0.17)));
    float hexagon = min(abs(place.x - 0.2), grandeur > 0.5 ? abs(place.x - 0.8) : 1.0);
    float lines = glow(near, 0.022) + glow(near, 0.075) * 0.35;
    float shown = 1.0 - smoothstep(progress * 1.05 - 0.05, progress * 1.05, fromCentre);
    float frame = glow(hexagon, 0.018) * 0.8;
    return vec3((lines + frame) * shown, grandeur * frame, glow(near, 0.02) * 0.55);
  }

  vec3 star() {
    float fromCentre = length(spot);
    float angle = foldAngle(atan(spot.x, spot.y) + clock * 0.6, detail);
    vec2 place = vec2(cos(angle), sin(angle)) * fromCentre;
    float wedge = PI / detail;
    vec2 tip = vec2(0.94, 0.0);
    vec2 notch = vec2(cos(wedge), sin(wedge)) * 0.4;
    vec2 span = notch - tip;
    float inward = (span.y * (tip.x - place.x) + span.x * place.y) / length(span);
    float outline = glow(inward, 0.03) + glow(inward, 0.1) * 0.4;
    float inside = smoothstep(0.0, 0.03, inward);
    float second = grandeur * glow(inward - 0.14, 0.018);
    return vec3(outline + inside * 0.14 + second, second + outline * grandeur * 0.35, glow(inward, 0.025) * 0.6);
  }

  vec3 rune() {
    float fromCentre = length(spot);
    float angle = atan(spot.x, spot.y);
    float ring = glow(fromCentre - 0.9, 0.022);
    float turning = cos(foldAngle(angle + clock * 0.9, 6.0)) * fromCentre;
    float hexagon = glow(turning - 0.68, 0.022);
    float ticks = step(0.76, fromCentre) * step(fromCentre, 0.86) * step(0.6, fract((angle - clock * 0.5) * 24.0 / (2.0 * PI)));
    vec2 place = spot * 1.9 + vec2(0.28, 0.0);
    float near = toSegment(place, vec2(0.0, -0.85), vec2(0.0, 0.85));
    near = min(near, toSegment(place, vec2(0.0, 0.85), vec2(0.34, 0.45)));
    near = min(near, toSegment(place, vec2(0.34, 0.45), vec2(0.66, 0.85)));
    near = min(near, toSegment(place, vec2(0.0, -0.85), vec2(0.34, -0.45)));
    near = min(near, toSegment(place, vec2(0.34, -0.45), vec2(0.66, -0.85)));
    float glyph = glow(near, 0.075) + glow(near, 0.2) * 0.3;
    float light = ring + hexagon * (0.35 + detail * 0.65) + ticks * 0.4 * detail + glyph * (0.35 + detail) + (1.0 - smoothstep(0.0, 0.9, fromCentre)) * 0.12 * detail;
    return vec3(light, grandeur * (ring + hexagon + ticks), glyph * detail * 0.5);
  }

  vec3 cracks() {
    float fromCentre = length(spot);
    float angle = atan(spot.x, spot.y);
    float bent = angle + jagged(fromCentre * 7.0, floor(detail * 90.0)) * 0.75;
    float away = foldAngle(bent + detail * 6.0, 7.0) * fromCentre;
    float finer = foldAngle(angle + jagged(fromCentre * 9.0, 31.0) * 0.9 + detail * 3.0, 11.0) * fromCentre;
    float shown = (1.0 - smoothstep(progress * 0.9, progress, fromCentre)) * (1.0 - smoothstep(0.6, 1.0, fromCentre));
    float width = 0.05 * (1.0 - fromCentre) + 0.012;
    float light = glow(away, width) + glow(finer, width * 0.6) * step(0.3, fromCentre) * 0.6 + glow(away, width * 4.0) * 0.18;
    return vec3(light * shown, grandeur * glow(finer, width), glow(away, width * 0.5) * 0.35);
  }

  vec3 pool() {
    float fromCentre = length(spot);
    float angle = atan(spot.x, spot.y);
    float rim = 0.9 + 0.07 * sin(angle * 5.0 + clock * 2.0) * detail;
    return vec3(1.0 - smoothstep(rim - 0.35, rim, fromCentre), 0.0, 0.0);
  }
`

const choice = swathPatterns.map((name, index) => `if (pattern < ${index}.5) return ${name}();`).join('\n    ')

export const swathPatternShader = `
  ${shapes}
  ${cuts}
  ${serpents}
  ${lights}
  ${waters}
  ${signs}
  vec3 drawPattern() {
    ${choice}
    return vec3(0.0);
  }
`
