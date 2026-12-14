/**
 * Social Evolution – Comic-Figuren
 * ---------------------------------
 * Alle sieben Figuren sind als SVG direkt im Code gezeichnet.
 * Keine Bilddateien nötig, gestochen scharf auf jedem Bildschirm.
 *
 * Verwendung:  SocialCharacters.svg('baby')  →  SVG-String
 * Schlüssel:   devil, caveman, baby, child, teen, adult, teacher
 */
(function (root) {
  'use strict';

  const O = '#2b1d3a'; // Konturfarbe (Comic-Outline)

  /* ---------- kleine Zeichen-Helfer ---------- */

  /** Arm/Bein mit Comic-Kontur: dicke dunkle Linie + farbige Linie darüber. */
  function limb(x1, y1, x2, y2, color, w) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + O +
      '" stroke-width="' + (w + 8) + '" stroke-linecap="round"/>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color +
      '" stroke-width="' + w + '" stroke-linecap="round"/>';
  }

  function circle(cx, cy, r, fill, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + O +
      '" stroke-width="' + (sw === undefined ? 4 : sw) + '"/>';
  }

  function path(d, fill, sw, extra) {
    return '<path d="' + d + '" fill="' + fill + '" stroke="' + O + '" stroke-width="' + (sw === undefined ? 4 : sw) +
      '" stroke-linejoin="round" stroke-linecap="round"' + (extra || '') + '/>';
  }

  function eye(cx, cy, r) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (r * 0.82) + '" ry="' + r + '" fill="#fff" stroke="' + O + '" stroke-width="3"/>' +
      '<circle cx="' + (cx + r * 0.1) + '" cy="' + (cy + r * 0.12) + '" r="' + (r * 0.52) + '" fill="' + O + '"/>' +
      '<circle cx="' + (cx + r * 0.3) + '" cy="' + (cy - r * 0.18) + '" r="' + (r * 0.2) + '" fill="#fff"/>';
  }

  function eyes(cy, dx, r) {
    return '<g class="eyes">' + eye(100 - dx, cy, r) + eye(100 + dx, cy, r) + '</g>';
  }

  function cheeks(cy, dx, color) {
    const c = color || '#ff7a95';
    return '<ellipse cx="' + (100 - dx) + '" cy="' + cy + '" rx="8" ry="5" fill="' + c + '" opacity=".5"/>' +
      '<ellipse cx="' + (100 + dx) + '" cy="' + cy + '" rx="8" ry="5" fill="' + c + '" opacity=".5"/>';
  }

  function shadow(rx) {
    return '<ellipse class="shadow" cx="100" cy="229" rx="' + (rx || 52) + '" ry="8" fill="rgba(43,29,58,.18)"/>';
  }

  /** Glanzpunkt für den Comic-Look */
  function shine(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" opacity=".35"/>';
  }

  /** Skaliert eine Figur von den Füßen aus (Bodenlinie bleibt gleich). */
  function scaled(scale, content) {
    return '<g transform="translate(100 229) scale(' + scale + ') translate(-100 -229)">' + content + '</g>';
  }

  /** Standard-Körper: Beine, Schuhe, Hals, Oberkörper, Arme. */
  function body(o) {
    let s = '';
    s += limb(90, 182, 88, 216, o.legs, 16) + limb(110, 182, 112, 216, o.legs, 16);
    s += '<ellipse cx="84" cy="222" rx="15" ry="7.5" fill="' + o.shoes + '" stroke="' + O + '" stroke-width="4"/>';
    s += '<ellipse cx="116" cy="222" rx="15" ry="7.5" fill="' + o.shoes + '" stroke="' + O + '" stroke-width="4"/>';
    s += '<rect x="91" y="116" width="18" height="20" fill="' + o.skin + '" stroke="' + O + '" stroke-width="4"/>';
    s += path(o.torso || 'M68 152 Q70 130 100 130 Q130 130 132 152 L128 190 L72 190 Z', o.shirt);
    s += o.torsoExtra || '';
    s += limb(72, 144, o.lHand ? o.lHand[0] : 60, o.lHand ? o.lHand[1] : 182, o.sleeve, 14);
    s += limb(128, 144, o.rHand ? o.rHand[0] : 140, o.rHand ? o.rHand[1] : 182, o.sleeve, 14);
    s += circle(o.lHand ? o.lHand[0] : 60, o.lHand ? o.lHand[1] + 4 : 186, 9, o.skin, 3.5);
    s += circle(o.rHand ? o.rHand[0] : 140, o.rHand ? o.rHand[1] + 4 : 186, 9, o.skin, 3.5);
    return s;
  }

  /** Standard-Kopf mit Ohren. */
  function head(skin, earColor) {
    return circle(58, 92, 9, earColor || skin, 3.5) + circle(142, 92, 9, earColor || skin, 3.5) +
      circle(100, 88, 42, skin);
  }

  function wrap(inner, label) {
    return '<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '">' +
      '<g class="char-body">' + inner + '</g></svg>';
  }

  /* ---------- Figuren ---------- */

  function devil() {
    const skin = '#ef3e4a';
    let s = shadow(44);
    let fig = '';
    // Schwanz
    fig += '<path d="M118 188 Q168 206 164 168 Q160 146 176 138" fill="none" stroke="' + O + '" stroke-width="11" stroke-linecap="round"/>';
    fig += '<path d="M118 188 Q168 206 164 168 Q160 146 176 138" fill="none" stroke="' + skin + '" stroke-width="5" stroke-linecap="round"/>';
    fig += path('M168 130 L188 128 L180 148 Z', skin, 3.5);
    // Dreizack (hinter der Hand)
    fig += limb(150, 100, 150, 224, '#ffc531', 5);
    fig += path('M136 104 Q136 88 140 80 L144 92 Q150 98 156 92 L160 80 Q164 88 164 104 Q150 114 136 104 Z', '#ffc531', 3.5);
    fig += path('M146 88 L150 70 L154 88 Z', '#ffc531', 3.5);
    fig += body({ skin: skin, shirt: skin, sleeve: skin, legs: '#3b1030', shoes: '#3b1030', rHand: [150, 150],
      torsoExtra: '<path d="M72 176 L128 176 L128 190 L72 190 Z" fill="#3b1030" stroke="' + O + '" stroke-width="4" stroke-linejoin="round"/>' + shine(88, 146, 9, 5) });
    // Hörner
    fig += path('M70 60 Q54 42 60 18 Q74 36 86 50 Z', '#fff2c4');
    fig += path('M130 60 Q146 42 140 18 Q126 36 114 50 Z', '#fff2c4');
    // spitze Ohren + Kopf
    fig += path('M60 84 L40 70 L58 104 Z', skin, 3.5) + path('M140 84 L160 70 L142 104 Z', skin, 3.5);
    fig += circle(100, 88, 42, skin) + shine(82, 64, 12, 6);
    // böse Augenbrauen
    fig += '<path d="M72 72 L94 80" stroke="' + O + '" stroke-width="5" stroke-linecap="round"/>';
    fig += '<path d="M128 72 L106 80" stroke="' + O + '" stroke-width="5" stroke-linecap="round"/>';
    fig += eyes(90, 15, 8);
    // fieses Grinsen mit Zähnchen
    fig += path('M78 104 Q100 126 122 104 Q100 112 78 104 Z', '#5a0f1f', 3.5);
    fig += '<path d="M88 107 L91 114 L94 108 Z M106 108 L109 114 L112 107 Z" fill="#fff"/>';
    s += scaled(0.9, fig);
    return wrap(s, 'Teufelchen');
  }

  function caveman() {
    const skin = '#e0a878';
    const hair = '#3a2616';
    let s = shadow(54);
    // Keule (hinter der Hand)
    s += path('M134 194 L150 112 Q150 90 168 92 Q184 100 176 120 L146 198 Z', '#9a6332');
    s += '<circle cx="164" cy="104" r="3" fill="' + O + '"/><circle cx="158" cy="124" r="3" fill="' + O + '"/>';
    s += body({ skin: skin, shirt: '#e08a2e', sleeve: skin, legs: skin, shoes: skin, rHand: [142, 176],
      torso: 'M70 150 Q72 130 100 130 L130 138 L132 182 L124 194 L114 184 L104 196 L94 184 L84 196 L74 184 L68 192 Z',
      torsoExtra: '<ellipse cx="90" cy="156" rx="6" ry="4" fill="#8a4b13"/><ellipse cx="112" cy="170" rx="7" ry="4" fill="#8a4b13"/>' +
        '<ellipse cx="84" cy="178" rx="5" ry="3" fill="#8a4b13"/><ellipse cx="118" cy="148" rx="5" ry="3" fill="#8a4b13"/>' +
        '<path d="M72 146 L100 130" stroke="' + O + '" stroke-width="4"/>' });
    // wilde Haare hinten
    s += path('M52 100 Q36 70 54 50 Q54 26 80 28 Q96 10 118 24 Q144 18 148 46 Q168 64 150 100 Z', hair);
    s += head(skin);
    // Haare vorne
    s += path('M58 82 Q60 54 84 52 Q100 42 118 52 Q142 54 142 82 Q132 66 120 70 Q110 60 100 68 Q88 60 80 70 Q68 66 58 82 Z', hair);
    // Bart
    s += path('M60 94 Q58 142 100 146 Q142 142 140 94 Q130 116 100 114 Q70 116 60 94 Z', hair);
    // Monobraue
    s += '<path d="M72 78 Q86 70 100 78 Q114 70 128 78" fill="none" stroke="' + O + '" stroke-width="7" stroke-linecap="round"/>';
    s += eyes(90, 15, 7);
    // Knubbelnase
    s += '<ellipse cx="100" cy="102" rx="9" ry="7" fill="#d08c5c" stroke="' + O + '" stroke-width="3.5"/>';
    // Mund im Bart
    s += '<ellipse cx="100" cy="122" rx="9" ry="6" fill="#5a1f1f" stroke="' + O + '" stroke-width="3"/>';
    s += '<rect x="96" y="116" width="8" height="5" fill="#fff"/>';
    return wrap(s, 'Höhlenmensch');
  }

  function baby() {
    const skin = '#ffd9bd';
    let s = shadow(50);
    // Körper im Strampler (sitzend)
    s += path('M58 204 Q54 152 100 148 Q146 152 142 204 Q142 226 100 226 Q58 226 58 204 Z', '#7fd3f7');
    s += shine(80, 170, 10, 6);
    s += '<circle cx="100" cy="178" r="5" fill="#fff" stroke="' + O + '" stroke-width="3"/>';
    s += '<circle cx="100" cy="196" r="5" fill="#fff" stroke="' + O + '" stroke-width="3"/>';
    // Füße
    s += '<ellipse cx="76" cy="224" rx="16" ry="10" fill="#7fd3f7" stroke="' + O + '" stroke-width="4"/>';
    s += '<ellipse cx="124" cy="224" rx="16" ry="10" fill="#7fd3f7" stroke="' + O + '" stroke-width="4"/>';
    // winkende Ärmchen
    s += limb(64, 168, 44, 146, '#7fd3f7', 14) + circle(42, 142, 10, skin, 3.5);
    s += limb(136, 168, 156, 146, '#7fd3f7', 14) + circle(158, 142, 10, skin, 3.5);
    // großer Babykopf
    s += circle(46, 100, 11, skin, 3.5) + circle(154, 100, 11, skin, 3.5);
    s += circle(100, 96, 56, skin) + shine(76, 66, 14, 8);
    // Locke
    s += '<path d="M96 42 Q100 22 118 30 Q110 32 108 42" fill="none" stroke="' + O + '" stroke-width="4.5" stroke-linecap="round"/>';
    s += eyes(96, 20, 11);
    s += cheeks(116, 34);
    // Schnuller
    s += '<ellipse cx="100" cy="126" rx="18" ry="8" fill="#ff8fb1" stroke="' + O + '" stroke-width="3.5"/>';
    s += circle(100, 128, 7, '#ffd166', 3.5);
    return wrap(s, 'Baby');
  }

  function child() {
    const skin = '#ffd3b0';
    const hair = '#7a4a2a';
    let fig = shadow(46);
    // Schulranzen
    fig += path('M62 140 L58 186 L76 188 L78 140 Z', '#ffbe0b', 3.5);
    fig += body({ skin: skin, shirt: '#ff5d5d', sleeve: '#ff5d5d', legs: '#3d7bd9', shoes: '#ffffff',
      lHand: [52, 160], rHand: [150, 160],
      torsoExtra: path('M100 146 L104 156 L115 157 L107 164 L110 175 L100 169 L90 175 L93 164 L85 157 L96 156 Z', '#ffd166', 3) +
        '<path d="M80 134 L86 188" stroke="' + O + '" stroke-width="5"/>' + shine(84, 148, 6, 10) });
    fig += head(skin);
    // Stachelhaare
    fig += path('M58 88 Q52 62 66 52 L60 32 L82 44 L92 22 L104 42 L120 24 L122 46 L144 40 L136 60 Q148 72 142 88 L132 70 L122 78 L112 64 L100 76 L88 62 L78 78 L68 68 Z', hair);
    fig += eyes(90, 16, 9);
    fig += cheeks(106, 28);
    // breites Lachen
    fig += path('M84 104 Q100 124 116 104 Z', '#7a1f2b', 3.5);
    fig += '<path d="M90 114 Q100 120 110 114" fill="none" stroke="#ff7a95" stroke-width="5" stroke-linecap="round"/>';
    // Sommersprossen
    fig += '<g fill="#c47a4a"><circle cx="78" cy="100" r="1.6"/><circle cx="83" cy="103" r="1.6"/><circle cx="117" cy="103" r="1.6"/><circle cx="122" cy="100" r="1.6"/></g>';
    return wrap(scaled(0.86, fig), 'Kind');
  }

  function teen() {
    const skin = '#f5c39e';
    const hair = '#3b2a20';
    const hoodie = '#8b5cf6';
    let fig = shadow(50);
    fig += body({ skin: skin, shirt: hoodie, sleeve: hoodie, legs: '#2f4f8f', shoes: '#f1f1f1',
      rHand: [136, 160],
      torsoExtra: path('M82 170 L118 170 L114 186 L86 186 Z', '#7444e0', 3) +
        '<path d="M94 134 L92 156 M106 134 L108 156" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        shine(82, 146, 7, 10) });
    // Handy in der Hand
    fig += '<rect x="126" y="150" width="16" height="26" rx="3" fill="#222" stroke="' + O + '" stroke-width="3"/>';
    fig += '<rect x="129" y="154" width="10" height="16" rx="1" fill="#4cc9f0"/>';
    // Kapuze hinten
    fig += path('M64 128 Q100 150 136 128 L132 118 Q100 136 68 118 Z', '#6d3fe0', 3.5);
    fig += head(skin);
    // Kopfhörer am Hals
    fig += '<path d="M66 124 Q100 146 134 124" fill="none" stroke="' + O + '" stroke-width="9" stroke-linecap="round"/>';
    fig += '<path d="M66 124 Q100 146 134 124" fill="none" stroke="#20c997" stroke-width="4" stroke-linecap="round"/>';
    fig += circle(66, 126, 9, '#20c997', 3.5) + circle(134, 126, 9, '#20c997', 3.5);
    // Seitenscheitel-Frisur
    fig += path('M56 92 Q48 44 100 40 Q152 40 146 88 Q140 64 118 60 Q112 72 92 74 Q100 66 98 58 Q82 72 64 70 Q58 78 56 92 Z', hair);
    fig += '<path d="M76 78 L92 80 M108 80 L124 78" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/>';
    fig += eyes(92, 16, 8);
    // lässiges Grinsen
    fig += '<path d="M88 108 Q104 116 116 104" fill="none" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/>';
    return wrap(scaled(0.95, fig), 'Jugendlicher');
  }

  function adult() {
    const skin = '#e9b48a';
    const hair = '#4a3020';
    let s = shadow(54);
    // Aktentasche
    s += '<path d="M42 186 Q42 176 52 176 L60 176 Q70 176 70 186" fill="none" stroke="' + O + '" stroke-width="4"/>';
    s += '<rect x="34" y="184" width="44" height="32" rx="5" fill="#8a5a3c" stroke="' + O + '" stroke-width="4"/>';
    s += '<rect x="52" y="194" width="8" height="6" fill="#ffc531" stroke="' + O + '" stroke-width="2"/>';
    s += body({ skin: skin, shirt: '#d7ecff', sleeve: '#d7ecff', legs: '#34405a', shoes: '#5a3a22',
      lHand: [56, 176],
      torsoExtra: path('M86 132 L100 146 L114 132', '#fff', 3) +
        path('M96 144 L104 144 L108 180 L100 188 L92 180 Z', '#e63946', 3) +
        '<path d="M72 184 L128 184" stroke="' + O + '" stroke-width="6"/>' + shine(82, 152, 6, 10) });
    s += head(skin);
    // ordentliche Frisur
    s += path('M58 86 Q54 44 100 44 Q146 44 142 86 Q138 62 120 58 Q104 70 76 64 Q62 70 58 86 Z', hair);
    s += '<path d="M76 76 Q84 72 92 76 M108 76 Q116 72 124 76" fill="none" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/>';
    s += eyes(90, 16, 8);
    s += '<path d="M98 96 Q94 104 100 106" fill="none" stroke="' + O + '" stroke-width="3" stroke-linecap="round"/>';
    // freundliches Lächeln
    s += '<path d="M86 110 Q100 122 114 110" fill="none" stroke="' + O + '" stroke-width="4" stroke-linecap="round"/>';
    s += cheeks(106, 28, '#e88a7a');
    return wrap(s, 'Erwachsener');
  }

  function teacher() {
    const skin = '#f2c7a5';
    const hair = '#b5532f';
    let s = shadow(56);
    // Funkeln im Hintergrund
    s += '<g class="sparkles" fill="#ffd166" stroke="' + O + '" stroke-width="2.5">' +
      '<path d="M30 60 L34 70 L44 74 L34 78 L30 88 L26 78 L16 74 L26 70 Z"/>' +
      '<path d="M172 40 L175 48 L183 51 L175 54 L172 62 L169 54 L161 51 L169 48 Z"/>' +
      '<path d="M178 130 L181 137 L188 140 L181 143 L178 150 L175 143 L168 140 L175 137 Z"/></g>';
    // langer Rock + Beine
    s += limb(92, 196, 90, 216, skin, 12) + limb(108, 196, 110, 216, skin, 12);
    s += '<ellipse cx="86" cy="222" rx="14" ry="7" fill="#e63946" stroke="' + O + '" stroke-width="4"/>';
    s += '<ellipse cx="114" cy="222" rx="14" ry="7" fill="#e63946" stroke="' + O + '" stroke-width="4"/>';
    s += path('M72 178 L62 208 L138 208 L128 178 Z', '#f2b632');
    // Haare hinten
    s += path('M56 96 Q48 50 100 44 Q152 50 144 96 L148 126 Q130 132 122 118 L78 118 Q70 132 52 126 Z', hair);
    s += '<rect x="91" y="116" width="18" height="20" fill="' + skin + '" stroke="' + O + '" stroke-width="4"/>';
    // Oberteil + Strickjacke
    s += path('M68 152 Q70 130 100 130 Q130 130 132 152 L128 184 L72 184 Z', '#ffffff');
    s += path('M68 152 Q70 130 90 130 L98 184 L72 184 Z', '#1fb5a8');
    s += path('M132 152 Q130 130 110 130 L102 184 L128 184 Z', '#1fb5a8');
    s += '<circle cx="92" cy="152" r="2.5" fill="' + O + '"/><circle cx="94" cy="168" r="2.5" fill="' + O + '"/>';
    // Ansteck-Stern
    s += path('M118 146 L121 152 L128 153 L123 158 L124 165 L118 161 L112 165 L113 158 L108 153 L115 152 Z', '#ffd166', 2.5);
    // Arme: links mit Buch, rechts winkend
    s += limb(72, 144, 66, 178, '#1fb5a8', 14);
    s += '<g transform="rotate(-12 62 172)"><rect x="40" y="152" width="36" height="44" rx="4" fill="#e63946" stroke="' + O + '" stroke-width="4"/>' +
      '<rect x="46" y="160" width="24" height="6" rx="2" fill="#fff"/><path d="M44 190 L72 190" stroke="#fff" stroke-width="3"/></g>';
    s += circle(68, 180, 9, skin, 3.5);
    s += limb(128, 144, 150, 112, '#1fb5a8', 14) + circle(154, 106, 10, skin, 3.5);
    // Kopf
    s += head(skin);
    // Ohrringe
    s += '<circle cx="58" cy="104" r="4" fill="#ffd166" stroke="' + O + '" stroke-width="2.5"/>';
    s += '<circle cx="142" cy="104" r="4" fill="#ffd166" stroke="' + O + '" stroke-width="2.5"/>';
    // Pony + Dutt
    s += circle(100, 38, 18, hair);
    s += '<path d="M88 34 Q100 26 112 34" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>';
    s += path('M58 90 Q56 48 100 48 Q144 48 142 90 Q136 66 114 62 Q100 74 72 70 Q62 76 58 90 Z', hair);
    // Augen mit Wimpern + Brille
    s += eyes(90, 16, 7);
    s += '<path d="M76 82 L72 78 M80 80 L78 75 M124 82 L128 78 M120 80 L122 75" stroke="' + O + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<g fill="rgba(255,255,255,.25)" stroke="' + O + '" stroke-width="3.5"><circle cx="84" cy="90" r="13"/><circle cx="116" cy="90" r="13"/></g>';
    s += '<path d="M97 89 Q100 86 103 89" fill="none" stroke="' + O + '" stroke-width="3.5"/>';
    s += cheeks(108, 28);
    // Lächeln
    s += path('M86 108 Q100 124 114 108 Q100 114 86 108 Z', '#d6336c', 3);
    return wrap(s, 'Pädagogik-Lehrerin');
  }

  const BUILDERS = { devil: devil, caveman: caveman, baby: baby, child: child, teen: teen, adult: adult, teacher: teacher };
  const cache = {};

  function svg(key) {
    if (!BUILDERS[key]) throw new Error('Unbekannte Figur: ' + key);
    if (!cache[key]) cache[key] = BUILDERS[key]();
    return cache[key];
  }

  root.SocialCharacters = { svg: svg, keys: Object.keys(BUILDERS) };
})(typeof globalThis !== 'undefined' ? globalThis : this);
