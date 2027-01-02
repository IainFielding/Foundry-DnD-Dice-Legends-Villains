/** What moves on the sets for D&D's notable characters, by set. They're written like the ones in index.mjs. */
export const CHARACTERS = {
  /* ---- Legends ---- */
  mordenkainen: /* glsl */`
    // The Balance he keeps: the blue of his cloak and the plum of its lining turn round each other, always in equal parts, and
    // the Circle of Eight goes round the die itself: see ORBITS
    float r = length(q), a = atan(q.y, q.x);
    vec3 air = dndCloud(vec3(spot / 24.0, (time * 0.07) + (side.x * 9.0)));
    float turn = a + (r * 1.1) - (time * 0.16) - (side.y * 6.2832);
    float seam = sin(turn) * r * dndReach * 0.72;
    float half_ = smoothstep(-0.4, 0.4, seam);
    vec3 blue = mix(#0a2444, #1f6490, smoothstep(0.2, 0.8, air.x));
    vec3 plum = mix(#300c34, #84306c, smoothstep(0.2, 0.8, air.y));
    paint = mix(plum, blue, half_);
    // The gold arcs that are sewn along the hem of his robe
    vec2 hem = abs(fract((spot + (side.xz * 40.0)) / 26.0) - 0.5) * 26.0;
    float sewn = max(dndLine(length(hem) - 14.5, 0.32), dndLine(length(hem) - 11.5, 0.32));
    paint = mix(paint, #c89a48, sewn * 0.45 * smoothstep(0.90, 1.05, r));
    float gold = dndLine(seam, 0.75);
    paint = mix(paint, mix(#c08830, #ffe09c, air.z), gold);
    // The ring their lights went round
    float ring = (r - 0.84) * dndReach;
    paint = mix(paint, #d8a850, dndLine(ring, 0.30) * 0.8);
    shine = #ffc060 * gold * 0.08;`,
  bigby: /* glsl */`
    // Bigby's Hand, of see-through force: one on each side, that clenches and lets go
    vec3 air = dndCloud((dndDeep(20.0) / 34.0) + (vec3(0.3, 0.2, -0.3) * time * 0.12));
    paint = mix(#4c1430, #a83c60, smoothstep(0.2, 0.8, air.x));
    // It's wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.14, 0.46);
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.0, 0.26);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.46);
    else if ( dndReach > 50.0 ) where = vec3(-0.68, 0.66, 0.31);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.89, 0.30);
    dndUnit = where.z * dndReach;
    float clench = smoothstep(-0.25, 0.25, sin((time * 0.8) + (side.x * 9.0)));
    vec2 at = (q - where.xy) / where.z;
    float open = dndIcon(@open-palm, at), fist = dndIcon(@mailed-fist, at * 1.12), hand = mix(open, fist, clench);
    float flow = 0.5 + (0.5 * sin((at.y * 2.0) - (time * 1.8)));
    float halo = exp(-dot(at, at) * 1.3);
    paint = mix(paint, #48a8e0, halo * 0.35);
    paint = mix(paint, mix(#78d8f8, #f0ffff, flow), hand * 0.95);
    shine = #40b8f0 * ((halo * 0.10) + (hand * (0.12 + (flow * 0.18))));`,
  tasha: /* glsl */`
    // Iggwilv, the Witch Queen: ribbons of magic in a violet night
    vec3 bend = dndCloud(vec3(spot / 34.0, (time * 0.12) + (side.x * 9.0)));
    paint = mix(#140c30, #38206c, smoothstep(0.2, 0.8, bend.y));
    // Dice with small sides only have two, and they bend less
    bool small = dndReach < 46.0;
    for ( int i = 0; i < 3; i++ ) {
      if ( small && i == 1 ) continue;
      float n = float(i);
      float away = q.y - (sin((q.x * (small ? 1.3 : 2.2)) + (time * mix(0.5, 0.9, n / 2.0)) + (n * 2.1) + (side.y * 6.0)) * 0.75) - ((bend.x - 0.5) * 1.3);
      float one = exp(-away * away * 90.0), core = exp(-away * away * 1400.0);
      vec3 tone = i == 0 ? #ff58b0 : i == 1 ? #ff9c38 : #58e0b8;
      paint = mix(paint, tone, one * 0.65);
      paint = mix(paint, #fff4e0, core * 0.9);
      shine += tone * ((one * 0.18) + (core * 0.4));
    }`,
  elminster: /* glsl */`
    // Pipe smoke, blown in rings that widen as they drift up, over the Weave's blue
    vec3 room_ = dndCloud(vec3(spot / 30.0, (time * 0.07) + (side.x * 9.0)));
    paint = mix(#223650, #54789c, smoothstep(0.2, 0.8, room_.x));
    vec2 at = spot + ((room_.xy - 0.5) * 9.0);
    float smoke = 0.0;
    for ( int i = 0; i < 5; i++ ) {
      float turn = (time * 0.085) + (float(i) * 0.2) + side.y, go = floor(turn), life = fract(turn);
      vec3 own = dndHash(vec3(go, float(i), side.z * 20.0));
      vec2 from = vec2((own.x - 0.5) * 60.0 + (sin(life * 4.0) * 5.0), mix(-46.0, 46.0, life));
      vec2 off = (at - from) * vec2(1.0, 1.7);
      float wide = mix(3.0, 17.0, sqrt(life));
      smoke = max(smoke, exp(-abs(length(off) - wide) / mix(1.1, 2.8, life)) * smoothstep(0.0, 0.1, life) * smoothstep(1.0, 0.55, life));
    }
    paint = mix(paint, #f0f0e4, smoke * 0.88);
    vec3 which;
    float star = 1.0 - smoothstep(0.03, 0.12, dndSpeck(dndDeep(9.0) / 16.0, which));
    star *= step(0.35, which.x) * (0.4 + (0.6 * pow(0.5 + (0.5 * sin((time * 1.3) + (which.z * 40.0))), 2.0))) * (1.0 - smoke);
    paint = mix(paint, #a8dcff, star);
    shine = #80c8ff * star * 0.7;`,
  drizzt: /* glsl */`
    // Twinkle and Icingdeath: two blades crossing in the dark of the Underdark
    paint = mix(#08080f, #28243c, dndCloud(vec3((spot + (side.xy * 60.0)) / 17.0, 2.0)).x);
    float light = 0.0;
    vec3 tone = vec3(0.0);
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), turn = (time * 0.42) + (n * 0.14) + side.x, go = floor(turn), since = fract(turn);
      vec3 own = dndHash(vec3(go, side.yz * 20.0));
      // Each cut bends like a scimitar's
      vec2 at = dndTurn(spot, ((own.x - 0.5) * 1.2) + (n * 1.7) + 0.7);
      float bow = at.y - (at.x * at.x * 0.010 * (n < 0.5 ? 1.0 : -1.0)) - ((own.y - 0.5) * 16.0);
      float head = mix(-75.0, 75.0, smoothstep(0.0, 0.16, since));
      float behind = smoothstep(head, head - 5.0, at.x) * exp(-max(since - 0.10, 0.0) * 4.2);
      float wide = 2.0 * (1.0 - smoothstep(20.0, 75.0, abs(at.x)));
      float cut = dndLine(bow, wide) * behind * step(0.1, wide), halo = exp(-abs(bow) / 4.0) * behind;
      vec3 blade = i == 0 ? #60b0ff : #a8fff0;
      paint = mix(paint, blade, halo * 0.6);
      paint = mix(paint, #ffffff, cut);
      tone += blade * ((cut * 0.9) + (halo * 0.35));
    }
    shine = tone;
    rim = #6c60b0;
    glow = tone * 0.8;`,
  raistlin: /* glsl */`
    // Hourglass eyes, that see all things wither, in golden skin and red robes
    float fold = sin((spot.x * 0.13) + (sin((spot.y * 0.045) + (time * 0.35) + (side.x * 6.0)) * 1.8));
    paint = mix(#380408, #a01420, smoothstep(-1.0, 1.0, fold));
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 30.0, which);
    // Every so often each one turns over
    float turn = (time * 0.13) + which.x, since = fract(turn);
    at = dndTurn(at, smoothstep(0.0, 0.10, since) * 3.14159);
    float glass = dndIcon(@hourglass, at);
    float sand = smoothstep(0.10, 1.0, since);
    float upper = step(abs(at.x), (abs(at.y) * 0.60) + 0.03) * step(abs(at.y), 0.62) * step(0.10, since);
    // It has turned over, so "up" is now down the picture
    float up = -at.y;
    float full = up > 0.0 ? step(up, mix(0.58, 0.03, sand)) : step(up, mix(-0.62, -0.18, sand));
    float stream = step(abs(at.x), 0.035) * step(up, 0.05) * step(-0.6, up) * step(since, 0.97) * step(0.12, since);
    paint = mix(paint, #f0c050, glass);
    paint = mix(paint, #fff0b0, max(upper * full, stream) * 0.95);
    shine = #ffb830 * ((glass * 0.10) + (max(upper * full, stream) * 0.30));`,
  jarlaxle: /* glsl */`
    // His cloak of every colour, and the great feather in his hat
    float across = (spot.x * 0.75) + (abs(fract((spot.y / 26.0) + side.y) - 0.5) * 26.0) + (side.x * 60.0);
    float band = (across / 7.0) - (time * 0.35), stripe = floor(band);
    vec3 hue = 0.5 + (0.5 * cos(6.2832 * ((stripe * 0.13) + (side.z * 0.5) + vec3(0.0, 0.36, 0.70))));
    float sheen = 0.5 + (0.5 * sin((spot.y * 0.10) + (time * 1.1) + (stripe * 0.7)));
    paint = mix(hue * hue, hue, sheen) * mix(0.42, 0.95, sheen);
    paint = mix(#140820, paint, smoothstep(0.0, 0.10, min(fract(band), 1.0 - fract(band))));
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0) + vec2(sin(time * 0.6) * 4.0, time * 1.6), 34.0, which);
    at = dndTurn(at, ((which.x - 0.5) * 2.0) + (sin((time * 0.9) + (which.y * 6.0)) * 0.3));
    float plume = dndIcon(@feather, at) * step(0.25, which.z);
    paint = mix(paint, mix(#fff8f0, #d860e8, smoothstep(-0.2, 0.9, at.y)), plume);
    shine = hue * pow(sheen, 6.0) * 0.14 * (1.0 - plume);`,
  bahamut: /* glsl */`
    // The Platinum Dragon's scales, with a pearly light passing over them
    vec3 bend = dndCloud(vec3(spot / 40.0, (time * 0.06) + (side.x * 9.0)));
    float sheen = (dot(spot, vec2(0.014, 0.010)) + (bend.x * 0.9)) - (time * 0.10);
    vec3 pearl = 0.5 + (0.5 * cos(6.2832 * (sheen + vec3(0.0, 0.33, 0.67))));
    vec2 cell;
    float far = dndScales((spot + (side.yx * 70.0)) / vec2(8.5, 8.5), cell);
    paint = mix(#c8d0dc, #ffffff, smoothstep(0.9, 0.1, far));
    paint = mix(paint, pearl, 0.16);
    paint = mix(paint, #8c98ac, smoothstep(0.88, 0.99, far) * 0.75);
    paint = mix(paint, #ffffff, pow(0.5 + (0.5 * sin(sheen * 6.2832 * 1.5)), 8.0) * 0.8);
    shine = vec3(0.05) * pearl;`,
  ravenqueen: /* glsl */`
    // Black feathers falling through the Shadowfell's snow
    float wind = dndCloud(vec3(spot / 34.0, (time * 0.10) + (side.x * 9.0))).x;
    paint = mix(#30344c, #8c94b8, smoothstep(0.25, 0.75, wind));
    vec3 which;
    vec2 far = dndPlace(spot + (side.xy * 90.0) + vec2(sin(time * 0.5) * 3.0, time * 3.0), 19.0, which);
    paint = mix(paint, #2c3048, dndIcon(@feather, dndTurn(far, (which.x * 6.28) + (sin((time * 0.9) + (which.y * 9.0)) * 0.6))) * 0.8);
    vec2 near = dndPlace(spot + (side.yz * 90.0) + vec2(sin(time * 0.4) * 6.0, time * 6.0), 37.0, which);
    near = dndTurn(near, (which.x * 6.28) + (sin((time * 0.8) + (which.y * 9.0)) * 0.7));
    float plume = dndIcon(@feather, near), sheen = pow(0.5 + (0.5 * sin((near.y * 3.0) + (time * 1.3) + (which.z * 6.0))), 4.0);
    paint = mix(paint, mix(#06060c, #5c3c9c, sheen * 0.8), plume);
    float flake = 1.0 - smoothstep(0.03, 0.10, dndSpeck((dndDeep(4.0) + (vec3(0.2, 0.8, 0.35) * time * 4.5)) / 9.0, which));
    paint = mix(paint, #dce4ff, flake * step(0.4, which.x) * (1.0 - plume));
    shine = #6848c0 * plume * sheen * 0.20;`,
  ladyofpain: /* glsl */`
    // The Lady of Pain: her still, masklike face in its mantle of bronze blades, green with verdigris. She never moves, but the blades' shadows do
    // Coins only have the blades
    vec2 f = q;
    float face = step(dndReach, 80.0);
    float smoke = dndCloud(vec3(spot / 24.0, (time * 0.08) + (side.x * 9.0))).x;
    paint = mix(#100c14, #34262f, smoothstep(0.2, 0.8, smoke));
    vec2 hub = vec2(0.0, 0.20);
    for ( int i = 0; i < 3; i++ ) {
      // Their shadow, then the blades behind, then the ones in front, between those
      float shadow = i == 0 ? 1.0 : 0.0, back = i == 1 ? 1.0 : 0.0;
      vec2 at = f - hub - (shadow * vec2(0.13 * sin(time * 0.45), 0.10 * cos(time * 0.37)));
      float r = length(at), a = atan(abs(at.x), at.y) + (shadow * 0.05 * sin(time * 0.6));
      float place = (a * 13.0 / 6.2832) + 0.5 + ((back + shadow) * 0.5), which = floor(place);
      float tall = (i == 2 ? 1.72 : 2.0) - (0.16 * mod(which, 2.0));
      float up = clamp((r - 0.55) / (tall - 0.55), 0.0, 1.0);
      float off = (fract(place) - 0.5) * r * 0.4833, wide = mix(0.130, 0.095, back) * (1.0 - (up * up * up)) * (0.75 + (0.35 * up));
      float soft = 0.012 + (shadow * 0.06);
      float blade = smoothstep(wide + soft, wide - soft, abs(off)) * step(r, tall);
      float glint = pow(0.5 + (0.5 * sin((r * 3.2) - (time * 0.9) + (which * 1.7))), 12.0);
      vec3 steel = off * (at.x < 0.0 ? -1.0 : 1.0) > 0.0 ? #64481c : #bc9450;
      // It gathers from the hub outwards, and leaves the points bare
      float green = smoothstep(0.42, 0.60, dndCloud(vec3(at * 4.0, which * 5.0)).x + 0.26 - (up * 0.62));
      steel = mix(steel, off * (at.x < 0.0 ? -1.0 : 1.0) > 0.0 ? #245c50 : #64a890, green);
      steel = mix(steel * mix(0.95, 0.30, back), #fff0d0, glint * mix(0.55, 0.12, back));
      steel = mix(steel, #100c14, smoothstep(wide - 0.040, wide - 0.012, abs(off)) * 0.85);
      paint = mix(paint, shadow > 0.5 ? #060408 : steel, blade * mix(1.0, 0.8, shadow));
    }
    // An egg-shaped mask, narrower at the chin
    vec2 m = f - vec2(0.0, 0.24);
    float egg = length(vec2(m.x / (0.64 + (0.20 * m.y)), m.y / 1.14));
    float worn = dndCloud(vec3(spot / 7.0, side.x * 20.0)).x;
    vec3 mask = mix(#b0a48c, #e8e0cc, smoothstep(0.2, 0.8, worn));
    mask *= mix(1.0, 0.45, smoothstep(0.60, 1.0, egg));
    // Her eyes are lowered. Brows run down into a long straight nose
    vec2 eye = vec2(abs(f.x) - 0.29, f.y - 0.80);
    float bend = eye.x * eye.x, inside = smoothstep(0.21, 0.16, abs(eye.x));
    float brow = eye.y - 0.20 + (bend * 2.2);
    mask *= mix(1.0, 0.55, smoothstep(0.0, -0.05, brow) * smoothstep(-0.03, 0.10, eye.y) * smoothstep(0.25, 0.15, abs(eye.x)));
    mask = mix(mask, #1c1014, smoothstep(0.050, 0.026, abs(brow)) * smoothstep(0.25, 0.19, abs(eye.x)));
    mask = mix(mask, #1c1014, smoothstep(0.046, 0.022, abs(eye.y + 0.03 - (bend * 2.4))) * inside);
    mask *= mix(1.0, 0.55, smoothstep(0.035, 0.0, abs(abs(f.x) - 0.075)) * smoothstep(1.0, 0.85, f.y));
    // The bronze band that the blades rise from
    float band = f.y - 1.13 + (f.x * f.x * 0.35);
    mask = mix(mask, mix(#1c6c60, #a8a068, smoothstep(0.02, 0.14, band)), smoothstep(-0.01, 0.01, band));
    mask = mix(mask, #100c14, smoothstep(0.026, 0.010, abs(band)));
    paint = mix(paint, #0c080c, smoothstep(1.12, 1.03, egg) * face);
    paint = mix(paint, mask, smoothstep(1.01, 0.98, egg) * face);`,
  babayaga: /* glsl */`
    // Her hut, treading from foot to foot on its chicken legs, behind a fence of skulls whose eyes light the forest
    // The d6 and d12 have no corner above the number, so the hut's smaller on those
    float small = (dndReach > 43.0) && (dndReach < 54.0) ? 1.0 : 0.0, coin = step(80.0, dndReach);
    float mist = dndCloud(vec3((spot / 24.0) - vec2(time * 0.06, 0.0), (time * 0.05) + (side.x * 9.0))).x;
    paint = mix(#0c2020, #04080c, smoothstep(-0.6, 1.5, q.y));
    // Bare trunks, one row behind the other
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), size = 13.0 + (n * 8.0), x = (spot.x + (side.y * 80.0)) / size;
      vec3 own = dndHash(vec3(floor(x), n, 6.0));
      float trunk = ((fract(x) - 0.5) * size) + ((own.x - 0.5) * 5.0) + (sin((spot.y * 0.10) + (own.y * 6.0)) * 0.9);
      paint = mix(paint, mix(#16383a, #020608, n), dndLine(trunk, 1.1 + (n * 0.9)) * 0.9);
    }
    paint = mix(paint, #3c7068, smoothstep(0.40, 0.85, mist) * smoothstep(0.9, -0.9, q.y) * 0.75);
    // The hut, in front of a low moon
    float step_ = sin(time * 1.5), size = mix(0.43, 0.25, small);
    vec2 home = vec2(0.0, mix(1.10, 0.83, small));
    float moon = length(q - home - vec2(0.0, 0.03));
    float glow_ = smoothstep(size * 2.0, size * 0.6, moon) * (1.0 - coin);
    paint = mix(paint, #d8a048, glow_ * 0.45);
    paint = mix(paint, #f8dc98, smoothstep(size * 1.10, size * 1.04, moon) * (1.0 - coin));
    vec2 at = dndTurn(q - home - vec2(step_ * 0.035, abs(step_) * 0.035), step_ * 0.08) / size;
    dndUnit = size * dndReach;
    float hut = dndIcon(@hut-on-legs, at) * (1.0 - coin);
    paint = mix(paint, #100808, hut);
    // Skulls on the fence, each with its own flicker
    float wide = 0.44, place = (q.x / wide) + 0.5, which = floor(place);
    vec3 own = dndHash(vec3(which, side.xy * 9.0));
    vec2 on = vec2((fract(place) - 0.5) * wide, q.y + 0.80 + ((own.x - 0.5) * 0.06)) / 0.155;
    dndUnit = 0.155 * dndReach;
    float post = step(abs(on.x), 0.22) * step(on.y, -0.5) * (1.0 - coin);
    paint = mix(paint, #8c8468, post);
    float skull = dndIcon(@death-skull, on) * (1.0 - coin);
    float eyes = smoothstep(0.34, 0.18, length(vec2(abs(on.x) - 0.36, on.y - 0.02))) * (1.0 - skull) * (1.0 - coin);
    float flame = 0.75 + (0.25 * sin((time * 1.7) + (own.y * 6.2832)));
    paint = mix(paint, #ece0bc, skull);
    paint = mix(paint, #ff7c18, eyes);
    shine = (#ff6810 * eyes * flame * 0.9) + (#ffc060 * glow_ * (1.0 - hut) * 0.05);`,
  dungeonmaster: /* glsl */`
    // The ride into the Realm in 1983: a tunnel of colour, and the six Weapons of Power
    float r = max(length(q), 0.05), a = atan(q.y, q.x) / 6.2832;
    float along = (0.9 / r) + (time * 0.45);
    float band = floor(along * 3.0);
    float turn_ = fract((band * 0.17) + side.x) * 3.0;
    vec3 hue = turn_ < 1.0 ? mix(#3c18a0, #c02ca0, turn_) : turn_ < 2.0 ? mix(#c02ca0, #1c78e0, turn_ - 1.0) : mix(#1c78e0, #3c18a0, turn_ - 2.0);
    paint = mix(#180830, hue, 0.85) * mix(1.1, 0.72, mod(floor((a * 12.0) + (along * 0.5)), 2.0));
    paint = mix(#0c0420, paint, smoothstep(0.0, 0.12, min(fract(along * 3.0), 1.0 - fract(along * 3.0))));
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(time * 1.8, sin(time * 0.9) * 2.0), 29.0, which);
    float pick = floor(which.z * 5.999);
    float id = pick < 1.0 ? @bow-arrow : pick < 2.0 ? @wood-club : pick < 3.0 ? @round-shield : pick < 4.0 ? @cloak : pick < 5.0 ? @magic-hat : @wizard-staff;
    float line_ = dndIcon(id, at * 0.90), weapon = dndIcon(id, at);
    paint = mix(paint, #1c0c30, line_ * 0.7);
    paint = mix(paint, #ffe46c, weapon);
    shine = (#ffc838 * weapon * 0.28) + (hue * 0.05);`,

  /* ---- Villains ---- */
  strahd: /* glsl */`
    // Bats pouring out of Castle Ravenloft, across a blood-red moon
    float cloud = dndCloud(vec3((spot + vec2(time * 2.0, 0.0)) / vec2(36.0, 13.0), (time * 0.05) + (side.x * 9.0))).x;
    paint = mix(#07050c, #3c0c1c, smoothstep(0.3, 0.8, cloud));
    vec2 up = spot - (vec2((side.y - 0.5) * 0.9, 0.78) * dndReach);
    float r = length(up) / (dndReach * 0.66);
    float moon = smoothstep(1.02, 0.97, r);
    // Smooth and round, with a few broad seas and craters
    vec2 on = up / (dndReach * 0.66);
    float seas = smoothstep(0.48, 0.70, dndNoise(vec3((on * 1.5) + (side.xz * 50.0), 4.0)).x);
    vec3 face = mix(#f4643c, #a81810, smoothstep(0.25, 1.05, length(on - vec2(-0.18, 0.20))));
    face = mix(face, #8c1410, seas * 0.45);
    for ( int i = 0; i < 4; i++ ) {
      vec3 own = dndHash(vec3(float(i) * 7.0, side.xy * 30.0));
      vec2 from = on - ((own.xy - 0.5) * 1.35);
      float size = mix(0.09, 0.20, own.z), pit = length(from) / size;
      face = mix(face, #8c1410, smoothstep(1.0, 0.8, pit) * 0.40);
      face = mix(face, #ff9468, smoothstep(0.25, 0.0, abs(pit - 1.0)) * smoothstep(-0.6, 0.8, dot(from / size, vec2(0.7, -0.7))) * 0.55);
    }
    paint = mix(paint, #7c0c18, exp(-max(r - 1.0, 0.0) * 3.2) * 0.8);
    paint = mix(paint, face, moon);
    paint = mix(paint, #1c0510, smoothstep(0.56, 0.74, cloud) * moon * 0.7);
    float bats = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      vec3 which;
      vec2 at = dndPlace(spot + (side.yz * 90.0) - vec2(time * (9.0 + (n * 7.0)), (time * 2.5) + (sin((time * 1.1) + n) * 5.0)), 15.0 + (n * 11.0), which);
      // Wings beating
      at.y /= 0.45 + (0.75 * abs(sin((time * mix(6.0, 9.0, which.x)) + (which.y * 9.0))));
      bats = max(bats, dndIcon(@bat, at) * step(0.30, which.z));
    }
    paint = mix(paint, #030205, bats);
    shine = #d01818 * ((moon * 0.20) + (exp(-max(r - 1.0, 0.0) * 3.2) * 0.12)) * (1.0 - bats);`,
  vecna: /* glsl */`
    // Vecna weaving his Ritual of Remaking: crimson smoke from his burning hands, among the crystals of the Cave of Shattered Reflection
    vec2 p = spot + (side.xy * 90.0);
    paint = mix(#0c0824, #2c1450, smoothstep(0.25, 0.80, dndCloud(vec3(p / 24.0, 3.0)).x));
    for ( int i = 0; i < 2; i++ ) {
      // Tall shards, each leaning its own way
      float n = float(i), size = 25.0 - (n * 6.0), x = ((p.x + (p.y * mix(0.16, -0.12, n))) / size) + (n * 0.4), column = floor(x);
      vec3 own = dndHash(vec3(column, n, 21.0));
      float at = (fract(x) - 0.5 - ((own.x - 0.5) * 0.25)) * size, top = mix(14.0, -2.0, n) + ((own.y - 0.35) * 26.0) - (at * (own.z - 0.5) * 1.2);
      float wide = min((top - spot.y) * 0.40, size * mix(0.36, 0.52, own.z)), shard = dndLine(at, max(wide, 0.0)) * step(0.0, wide);
      float ridge = (own.x - 0.5) * 0.7 * wide, facet = step(ridge, at);
      vec3 face = mix(mix(#5450c0, #34308c, facet), #181040, smoothstep(6.0, -34.0, spot.y - top + 22.0) * 0.75);
      // Something from another world shows in them, then goes
      float seen = pow(0.5 + (0.5 * sin((time * 0.5) + (own.y * 40.0))), 4.0);
      face = mix(face, own.z < 0.35 ? #e06c28 : #90a0ff, seen * smoothstep(0.45, 0.75, dndNoise(vec3(p / 9.0, column)).x) * 0.7);
      float edge = max(smoothstep(0.9, 0.2, abs(abs(at) - wide)), smoothstep(0.6, 0.1, abs(at - ridge)) * 0.6);
      paint = mix(paint, mix(face, #a8a8f8, edge * 0.65), shard);
    }
    // The smoke, folded over itself
    vec3 bend = dndNoise(vec3(p / 27.0, time * 0.13));
    vec2 at = (p / vec2(25.0, 21.0)) + ((bend.xy - 0.5) * 2.6) - vec2(time * 0.05, time * 0.16);
    vec3 smoke = dndNoise(vec3(at, (time * 0.10) + 4.0)), wisp = dndNoise(vec3((at * 2.4) + (smoke.xy * 1.8), time * 0.15));
    float ribbon = smoothstep(0.17, 0.02, abs(smoke.x - 0.5 + ((wisp.z - 0.5) * 0.10))), strand = 0.5 + (0.5 * sin((smoke.x * 85.0) + (wisp.x * 6.0)));
    float body = ribbon * (0.30 + (0.70 * smoothstep(0.2, 0.7, wisp.y)));
    paint = mix(paint, #3c0828, smoothstep(0.50, 0.80, smoke.y) * 0.55);
    paint = mix(paint, mix(#780c34, #e42c60, clamp(strand * wisp.y * 1.4, 0.0, 1.0)), clamp(body * 1.15, 0.0, 0.92));
    float hot = ribbon * ribbon * smoothstep(0.45, 0.80, wisp.y) * strand;
    paint = mix(paint, #ffb0c4, hot * 0.55);
    // His hands, alight
    vec3 which;
    vec2 palm = dndPlace(p + vec2(0.0, sin(time * 0.6) * 1.5), 39.0, which);
    float is_ = step(which.z, 0.28);
    float hand = dndIcon(@severed-hand, dndTurn(palm / 0.85, ((which.x - 0.5) * 1.3) + (sin((time * 1.3) + (which.y * 9.0)) * 0.12))) * is_;
    float fire = exp(-length(palm) * 1.7) * smoothstep(1.02, 0.45, length(palm)) * is_ * (0.8 + (0.2 * sin((time * 5.0) + (which.x * 30.0))));
    paint = mix(paint, #ff3068, fire * 0.75);
    paint = mix(paint, mix(#ffd8dc, #ff90a8, smoothstep(0.5, -0.7, palm.y)), hand);
    shine = #ff2c60 * ((body * 0.16) + (hot * 0.45) + (fire * 0.25) + (hand * 0.35));
    rim = #94580c;
    glow = #ff2858 * ((hot * 0.30) + (fire * 0.22) + (hand * 0.35));`,
  acererak: /* glsl */`
    // The great green devil face from his tombs, with each number in its gaping mouth. Nothing that goes in comes out
    // The d6 and d12 have no corner above the number for its eyes, so it's smaller on those. Coins are just its stone
    vec2 f = (dndReach > 43.0) && (dndReach < 54.0) ? (q + vec2(0.0, 0.10)) / 0.80 : q;
    float r = length(f), a = atan(f.y, f.x), face = step(dndReach, 80.0);
    float worn = dndCloud(vec3(spot / 9.0, side.x * 20.0)).x;
    vec3 stone = mix(#123424, #57a070, smoothstep(0.15, 0.85, worn));
    // Its mane is carved in curling locks, and light passes slowly over them
    float lock = sin((a * 16.0) + (sin(r * 7.0) * 0.9));
    float light = 0.5 + (0.5 * sin((spot.x * 0.05) + (spot.y * 0.04) - (time * 0.6)));
    stone *= 0.80 + (0.24 * lock) + (0.22 * light);
    stone = mix(stone, #06140c, smoothstep(-0.70, -0.98, lock) * 0.7);
    // Lips, then fangs, then the dark
    float lip = smoothstep(1.06, 1.00, r) * face;
    stone = mix(stone, mix(#1c4c34, #7cc890, smoothstep(0.35, 0.95, 0.5 + (0.45 * sin(a)) + ((worn - 0.5) * 0.5))), lip);
    stone = mix(stone, #06140c, smoothstep(0.035, 0.010, abs(r - 1.045)) * 0.8 * face);
    // Two long fangs above and two below
    float down = atan(abs(f.x), abs(f.y)), long_ = f.y > 0.0 ? 0.34 : 0.26;
    float tooth = max(0.0, 1.0 - (abs(down - (f.y > 0.0 ? 0.62 : 0.50)) / 0.17));
    vec3 pit = dndCloud(vec3(dndTurn(f, (time * 0.25) + ((1.0 - r) * 1.6)) * 2.2, side.y * 9.0));
    vec3 dark = mix(#020104, #24123c, smoothstep(0.45, 0.80, pit.x) * smoothstep(0.1, 0.8, r));
    float mouth = smoothstep(0.92, 0.90, r) * face, fang = smoothstep(-0.02, 0.02, r - 0.93 + (tooth * long_)) * mouth * step(0.01, tooth);
    paint = mix(stone, dark, mouth);
    paint = mix(paint, mix(#8c8454, #ece0b4, smoothstep(0.62, 0.88, r)), fang);
    // Its eyes are the gems he keeps souls in
    vec2 eye = dndTurn(vec2(abs(f.x) - 0.27, f.y - 1.20), -0.50) / vec2(0.21, 0.125);
    float off = length(eye), soul = dndNoise(vec3(eye * 1.3, (time * 0.6) + (side.z * 20.0))).x;
    paint = mix(paint, #04100a, smoothstep(1.65, 1.25, off) * face);
    // Heavy brows, down to the middle
    float brow = smoothstep(0.42, 0.25, abs(eye.y - 1.45 - (eye.x * 0.10))) * smoothstep(1.55, 1.25, abs(eye.x));
    paint = mix(paint, #8cd49c, brow * face);
    // Cut off flat along the top, under the brow
    float gem = smoothstep(1.05, 0.92, off) * smoothstep(0.75, 0.60, eye.y) * face;
    vec3 fire = mix(#c01018, #ffa050, smoothstep(0.25, 0.75, soul) * smoothstep(1.0, 0.2, off));
    paint = mix(paint, fire, gem);
    shine = (#ff3420 * gem * (0.35 + (0.45 * soul))) + (#7038c0 * smoothstep(0.55, 0.85, pit.x) * mouth * (1.0 - fang) * 0.10);`,
  tiamat: /* glsl */`
    // Five heads, five colours, five breaths, turning round her
    float r = length(q), a = (atan(q.y, q.x) / 6.2832) + 0.5 + (time * 0.035) + side.x;
    a += (dndNoise(vec3(q * 2.0, time * 0.3)).x - 0.5) * 0.10;
    float part = mod(floor(a * 5.0), 5.0), edge = min(fract(a * 5.0), 1.0 - fract(a * 5.0));
    vec3 dark = part < 1.0 ? #6c0408 : part < 2.0 ? #04184c : part < 3.0 ? #06380c : part < 4.0 ? #08080c : #7c90a0;
    vec3 bright = part < 1.0 ? #ff5818 : part < 2.0 ? #48a8ff : part < 3.0 ? #78e038 : part < 4.0 ? #a08cc0 : #ffffff;
    // Broad billows that roll outward. They're measured round her and out from her, so they stay as broad however long it's been
    float round_ = (a - (time * 0.035)) * 6.2832;
    float breath = dndCloud(vec3(cos(round_) * 1.5, sin(round_) * 1.5, (r * 1.9) - (time * 0.55)) + (part * 7.0)).x;
    float hot = smoothstep(0.42, 0.78, breath);
    paint = mix(dark, bright, hot);
    paint = mix(#0a0408, paint, smoothstep(0.0, 0.05, edge * r));
    float roar = pow(0.5 + (0.5 * sin((time * 1.6) - (part * 1.2566))), 3.0);
    float light = hot * mix(0.25, 1.0, roar);
    shine = bright * light * 0.42;
    rim = #ffc060;
    glow = bright * light * 0.32;`,
  lolth: /* glsl */`
    // The Demonweb, strung round every number, and what lives on it
    float r = length(q), a = atan(q.y, q.x) + (side.x * 6.0);
    vec3 pit = dndCloud(vec3(spot / 24.0, (time * 0.10) + (side.y * 9.0)));
    paint = mix(#0c0414, #461058, smoothstep(0.25, 0.80, pit.x));
    float place = a * 11.0 / 6.2832, off = abs(fract(place) - 0.5) * 2.0;
    float thread = dndLine((1.0 - off) * r * dndReach * 0.2856, 0.32);
    // Each ring sags between the spokes, and shivers
    float sag = r + ((1.0 - (off * off)) * 0.10) + (sin((time * 7.0) + (r * 9.0)) * 0.006 * smoothstep(0.7, 1.0, sin(time * 0.8)));
    float ring = dndLine((abs(fract(sag / 0.17) - 0.5) - 0.5) * 0.17 * dndReach, 0.28);
    float web = max(thread, ring) * smoothstep(0.35, 0.6, r);
    float dew = pow(0.5 + (0.5 * sin((a * 2.0) + (r * 4.0) - (time * 0.9))), 5.0);
    paint = mix(paint, mix(#8878a4, #ffffff, dew), web * 0.9);
    float walk = (time * 0.09) + (side.z * 6.0), reach_ = 1.15 + (sin(time * 0.23) * 0.22);
    float hold = floor(walk * 3.0) + smoothstep(0.55, 1.0, fract(walk * 3.0));
    vec2 way = vec2(cos(hold / 3.0 * 3.0), sin(hold / 3.0 * 3.0));
    dndUnit = 9.0;
    float spider = dndIcon(@spider-alt, dndTurn(spot - (way * reach_ * dndReach), -hold) / 9.0);
    paint = mix(paint, #050208, spider);
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0) + vec2(0.0, sin(time * 0.6) * 5.0), 24.0, which);
    float small = dndIcon(@spider-alt, at * 1.5) * step(0.6, which.z);
    paint = mix(paint, #c01850, small);
    shine = (#b890ff * web * dew * 0.28) + (#e01858 * small * 0.2);`,
  orcus: /* glsl */`
    // The Prince of Undeath: one ram's skull on each side, on rotting hide, with a fire that wakes in it, and a few flies
    vec3 rot = dndCloud(vec3((spot + (side.xy * 60.0)) / 24.0, time * 0.04));
    paint = mix(#1c0f0c, #54392a, smoothstep(0.2, 0.8, rot.x));
    paint = mix(paint, #5c6c20, smoothstep(0.55, 0.85, rot.y) * 0.6);
    // It's wherever there's room beside the number: above it, in a corner, or in the middle of a d4
    vec3 where = vec3(0.0, 1.14, 0.46);
    if ( dndReach > 80.0 ) where = vec3(-0.68, 0.0, 0.26);
    else if ( dndReach > 55.0 ) where = vec3(0.0, 0.0, 0.46);
    else if ( dndReach > 50.0 ) where = vec3(-0.68, 0.66, 0.31);
    else if ( dndReach > 43.0 ) where = vec3(0.0, 0.89, 0.30);
    dndUnit = where.z * dndReach;
    vec2 at = (q - where.xy) / where.z;
    float skull = dndIcon(@horned-skull, at), beat = pow(0.5 + (0.5 * sin((time * 1.1) + (side.x * 40.0))), 3.0);
    float fire = exp(-dot(at, at) * 1.8) * beat;
    paint = mix(paint, #100806, exp(-dot(at, at) * 1.1) * 0.65);
    paint = mix(paint, #e84010, fire * (1.0 - skull) * 0.8);
    paint = mix(paint, mix(#b8a474, #f4e8c4, clamp(0.5 + (at.y * 0.5), 0.0, 1.0)), skull);
    float flies = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i) + (side.x * 50.0);
      vec2 fly = vec2(sin((time * (1.3 + fract(n * 0.37))) + (n * 2.4)) + (0.35 * sin((time * 5.1) + (n * 1.7))), cos((time * (1.1 + fract(n * 0.61))) + (n * 4.1)) + (0.35 * cos((time * 4.3) + n))) * dndReach * 1.05;
      flies = max(flies, smoothstep(1.35, 0.85, length(spot - fly)));
    }
    paint = mix(paint, #050505, flies);
    shine = #ff3c10 * fire * (1.0 - skull) * (1.0 - flies) * 0.45;`,
  demogorgon: /* glsl */`
    // Two heads, two gazes: Aameul and Hathradiah, each pulling you its own way
    vec2 at = dndTurn(spot, side.x * 6.28);
    float split = at.x + (sin((at.y * 0.14) + (time * 0.8)) * 5.0);
    float one = smoothstep(-0.7, 0.7, split);
    vec2 middle = vec2(mix(-1.0, 1.0, one) * dndReach * 0.95, 0.0);
    vec2 off = at - middle;
    float r = length(off), a = atan(off.y, off.x);
    float way = mix(-1.0, 1.0, one);
    float arm = sin((a * 2.0 * way) + (r * 0.36) - (time * 2.2));
    vec3 light = mix(#f07c28, #28c8b0, one), deep = mix(#48081c, #0c1444, one);
    paint = mix(deep, light, smoothstep(-0.18, 0.18, arm));
    // Suckers along the pale arms
    float pit = length(vec2((fract(a * 5.0 / 1.5708) - 0.5) * r * 0.314, (fract((r * 0.36) - 0.0) - 0.5) * 0.0));
    paint = mix(paint, deep, smoothstep(1.2, 0.8, pit) * smoothstep(0.65, 0.95, arm) * step(7.0, r) * 0.75);
    paint = mix(paint, #0a0410, dndLine(split, 0.9));
    float stare = exp(-r / 5.0) * (0.7 + (0.3 * sin(time * 2.7)));
    paint = mix(paint, #ffffc8, stare);
    shine = light * ((smoothstep(0.4, 1.0, arm) * 0.10) + (stare * 0.5));`,
  lordsoth: /* glsl */`
    // The Knight of the Black Rose: petals burnt black, with fire still creeping along their edges
    float ash = dndCloud(vec3((spot + (side.xy * 60.0)) / 12.0, 3.0)).x;
    paint = mix(#0a0808, #342c2c, ash);
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 33.0, which);
    at = dndTurn(at, (which.x - 0.5) * 1.2);
    float burnt = dndNoise(vec3(at * 2.4, which.y * 30.0)).x;
    float turn = fract((time * 0.08) + which.x);
    // The fire's edge passes over each rose, and leaves it black
    float front = burnt - mix(-0.15, 1.15, turn);
    float rose = dndIcon(@rose, at), outer = dndIcon(@rose, at * 0.92) * (1.0 - rose);
    float fire = exp(-abs(front) * 16.0);
    paint = mix(paint, mix(#30262c, #8c1428, smoothstep(0.0, 0.15, front)), rose);
    float line_ = (rose * fire) + (outer * smoothstep(0.35, 0.0, abs(front)) * 0.9);
    paint = mix(paint, mix(#e03808, #ffd060, smoothstep(0.5, 1.0, line_)), clamp(line_, 0.0, 1.0));
    float mote = 1.0 - smoothstep(0.03, 0.11, dndSpeck((dndDeep(3.0) - (vec3(0.2, 0.9, 0.3) * time * 5.0)) / 12.0, which));
    mote *= step(0.55, which.x);
    paint = mix(paint, #ff9838, mote);
    float light = clamp(line_, 0.0, 1.0) + mote;
    shine = #ff5c10 * light * 0.8;
    rim = #c83c10;
    glow = #ff5008 * light * 0.65;`,
  venger: /* glsl */`
    // The Force of Evil: a ring of crackling crimson power round each number
    float r = length(q), a = atan(q.y, q.x);
    vec3 dark = dndCloud(vec3(spot / 26.0, (time * 0.2) + (side.x * 9.0)));
    paint = mix(#0e0412, #5c0c28, smoothstep(0.25, 0.85, dark.x));
    float beat = floor(time * 11.0), light = 0.0, core = 0.0;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i);
      vec3 jag = dndNoise(vec3(cos(a) * 3.4, sin(a) * 3.4, (beat * 0.7) + (n * 17.0) + (side.y * 9.0)));
      vec3 fine = dndNoise(vec3(cos(a) * 11.0, sin(a) * 11.0, beat + (n * 11.0)));
      float away = (r - 1.02 - ((jag.x - 0.5) * 0.55) - ((fine.x - 0.5) * 0.16)) * dndReach;
      float on = smoothstep(0.25, 0.50, dndNoise(vec3(cos(a + (time * (0.7 + n))) * 1.3, sin(a + (time * (0.7 + n))) * 1.3, n * 9.0)).x);
      core = max(core, dndLine(away, 0.45) * on);
      light = max(light, exp(-abs(away) / 2.6) * on);
    }
    paint = mix(paint, #ff2c6c, light * 0.75);
    paint = mix(paint, #ffe8f4, core);
    shine = #ff2060 * ((light * 0.5) + (core * 0.7));
    rim = #e01c48;
    glow = #ff1c58 * ((light * 0.38) + (core * 0.7));`,
  szasstam: /* glsl */`
    // The lich-lord of Thay: rings of skulls and sigils wheeling in green light, over his red robes
    float fold = sin((spot.x * 0.12) + (sin((spot.y * 0.05) + (time * 0.3)) * 1.5) + (side.z * 6.0));
    paint = mix(#22040a, #6c0c18, smoothstep(-1.0, 1.0, fold));
    float r = length(q) * 30.0, a = (atan(q.y, q.x) / 6.2832) + 0.5, lit = 0.0, halo = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i), middle = 30.0 + (n * 15.0), count = 8.0 + (n * 5.0);
      float place = (a + (time * mix(0.035, -0.022, n)) + side.x) * count;
      vec2 at = vec2((fract(place) - 0.5) * 6.2832 * middle / count, r - middle);
      dndUnit = (5.2 - n) * dndReach / 30.0;
      float skull = dndIcon(mod(floor(place), 2.0) < 0.5 ? @death-skull : @heptagram, at / (5.2 - n));
      float beat = 0.6 + (0.4 * sin((time * 1.7) + (floor(place) * 1.3)));
      lit = max(lit, skull * beat);
      lit = max(lit, dndLine((abs(r - middle) - 6.6) * dndReach / 30.0, 0.35) * 0.8);
      halo = max(halo, exp(-abs(r - middle) / 5.0));
    }
    paint = mix(paint, #0c5c30, halo * 0.45);
    paint = mix(paint, #a0ffb0, lit);
    shine = #30f070 * ((lit * 0.6) + (halo * 0.10));
    rim = #38d868;
    glow = #28e060 * ((lit * 0.5) + (halo * 0.06));`,
  xanathar: /* glsl */`
    // Sylgar, the beholder crime lord's goldfish. Nothing must ever happen to Sylgar. Click the die and he bolts right round it. On its
    // highest number sunlight floods his bowl, and on its lowest he's floating belly up
    float alive = time - (max(dndSince - 0.9, 0.0) * max(-dndMood, 0.0)), dart = exp(-dndPoke * 1.9);
    float light = dndCloud(vec3((spot + vec2(time * 1.5, 0.0)) / vec2(9.0, 40.0), (time * 0.2) + (side.x * 9.0))).x;
    paint = mix(#0e4c9c, #48c0e8, smoothstep(0.25, 0.80, light) * 0.7 + clamp(spot.y / 120.0, -0.2, 0.3));
    // The water goes cloudy, or the sun gets in
    paint = mix(paint, mix(#26402c, #58683c, light), dndWorst * 0.85);
    float beam = pow(0.5 + (0.5 * sin((spot.x * 0.16) + (spot.y * 0.07) + (sin(time * 0.5) * 1.5))), 3.0);
    paint = mix(paint, #c8f8ff, dndBest * beam * 0.75);
    float weed = 0.0;
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i);
      vec3 own = dndHash(vec3(n, side.xy * 20.0));
      float x = ((own.x - 0.5) * dndReach * 3.2) + (sin((spot.y * 0.11) + (time * 1.1) + (n * 2.0)) * 3.5);
      weed = max(weed, dndLine(spot.x - x + (sin(spot.y * 0.9) * 0.9), 1.5) * step(spot.y, (own.y * 32.0) - 12.0));
    }
    paint = mix(paint, #147048, weed);
    // There's only one of him. He swims round the top of the die, over its edges, with his back to the outside
    vec3 eye = normalize(dndEye), ahead = normalize(cross(eye, vec3(0.31, 0.52, 0.79)));
    vec2 seen = vec2(dot(dndSpot, ahead), dot(dndSpot, cross(eye, ahead)));
    float swim = (-alive * 0.45) - (6.28318 * (1.0 - dart)), wide_ = max(45.0, dndReach * 0.86) + (sin(time * 0.9) * 2.0);
    vec2 out_ = vec2(cos(swim), sin(swim));
    dndUnit = 25.0 + (3.0 * dndWorst);
    vec2 at = vec2(dot(seen, vec2(out_.y, -out_.x)), dot(seen, out_) - wide_) / dndUnit;
    // Belly up
    at.y *= 1.0 - (2.0 * smoothstep(0.35, 0.65, dndWorst));
    // He bends to the way he's going, and his tail wags
    at.y += at.x * at.x * 0.16;
    at.y += sin((at.x * 3.0) + (alive * 7.0) + (dart * 30.0)) * (0.09 + (0.07 * dart)) * smoothstep(0.5, -1.0, at.x);
    float fish = dndIcon(@clownfish, dndTurn(at, 0.45)) * step(0.0, dot(dndSpot, eye));
    paint = mix(paint, mix(mix(#ff6a08, #ffc030, 0.5 + (at.y * 0.8)), #ffd8b0, dndWorst * 0.45), fish);
    vec3 own;
    float bubble = dndSpeck((dndDeep(5.0) - (dndUp * time * 7.0)) / 14.0, own), wide = 0.09 + (own.x * 0.10);
    float skin = smoothstep(0.035, 0.0, abs(bubble - wide)) * step(0.4, own.y);
    paint = mix(paint, #e8ffff, skin * 0.9 * (1.0 - fish));
    shine = ((#40b0e0 * smoothstep(0.6, 0.9, light) * 0.12) + (#ff8010 * fish * (0.10 + (0.25 * dndBest)))) * (1.0 - dndWorst);
    shine += #a0f0ff * beam * dndBest * 0.25;`,
  zariel: /* glsl */`
    // Archduchess of Avernus: chains dragged across the glow of the first of the Nine Hells
    vec3 bend = dndCloud(vec3(spot / 26.0, (time * 0.14) + (side.x * 9.0)));
    float heat = smoothstep(0.30, 0.80, bend.x + (0.08 * sin(time * 1.3)));
    paint = mix(#1c0406, #c8200c, heat);
    paint = mix(paint, #ff9c28, smoothstep(0.62, 0.95, heat));
    float light = heat * heat, iron = 0.0, bright = 0.0;
    for ( int i = 0; i < 2; i++ ) {
      float n = float(i);
      vec2 p = dndTurn(spot, (side.y * 6.28) + (n * 1.25)) + vec2(time * mix(2.6, -1.8, n), side.z * 40.0);
      float lane = floor(p.y / 27.0), y = ((fract(p.y / 27.0) - 0.5) * 27.0), x = p.x / 9.0;
      // Links seen flat, then edge on
      float link = floor(x), at = (fract(x) - 0.5) * 9.0;
      vec2 oval = vec2(max(abs(at) - 1.9, 0.0), y);
      float flat_ = dndLine(length(oval) - 3.3, 1.05);
      float at2 = (fract(x + 0.5) - 0.5) * 9.0;
      float side_ = step(abs(at2), 2.9) * dndLine(y, 1.25);
      iron = max(iron, max(flat_, side_));
      bright = max(bright, max(flat_ * smoothstep(-0.5, 2.5, y), side_ * 0.5));
    }
    paint = mix(paint, mix(#100a0c, #7c6c6c, bright), iron);
    light *= 1.0 - iron;
    shine = #ff4810 * light * 0.45;
    rim = #ff5c18;
    glow = #ff3c08 * light * 0.34;`
};
