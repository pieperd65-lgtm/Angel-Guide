(() => {
  'use strict';
  window.AGP_DATA = window.AGP_DATA || {};

  // Schnur-Helfer mit dunklem Halo-Freischnitt für echte Über-/Unter-Kreuzungen + rundem Glanzlicht
  const halo = (d, col, w = 4.2) =>
    `<path d="${d}" fill="none" stroke="#08121a" stroke-width="${w + 5.2}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="${Math.max(1, w * 0.24)}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Realistisches Metall-Öhr (zweiteilig: Rückseite vor der Schnur, Vorderbogen über der Schnur)
  const eyeBack = (cx, cy, r = 16, shank = 'left') => {
    const sh = shank === 'left'
      ? `<line x1="${cx - r - 26}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="#94a3b8" stroke-width="5.2" stroke-linecap="round"/><line x1="${cx - r - 24}" y1="${cy - 1.2}" x2="${cx - r}" y2="${cy - 1.2}" stroke="#e2e8f0" stroke-width="1.3" stroke-linecap="round"/>`
      : shank === 'down'
      ? `<line x1="${cx}" y1="${cy + r}" x2="${cx}" y2="${cy + r + 18}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>`
      : '';
    return sh +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#08121a" stroke-width="8.5"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="4.8"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e2e8f0" stroke-opacity="0.45" stroke-width="1.2"/>`;
  };
  // Vorderer Bogen des Öhrs, damit durchgefädelte Schnüre sichtbar HINDURCH laufen
  const eyeFrontArc = (cx, cy, r = 16, side = 'right') => {
    const d = side === 'right'
      ? `M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r}`
      : side === 'bottom'
      ? `M ${cx - r} ${cy} A ${r} ${r} 0 0 0 ${cx + r} ${cy}`
      : `M ${cx} ${cy + r} A ${r} ${r} 0 0 1 ${cx} ${cy - r}`;
    return `<path d="${d}" fill="none" stroke="#08121a" stroke-width="8.2" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#94a3b8" stroke-width="4.8" stroke-linecap="round"/>` +
      `<path d="${d}" fill="none" stroke="#e2e8f0" stroke-opacity="0.5" stroke-width="1.2" stroke-linecap="round"/>`;
  };

  // Echte 3D-Spiralwindungen mit getrennter Rück- und Vorderseite (Rückseite -> Kern -> Vorderseite)
  const helixWrap = (x0, cy, count, pitch, amp, col, w, drawCore) => {
    let back = '', front = '';
    for (let i = 0; i < count; i++) {
      const x = x0 + i * pitch;
      const xMid = x + pitch * 0.5;
      const xNext = x + pitch;
      // Hinter dem Kern (von oben nach unten)
      back += halo(`M ${xMid} ${cy - amp} C ${xMid + pitch * 0.45} ${cy - amp}, ${xNext + pitch * 0.05} ${cy + amp}, ${xNext} ${cy + amp}`, col, w);
      // Vor dem Kern (von unten nach oben)
      front += halo(`M ${x} ${cy + amp} C ${x - pitch * 0.05} ${cy + amp}, ${xMid - pitch * 0.45} ${cy - amp}, ${xMid} ${cy - amp}`, col, w);
    }
    return back + drawCore() + front;
  };

  // Fertige, eng gepackte Einzelwindungen für Schritt 4 (statt einfarbiger Rechtecke!)
  const coilBarrel = (x0, cy, count, pitch, halfH, col, w = 4.2) => {
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = x0 + i * pitch;
      out += halo(`M ${x} ${cy + halfH} C ${x - 2.2} ${cy}, ${x + pitch * 0.85} ${cy}, ${x + pitch * 0.65} ${cy - halfH}`, col, w);
    }
    return out;
  };

  // Kleiner gelber Richtungs-Pfeil
  const kArrow = (d, tipPts) =>
    `<path d="${d}" fill="none" stroke="#facc15" stroke-width="2" stroke-linecap="round" stroke-dasharray="4 3"/>` +
    `<polygon points="${tipPts}" fill="#facc15"/>`;

  // Helfer für Plättchenhaken (flaches Plättchen + Hakenschenkel + Bogen)
  const spadeHook = (y = 92) =>
    `<line x1="68" y1="${y}" x2="262" y2="${y}" stroke="#08121a" stroke-width="9" stroke-linecap="round"/>` +
    `<line x1="68" y1="${y}" x2="262" y2="${y}" stroke="#94a3b8" stroke-width="5.2" stroke-linecap="round"/>` +
    `<line x1="70" y1="${y - 1.3}" x2="260" y2="${y - 1.3}" stroke="#e2e8f0" stroke-width="1.3" stroke-linecap="round"/>` +
    `<ellipse cx="64" cy="${y}" rx="7" ry="12" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>` +
    `<path d="M 262 ${y} C 302 ${y}, 308 ${y + 44}, 262 ${y + 44} C 242 ${y + 44}, 238 ${y + 28}, 246 ${y + 22} L 252 ${y + 30}" fill="none" stroke="#94a3b8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

  window.AGP_DATA.knotsData = {
    palomar: {
      name: 'Palomar-Knoten',
      cat: 'oehr', catLabel: '🪝 Öhr &amp; Wirbel', strength: '~95 % Tragkraft', lines: 'Geflecht, Mono &amp; FC',
      use: 'Der sicherste Knoten für Wirbel, Snaps & Dropshot-Haken (auch bei Geflecht, ~95 % Tragkraft).',
      err: 'Schlaufe beim Zuziehen nicht sauber über den Knotenkopf gleiten lassen – dann klemmt die Schnur schief auf der Öhr-Kante.',
      usedIn: [{ t: 'rig', v: 2, l: '⚙️ Dropshot Rig' }, { t: 'grund', v: 2, l: '🐟 Köfi Grund' }, { t: 'sea', v: 2, l: '⚓ Pilken (NO)' }],
      steps: [
        {
          t: '1. Doppelte Schlaufe durchs Öhr',
          d: 'Lege die Schnur doppelt (Cyan = Hauptschnur, Kupfer = rücklaufendes Ende) und führe die Schlaufe durch das Öhr.',
          svg:
            eyeBack(134, 92, 18, 'none') +
            halo('M 346 84 L 84 84 C 58 84, 58 100, 84 100', '#56cfe1', 4) +
            halo('M 84 100 L 346 100', '#e09f3e', 4) +
            eyeFrontArc(134, 92, 18, 'right') +
            kArrow('M 102 58 Q 76 54 64 72', '60,76 62,67 69,71') +
            `<text x="36" y="46" fill="#facc15" font-size="10.5" font-weight="800">Schlaufe durchs Öhr</text>` +
            `<text x="234" y="70" fill="#56cfe1" font-size="10" font-weight="700">Hauptschnur</text>` +
            `<text x="234" y="120" fill="#e09f3e" font-size="10" font-weight="700">Freies Ende</text>`
        },
        {
          t: '2. Echten Überhandknoten legen',
          d: 'Binde mit der doppelten Schnur einen lockeren Überhandknoten (echte Über-/Unter-Kreuzungen) – das Öhr hängt unten frei.',
          svg:
            // Öhr hängt unten an der großen Bucht
            eyeBack(190, 146, 15, 'down') +
            // UNTERER Teil des Überhandknotens (geht oben-rechts HINTER den rechten Strang)
            halo('M 190 36 C 228 36, 232 68, 212 86', '#56cfe1', 3.6) +
            halo('M 190 42 C 220 42, 224 68, 206 84', '#e09f3e', 3.6) +
            // Rechter Hauptstrang (läuft ÜBER dem absteigenden Bogen bei x~218, dann runter zum Öhr und links wieder hoch)
            halo('M 346 72 L 236 72 C 212 72, 218 128, 190 128 C 158 128, 144 96, 156 62 C 164 42, 178 36, 190 36', '#56cfe1', 3.6) +
            halo('M 346 80 L 234 80 C 206 80, 210 122, 190 122 C 164 122, 152 94, 162 64 C 169 47, 180 42, 190 42', '#e09f3e', 3.6) +
            // Auslaufende Schlaufe kommt aus der Mitte HERAUS und läuft ÜBER den linken Bogen (x~154) nach links zur geschlossenen Bucht!
            halo('M 212 86 C 192 100, 160 98, 86 92 C 58 90, 58 76, 86 76', '#56cfe1', 3.6) +
            halo('M 206 84 C 188 94, 158 92, 86 84 C 66 83, 66 76, 86 76', '#e09f3e', 3.6) +
            eyeFrontArc(190, 146, 15, 'bottom') +
            `<text x="20" y="54" fill="#facc15" font-size="10.5" font-weight="800">Vordere Schlaufe</text>` +
            `<text x="248" y="52" fill="#cbd5e1" font-size="10" font-weight="700">Überhandknoten</text>` +
            `<text x="220" y="152" fill="#94a3b8" font-size="10" font-weight="700">Öhr hängt frei</text>`
        },
        {
          t: '3. Öhr/Haken durch die Schlaufe',
          d: 'Öffne die vordere Schlaufe weit und führe den gesamten Haken oder Wirbel komplett hindurch.',
          svg:
            // Rückseite der weit geöffneten Schlaufe HINTER dem Öhr
            halo('M 148 92 C 122 114, 126 164, 190 164', '#e09f3e', 3.8) +
            // Überhandknoten locker oberhalb des Öhrs
            halo('M 190 46 C 216 46, 220 70, 204 82', '#56cfe1', 3.5) +
            halo('M 346 72 L 222 72 C 206 72, 204 102, 190 102 C 174 102, 166 82, 172 60 C 176 50, 182 46, 190 46', '#56cfe1', 3.5) +
            halo('M 346 80 L 222 80 C 202 80, 200 96, 190 96 C 178 96, 172 80, 177 62', '#e09f3e', 3.5) +
            // Öhr/Haken steckt mitten in der geöffneten Schlaufe
            eyeBack(190, 122, 16, 'down') +
            // Vorderseite der Schlaufe VORN/UNTEN um das Öhr herum nach oben
            halo('M 204 82 C 232 94, 256 122, 246 146 C 238 162, 214 164, 190 164', '#56cfe1', 3.8) +
            halo('M 176 76 C 164 82, 156 86, 148 92', '#e09f3e', 3.8) +
            kArrow('M 256 150 Q 272 126 254 102', '250,98 259,101 253,107') +
            `<text x="262" y="130" fill="#facc15" font-size="10.5" font-weight="800">Über Öhr</text>` +
            `<text x="262" y="144" fill="#facc15" font-size="10.5" font-weight="800">hochziehen ↑</text>` +
            `<text x="24" y="134" fill="#cbd5e1" font-size="10" font-weight="700">Weit geöffnete</text>` +
            `<text x="24" y="148" fill="#cbd5e1" font-size="10" font-weight="700">Schlaufe</text>`
        },
        {
          t: '4. Anfeuchten & sauber festziehen',
          d: 'Gut anfeuchten, erst die Schlaufe über den Knotenkopf rutschen lassen, gleichmäßig festziehen und kurzes Ende abschneiden.',
          svg:
            eyeBack(92, 92, 17, 'left') +
            // Doppelter Sitz am Öhr
            halo('M 108 86 L 128 86 M 108 98 L 128 98', '#56cfe1', 4) +
            // Hauptschnur & kurzes Ende nach rechts
            halo('M 156 88 L 346 88', '#56cfe1', 4.2) +
            halo('M 156 97 L 194 108', '#e09f3e', 3.6) +
            // Echte eng liegende Knoten-Wicklungen (kein Rechteck!)
            coilBarrel(124, 92, 3, 9.5, 11.5, '#56cfe1', 4.4) +
            coilBarrel(129, 92, 3, 9.5, 10.5, '#e09f3e', 3.8) +
            eyeFrontArc(92, 92, 17, 'right') +
            `<line x1="184" y1="98" x2="178" y2="114" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="198" y="114" fill="#fda4af" font-size="9.5" font-weight="700">✂ kurz abschneiden</text>` +
            `<text x="164" y="152" fill="#34d399" font-size="11.5" font-weight="800">✓ Fertig (~95 % Tragkraft)</text>`
        }
      ]
    },

    clinch: {
      name: 'Verbesserter Clinch',
      cat: 'oehr', catLabel: '🪝 Öhr &amp; Wirbel', strength: '~85–90 % Tragkraft', lines: 'Mono &amp; Fluorocarbon',
      use: 'Klassiker für Monofil & Fluorocarbon an Wirbeln, Snaps und Haken (~85–90 % Tragkraft).',
      err: 'Bei dünner Geflochtener rutscht der einfache Clinch durch! Für Geflecht lieber Palomar oder Grinner wählen – oder bei Mono unbedingt Schritt 3 (durch beide Schlaufen) sauber ausführen.',
      usedIn: [{ t: 'nav', v: 'spinn', l: '🐟 Spinn-Aufbau' }, { t: 'grund', v: 0, l: '🧺 Feedern' }, { t: 'sea', v: 5, l: '✨ Paternoster' }],
      steps: [
        {
          t: '1. Schnur durchs Öhr führen',
          d: 'Führe ca. 15 cm freies Ende (Kupfer) durch das Öhr und lege es parallel zur Hauptschnur (Cyan) zurück.',
          svg:
            eyeBack(86, 92, 17, 'left') +
            halo('M 346 83 L 96 83 C 74 83, 74 101, 96 101', '#56cfe1', 4.2) +
            halo('M 96 101 L 272 101', '#e09f3e', 4.2) +
            eyeFrontArc(86, 92, 17, 'right') +
            kArrow('M 278 101 L 312 101', '318,101 309,97 309,105') +
            `<text x="200" y="68" fill="#56cfe1" font-size="10.5" font-weight="700">Hauptschnur</text>` +
            `<text x="176" y="124" fill="#e09f3e" font-size="10.5" font-weight="700">ca. 15 cm freies Ende</text>`
        },
        {
          t: '2. 5–7× um die Hauptschnur wickeln',
          d: 'Wickle das freie Ende (Kupfer) 5–7 Mal sauber um die Hauptschnur (Cyan) – am Öhr bleibt die kleine 1. Schlaufe offen.',
          svg:
            eyeBack(76, 92, 16, 'left') +
            // Rücklaufende 1. kleine Schlaufe vom Öhr zur ersten Windung
            halo('M 84 102 C 102 114, 122 114, 134 108', '#e09f3e', 4) +
            helixWrap(134, 92, 5, 22, 16, '#e09f3e', 4, () =>
              halo('M 346 92 L 88 92 C 74 92, 74 102, 84 102', '#56cfe1', 4.2)
            ) +
            // Freies Ende nach den Windungen mit Pfeil zurück Richtung Öhr
            halo('M 244 108 C 258 108, 266 98, 268 82', '#e09f3e', 4) +
            eyeFrontArc(76, 92, 16, 'right') +
            kArrow('M 264 68 Q 204 42 124 68', '118,70 128,71 124,63') +
            `<text x="98" y="138" fill="#facc15" font-size="10" font-weight="800">① 1. kleine Schlaufe</text>` +
            `<text x="150" y="42" fill="#e09f3e" font-size="10.5" font-weight="700">5–7× um Hauptschnur wickeln</text>`
        },
        {
          t: '3. Durch 1. kleine & 2. große Schlaufe',
          d: 'Führe das Ende erst durch ① die kleine Schlaufe direkt am Öhr – dadurch entsteht ② die große Schlaufe – und stecke es sofort wieder durch ② zurück!',
          svg:
            eyeBack(72, 96, 15, 'left') +
            // Unterer Bogen von der 1. kleinen Schlaufe zu den Windungen
            halo('M 80 105 C 98 118, 122 118, 136 111', '#e09f3e', 3.8) +
            // Rückseite der 2. großen Schlaufe (läuft oben von letzter Windung rüber und HINTER der Hauptschnur durch ①)
            halo('M 246 111 C 266 110, 268 42, 186 42 C 134 42, 108 66, 106 94', '#e09f3e', 3.8) +
            // 5 echte Spiralwindungen um die Hauptschnur
            helixWrap(136, 96, 5, 22, 15, '#e09f3e', 3.8, () =>
              halo('M 348 96 L 84 96 C 70 96, 70 105, 80 105', '#56cfe1', 4.2)
            ) +
            // Durch ① hindurch (kommt unten vor der unteren Schlaufe raus) -> biegt hoch -> läuft ÜBER die Windungen und DURCH ② (unter dem oberen Bogen von ②) hinaus!
            halo('M 106 94 C 104 128, 132 146, 166 132 C 194 120, 206 78, 222 52', '#e09f3e', 3.8) +
            // Oberer Bogen von ② ÜBER den austretenden Strang bei x~218, damit klar sichtbar ist: es geht DURCH ② hindurch!
            halo('M 248 56 C 232 45, 212 42, 192 42', '#e09f3e', 3.8) +
            // Spitze des austretenden Endes oben rechts über dem Bogen
            halo('M 222 52 L 234 32', '#e09f3e', 3.8) +
            eyeFrontArc(72, 96, 15, 'right') +
            kArrow('M 237 28 L 252 18', '257,15 247,16 252,23') +
            `<circle cx="106" cy="126" r="8.5" fill="#08121a" stroke="#facc15" stroke-width="1.5"/><text x="106" y="130" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800">1</text>` +
            `<circle cx="182" cy="64" r="8.5" fill="#08121a" stroke="#34d399" stroke-width="1.5"/><text x="182" y="68" text-anchor="middle" fill="#34d399" font-size="10" font-weight="800">2</text>` +
            `<text x="16" y="168" fill="#facc15" font-size="9.8" font-weight="800">① erst durch kleine Öhr-Schlaufe</text>` +
            `<text x="200" y="168" fill="#34d399" font-size="9.8" font-weight="800">② dann zurück durch große Schlaufe</text>`
        },
        {
          t: '4. Anfeuchten & sauber zusammenschieben',
          d: 'Gut anfeuchten, die Windungen langsam und faltenfrei ans Öhr schieben, festziehen und das Überstandsende auf 2–3 mm kürzen.',
          svg:
            eyeBack(86, 92, 17, 'left') +
            halo('M 102 92 L 346 92', '#56cfe1', 4.2) +
            halo('M 164 88 L 194 74', '#e09f3e', 3.6) +
            // 6 eng gestapelte echte Windungen am Öhr
            coilBarrel(106, 92, 6, 9.2, 11, '#e09f3e', 4.3) +
            eyeFrontArc(86, 92, 17, 'right') +
            `<line x1="184" y1="68" x2="188" y2="86" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="200" y="76" fill="#fda4af" font-size="9.5" font-weight="700">✂ 2–3 mm stehen lassen</text>` +
            `<text x="162" y="148" fill="#34d399" font-size="11.5" font-weight="800">✓ Sicher &amp; kompakt</text>`
        }
      ]
    },

    grinner: {
      name: 'Grinner / Uni-Knoten',
      cat: 'oehr', catLabel: '🪝 Öhr &amp; Wirbel', strength: '~90 % Tragkraft', lines: 'Geflecht, Mono &amp; FC',
      use: 'Der Allrounder für Geflecht, Mono & Fluorocarbon – zieht sich selbst zu und rutscht nicht durch.',
      err: 'Bei sehr glatter, dünner Geflochtener zu wenige Windungen legen – bei Geflecht mindestens 7–8 Windungen binden und erst leicht vorziehen, bevor er ans Öhr gleitet.',
      usedIn: [{ t: 'rig', v: 1, l: '⚙️ Shallow Rig' }, { t: 'grund', v: 1, l: '⚖️ Laufblei' }, { t: 'sea', v: 3, l: '🐟 Meeres-Gummi' }],
      steps: [
        {
          t: '1. Durchs Öhr & große Schlaufe legen',
          d: 'Führe die Schnur durch das Öhr, lege das freie Ende (Kupfer) parallel zurück und bilde eine weite untere Schlaufe.',
          svg:
            eyeBack(82, 82, 16, 'left') +
            halo('M 346 74 L 92 74 C 72 74, 72 90, 92 90', '#56cfe1', 4) +
            halo('M 92 90 L 274 90 C 306 90, 306 142, 266 142 L 136 142', '#e09f3e', 4) +
            eyeFrontArc(82, 82, 16, 'right') +
            kArrow('M 130 142 Q 112 138 118 116', '120,110 113,118 122,120') +
            `<text x="200" y="60" fill="#56cfe1" font-size="10.5" font-weight="700">Hauptschnur</text>` +
            `<text x="150" y="164" fill="#e09f3e" font-size="10.5" font-weight="800">Große untere Schlaufe</text>`
        },
        {
          t: '2. 5–6× um beide Stränge durch die Schlaufe',
          d: 'Wickle das freie Ende 5–6 Mal um BEIDE oberen Stränge (Cyan + Kupfer) und führe es bei jeder Windung innen durch die untere Schlaufe.',
          svg:
            eyeBack(74, 82, 15, 'left') +
            // Unterer Schlaufenstrang (jetzt klar und durchgehend sichtbar!)
            halo('M 276 92 C 304 92, 304 146, 266 146 L 146 146 C 128 146, 126 124, 134 108', '#e09f3e', 3.8) +
            // 5 echte Spiralwindungen um BEIDE oberen Stränge (y=76 Cyan & y=90 Kupfer) -> Rückseite -> beide Kernstränge -> Vorderseite
            helixWrap(142, 84, 5, 22, 19, '#e09f3e', 3.8, () =>
              halo('M 348 76 L 84 76 C 68 76, 68 90, 84 90', '#56cfe1', 4) +
              halo('M 84 90 L 276 90', '#e09f3e', 3.8)
            ) +
            // Das freie Ende tritt aus der letzten Windung durch die untere Schlaufe nach links/unten oder rechts heraus
            halo('M 252 103 C 260 118, 256 130, 272 132', '#e09f3e', 3.8) +
            eyeFrontArc(74, 82, 15, 'right') +
            kArrow('M 278 132 L 314 132', '320,132 311,128 311,136') +
            `<text x="128" y="42" fill="#facc15" font-size="10.2" font-weight="800">5–6× um BEIDE oberen Stränge</text>` +
            `<text x="124" y="168" fill="#e09f3e" font-size="10.2" font-weight="700">Unterer Schlaufenstrang (durchwickeln!)</text>`
        },
        {
          t: '3. Windungen sauber zusammenziehen',
          d: 'Anfeuchten und am freien Ende (Kupfer) ziehen, bis die Windungen ordentlich nebeneinander sitzen – der Knoten ist noch verschiebbar.',
          svg:
            eyeBack(82, 92, 16, 'left') +
            // Offene Öhr-Schlaufe + Hauptschnur
            halo('M 348 86 L 94 86 C 72 86, 72 102, 94 102 L 182 102', '#56cfe1', 4) +
            // Freies Ende nach rechts
            halo('M 232 98 L 288 112', '#e09f3e', 3.8) +
            // Echte eng gepackte Einzelwindungen (noch entfernt vom Öhr)
            coilBarrel(182, 92, 5, 10, 13, '#e09f3e', 4.2) +
            eyeFrontArc(82, 92, 16, 'right') +
            kArrow('M 294 114 L 326 122', '332,124 322,125 325,117') +
            kArrow('M 172 64 L 122 64', '116,64 125,60 125,68') +
            `<text x="108" y="54" fill="#facc15" font-size="10" font-weight="800">← gleich ans Öhr schieben</text>` +
            `<text x="236" y="142" fill="#e09f3e" font-size="10" font-weight="700">am Ende ziehen →</text>`
        },
        {
          t: '4. Ans Öhr schieben & festziehen',
          d: 'An der Hauptschnur (Cyan) ziehen, bis der komplette Knoten satt am Öhr sitzt. Kurz abschneiden – fertig!',
          svg:
            eyeBack(86, 92, 17, 'left') +
            halo('M 102 92 L 346 92', '#56cfe1', 4.2) +
            halo('M 156 97 L 190 108', '#e09f3e', 3.6) +
            coilBarrel(106, 92, 5, 9.8, 11.5, '#e09f3e', 4.4) +
            eyeFrontArc(86, 92, 17, 'right') +
            `<line x1="180" y1="96" x2="176" y2="114" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="196" y="114" fill="#fda4af" font-size="9.5" font-weight="700">✂ kurz abschneiden</text>` +
            `<text x="158" y="150" fill="#34d399" font-size="11.5" font-weight="800">✓ Perfekt für Geflecht &amp; Mono</text>`
        }
      ]
    },

    albright: {
      name: 'Albright-Knoten',
      cat: 'verb', catLabel: '🔗 Verbindung', strength: '~85 % Tragkraft', lines: 'Geflecht ↔ dickes FC / Mono',
      use: 'Verbindet dünnes Geflecht (Cyan) sicher mit dickerem Fluorocarbon/Mono-Vorfach (Kupfer).',
      err: 'Das freie Ende am Schluss auf der falschen Seite aus der Vorfach-Bucht führen – dann zieht sich der Knoten unter Last auf! Immer exakt gleiche Seite raus wie rein.',
      usedIn: [{ t: 'nav', v: 'spinn', l: '🐟 Spinn-Aufbau' }, { t: 'sea', v: 1, l: '🏖️ Brandungs-Schlagschnur' }, { t: 'rig', v: 4, l: '⚙️ Carolina Rig' }],
      steps: [
        {
          t: '1. Vorfach-Schlaufe bilden & Geflecht einlegen',
          d: 'Lege das dickere Vorfach (Kupfer) zu einer einfachen U-Schlaufe und führe das Geflecht (Cyan) von unten in die Bucht hinein.',
          svg:
            // Rückseite/unterer Strang der dicken Vorfach-Schlaufe
            halo('M 346 112 L 106 112 C 74 112, 74 78, 106 78', '#e09f3e', 5.2) +
            // Geflecht kommt von links UNTER dem linken Bogen herein und läuft in die Schlaufe
            halo('M 32 104 L 94 104 C 106 104, 114 95, 134 95 L 254 95', '#56cfe1', 3.6) +
            // Oberer Strang der Vorfach-Schlaufe ÜBER das eintretende Geflecht
            halo('M 78 92 C 78 82, 90 78, 106 78 L 346 78', '#e09f3e', 5.2) +
            kArrow('M 260 95 Q 282 95 278 66', '276,60 274,69 282,67') +
            `<text x="30" y="56" fill="#56cfe1" font-size="10.5" font-weight="700">Geflecht (dünn)</text>` +
            `<text x="208" y="56" fill="#e09f3e" font-size="10.5" font-weight="700">FC / Mono-Schlaufe (dick)</text>`
        },
        {
          t: '2. 8–10× eng um beide Vorfach-Stränge wickeln',
          d: 'Wickle das Geflecht (Cyan) sauber Windung an Windung 8–10 Mal um BEIDE Stränge der dicken Vorfach-Schlaufe zurück Richtung Bucht.',
          svg:
            // Echte 3D-Spiralwindungen von Cyan um BEIDE dicken Kupfer-Stränge!
            helixWrap(116, 95, 7, 19, 24, '#56cfe1', 3.5, () =>
              halo('M 346 82 L 104 82 C 74 82, 74 108, 104 108 L 346 108', '#e09f3e', 5.2) +
              halo('M 32 106 L 108 106', '#56cfe1', 3.6)
            ) +
            // Freies Geflecht-Ende links bereit zum Zurückstecken
            halo('M 116 119 C 102 122, 96 114, 96 104', '#56cfe1', 3.5) +
            kArrow('M 244 54 L 132 54', '126,54 135,50 135,58') +
            `<text x="128" y="42" fill="#facc15" font-size="10.2" font-weight="800">← eng zurück Richtung Schlaufe wickeln</text>`
        },
        {
          t: '3. Auf derselben Seite zurück durch die Schlaufe',
          d: 'Stecke das Geflecht-Ende auf EXAKT derselben Seite wieder aus der Vorfach-Bucht heraus, auf der die Hauptschnur hineinging!',
          svg:
            // Rückseite der Windungen + Kern + Vorderseite
            helixWrap(126, 95, 6, 19, 23, '#56cfe1', 3.5, () =>
              halo('M 346 82 L 104 82 C 74 82, 74 108, 104 108 L 346 108', '#e09f3e', 5.2) +
              halo('M 32 90 L 118 90', '#56cfe1', 3.6)
            ) +
            // Rückführung des Endes durch die Bucht nach links unten (selbe Seite!)
            halo('M 126 118 C 110 122, 102 110, 94 102 L 42 126', '#56cfe1', 3.6) +
            // Bucht-Bogen nochmal lokal drüber bei x=80 damit klar ist: Schnur geht HINDURCH!
            halo('M 80 96 C 80 86, 90 82, 102 82', '#e09f3e', 5.2) +
            kArrow('M 52 132 L 32 142', '26,145 36,144 32,137') +
            `<text x="18" y="164" fill="#facc15" font-size="10.2" font-weight="800">Gleiche Seite raus wie rein!</text>`
        },
        {
          t: '4. Anfeuchten, festziehen & kürzen',
          d: 'Gut anfeuchten, die Windungen behutsam zusammenschieben, beide Hauptschnüre festziehen und beide Überstände kurz abschneiden.',
          svg:
            // Hauptschnur links (Cyan) & Vorfach rechts (Kupfer)
            halo('M 28 92 L 138 92', '#56cfe1', 3.8) +
            halo('M 226 92 L 352 92', '#e09f3e', 5.2) +
            // Kleine sichtbare Vorfach-Bucht links am Knotenkopf
            halo('M 142 86 C 130 86, 130 98, 142 98', '#e09f3e', 4.8) +
            // 9 dicht gepackte schlanke Geflecht-Windungen über dem Vorfach
            coilBarrel(142, 92, 9, 8.8, 10.5, '#56cfe1', 3.8) +
            // Kurze abgeschnittene Enden angedeutet
            `<line x1="138" y1="101" x2="122" y2="112" stroke="#56cfe1" stroke-width="2.6" stroke-linecap="round"/>` +
            `<line x1="226" y1="101" x2="244" y2="112" stroke="#e09f3e" stroke-width="3.2" stroke-linecap="round"/>` +
            `<text x="108" y="148" fill="#34d399" font-size="11.5" font-weight="800">✓ Schlank &amp; sicher durch die Ringe</text>`
        }
      ]
    },

    fg: {
      name: 'FG-Knoten',
      cat: 'verb', catLabel: '🔗 Verbindung', strength: '~98 % Tragkraft', lines: 'Geflecht ↔ Fluorocarbon / Mono',
      use: 'Der dünnste und stärkste Verbindungsknoten (Geflecht ↔ Fluorocarbon) – flutscht lautlos durch Mikro-Ringe.',
      err: 'Zu locker gewickelt oder vor den halben Schlägen nicht richtig unter Zug gesetzt – erst wenn sich das Geflecht sichtbar ins FC „eingräbt“, hält der FG bombenfest.',
      usedIn: [{ t: 'nav', v: 'spinn', l: '🐟 Spinn-Aufbau' }, { t: 'rig', v: 0, l: '⚙️ Jig-Rig' }, { t: 'sea', v: 2, l: '⚓ Pilken &amp; Meer' }],
      steps: [
        {
          t: '1. Geflecht straff spannen, FC quer anlegen',
          d: 'Spanne das Geflecht (Cyan) straff auf Zug (links = Rute) und lege das dickere FC-Vorfach (Kupfer) quer an.',
          svg:
            // FC von unten kommend (geht zuerst UNTER das straffe Geflecht)
            halo('M 214 148 L 198 92', '#e09f3e', 5) +
            // Straffes Geflecht ÜBER das FC
            halo('M 30 92 L 350 92', '#56cfe1', 3.8) +
            // FC weiter nach oben
            halo('M 198 92 L 188 42', '#e09f3e', 5) +
            kArrow('M 70 74 L 36 74', '30,74 39,70 39,78') +
            kArrow('M 310 74 L 344 74', '350,74 341,70 341,78') +
            kArrow('M 206 50 Q 230 62 224 84', '222,90 229,82 220,81') +
            `<text x="34" y="64" fill="#56cfe1" font-size="10" font-weight="800">← straff gespannt →</text>` +
            `<text x="226" y="146" fill="#e09f3e" font-size="10.2" font-weight="700">FC-Vorfach (dick)</text>`
        },
        {
          t: '2. 16–20× abwechselnd ÜBER & UNTER kreuzen',
          d: 'Führe das FC abwechselnd über und unter dem straffen Geflecht hin und her – so flechtet sich das Geflecht wie eine „Fingerfalle“ um das FC.',
          svg:
            // UNTER-Passagen (gerade Kreuzungen 2, 4, 6) ZUERST zeichnen, damit Cyan sie sauber überdeckt!
            halo('M 140 60 L 166 124', '#e09f3e', 4.6) +
            halo('M 192 60 L 218 124', '#e09f3e', 4.6) +
            halo('M 244 60 L 270 124', '#e09f3e', 4.6) +
            // Straffes Geflecht in der Mitte (überdeckt Passagen 2, 4, 6!)
            halo('M 28 92 L 352 92', '#56cfe1', 3.8) +
            // ÜBER-Passagen (ungerade Kreuzungen 1, 3, 5) DANACH zeichnen -> liegen klar ÜBER dem Geflecht!
            halo('M 114 124 L 140 60', '#e09f3e', 4.6) +
            halo('M 166 124 L 192 60', '#e09f3e', 4.6) +
            halo('M 218 124 L 244 60', '#e09f3e', 4.6) +
            // Auslaufendes Haupt-FC rechts
            halo('M 270 124 C 284 124, 294 108, 344 108', '#e09f3e', 4.6) +
            // Kleine Beschriftungen für den Wechsel
            `<text x="114" y="46" fill="#facc15" font-size="9.5" font-weight="800">über</text>` +
            `<text x="148" y="142" fill="#94a3b8" font-size="9.5" font-weight="800">unter</text>` +
            `<text x="170" y="46" fill="#facc15" font-size="9.5" font-weight="800">über</text>` +
            `<text x="200" y="142" fill="#94a3b8" font-size="9.5" font-weight="800">unter</text>` +
            `<text x="224" y="46" fill="#facc15" font-size="9.5" font-weight="800">über</text>` +
            `<text x="58" y="166" fill="#cbd5e1" font-size="10" font-weight="700">Jeder Wechsel zieht das Geflecht eng ums FC!</text>`
        },
        {
          t: '3. 2–3 halbe Schläge um BEIDE Schnüre',
          d: 'Sichere die eng gestauchten Wicklungen links mit 2–3 halben Schlägen um Hauptschnur (Cyan) + kurzes FC-Ende (Kupfer), dann kräftig zuziehen.',
          svg:
            // Hauptschnur (links) + kurzes FC-Ende parallel
            halo('M 28 86 L 164 86', '#56cfe1', 3.8) +
            halo('M 68 98 L 164 98', '#e09f3e', 4.8) +
            // Haupt-FC geht rechts weiter zum Köder
            halo('M 254 92 L 352 92', '#e09f3e', 5) +
            // Enges geripptes FG-Geflecht in der Mitte (10 feine Rippen, kein Rechteck!)
            coilBarrel(164, 92, 10, 8.8, 8.5, '#56cfe1', 3.4) +
            // Ein klar sichtbarer Halber Schlag (Cyan-Ende) um BEIDE Schnüre links bei x=122..152
            halo('M 156 98 C 156 124, 118 124, 118 92 C 118 60, 148 60, 146 82', '#56cfe1', 3.6) +
            // Überkreuzung im halben Schlag: freies Ende schlüpft durch die Schlaufe nach unten-links
            halo('M 146 82 C 144 106, 134 114, 126 134', '#56cfe1', 3.6) +
            kArrow('M 122 140 L 106 154', '101,158 110,156 105,149') +
            `<text x="166" y="64" fill="#56cfe1" font-size="10" font-weight="800">Geripptes FG-Geflecht</text>` +
            `<text x="18" y="54" fill="#facc15" font-size="10" font-weight="800">Halber Schlag um</text>` +
            `<text x="18" y="68" fill="#facc15" font-size="10" font-weight="800">Geflecht + FC-Ende</text>`
        },
        {
          t: '4. FC kurz abschneiden & Abschluss-Schläge',
          d: 'Schneide das kurze FC-Ende bündig ab und setze 4–5 wechselnde halbe Schläge nur noch auf die Hauptschnur (Cyan) – fertig!',
          svg:
            // Hauptschnur links (Cyan) & Vorfach rechts (Kupfer)
            halo('M 28 92 L 114 92', '#56cfe1', 3.8) +
            halo('M 254 92 L 352 92', '#e09f3e', 5) +
            // 4 kleine Abschluss-Schläge nur auf dem Geflecht links (x=114..148)
            coilBarrel(116, 92, 4, 8, 6.2, '#56cfe1', 3.2) +
            // Schnittstelle des kurzen FC-Endes (sauber gekürzt)
            `<line x1="154" y1="76" x2="154" y2="108" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/>` +
            // 10 eng anliegende FG-Rippen auf dem FC-Vorfach (x=162..250)
            coilBarrel(162, 92, 10, 8.8, 8.2, '#56cfe1', 3.5) +
            `<text x="80" y="64" fill="#56cfe1" font-size="9.5" font-weight="700">4–5 Halbe Schläge</text>` +
            `<text x="148" y="124" text-anchor="middle" fill="#fda4af" font-size="9.2" font-weight="700">✂ FC bündig</text>` +
            `<text x="182" y="64" fill="#e09f3e" font-size="9.5" font-weight="700">FG-Geflecht</text>` +
            `<text x="92" y="156" fill="#34d399" font-size="11.5" font-weight="800">✓ Maximal dünn &amp; ~98 % Tragkraft</text>`
        }
      ]
    },

    schlaufe: {
      name: 'Chirurgen-Schlaufenknoten',
      cat: 'schlaufe', catLabel: '➰ Schlaufe &amp; Seitenarm', strength: '~85–90 % Tragkraft', lines: 'Mono &amp; Fluorocarbon (Vorfächer)',
      use: 'Die schnellste, rutschfeste Endschlaufe zum Vorfach-Einschlaufen (Schlaufe-in-Schlaufe) beim Stippen, Feedern, Grundangeln und für Blei-Sollbruchstellen.',
      err: 'Nur 1× statt 2× durchstecken (einfache Schlaufe verliert deutlich mehr Tragkraft!) oder trocken zuziehen – immer sauber anfeuchten und die Schlaufe nicht zu groß wählen.',
      usedIn: [{ t: 'nav', v: 'stippen', l: '🥢 Stippen &amp; Pose' }, { t: 'grund', v: 0, l: '🧺 Feedern' }, { t: 'sea', v: 4, l: '🪝 Tiefsee-Sollbruchstelle' }],
      steps: [
        {
          t: '1. Schnurende doppelt zu einer Bucht legen',
          d: 'Lege die letzten 10–15 cm deines Vorfachs (Kupfer) parallel an die Hauptschnur (Cyan), sodass links eine saubere U-Schlaufe entsteht.',
          svg:
            halo('M 346 80 L 96 80 C 62 80, 62 110, 96 110', '#56cfe1', 4.2) +
            halo('M 96 110 L 298 110', '#e09f3e', 4.2) +
            kArrow('M 178 52 Q 140 50 128 70', '124,75 125,65 133,69') +
            `<text x="190" y="64" fill="#56cfe1" font-size="10.5" font-weight="700">Vorfach / Hauptschnur</text>` +
            `<text x="180" y="132" fill="#e09f3e" font-size="10.5" font-weight="700">Doppelt gelegtes Ende</text>` +
            `<text x="26" y="142" fill="#facc15" font-size="10" font-weight="800">Künftige Schlaufe</text>`
        },
        {
          t: '2. Doppelten Überhand-Ring formen',
          d: 'Bilde mit dem doppelten Strang einen weiten Kreis (Ring) und führe die linke Schlaufenspitze von hinten nach vorn durch den Ring.',
          svg:
            halo('M 192 42 C 238 42, 242 84, 212 106', '#56cfe1', 3.8) +
            halo('M 192 49 C 230 49, 234 84, 206 102', '#e09f3e', 3.8) +
            halo('M 348 84 L 222 84 C 194 84, 152 124, 146 84 C 142 54, 166 42, 192 42', '#56cfe1', 3.8) +
            halo('M 348 92 L 220 92 C 190 92, 158 116, 153 84 C 150 60, 170 49, 192 49', '#e09f3e', 3.8) +
            halo('M 212 106 C 188 124, 134 118, 76 104 C 52 98, 52 84, 78 88', '#56cfe1', 3.8) +
            halo('M 206 102 C 186 116, 136 112, 78 96 C 62 92, 64 86, 78 88', '#e09f3e', 3.8) +
            kArrow('M 108 134 Q 146 154 190 132', '196,128 186,129 191,137') +
            `<text x="16" y="42" fill="#facc15" font-size="10.2" font-weight="800">1. Durchgang durch Ring</text>` +
            `<text x="122" y="168" fill="#cbd5e1" font-size="10" font-weight="700">Gleich noch ein 2. Mal durchstecken!</text>`
        },
        {
          t: '3. Schlaufe ein ZWEITES Mal durchstecken!',
          d: 'Führe die geschlossene Schlaufenspitze ein zweites Mal in derselben Richtung durch den Ring – das macht den echten Chirurgen-Schlaufenknoten doppelt sicher.',
          svg:
            halo('M 202 38 C 248 38, 250 86, 218 108', '#56cfe1', 3.6) +
            halo('M 202 45 C 240 45, 242 86, 212 104', '#e09f3e', 3.6) +
            halo('M 184 44 C 224 44, 228 84, 200 104', '#56cfe1', 3.6) +
            halo('M 184 51 C 216 51, 220 84, 194 100', '#e09f3e', 3.6) +
            halo('M 348 84 L 228 84 C 192 84, 152 118, 146 84 C 142 54, 166 38, 202 38', '#56cfe1', 3.6) +
            halo('M 348 92 L 226 92 C 190 92, 158 112, 153 84 C 150 60, 170 45, 202 45', '#e09f3e', 3.6) +
            halo('M 200 104 C 174 124, 128 116, 68 104 C 42 98, 42 82, 70 86 L 136 92', '#56cfe1', 3.8) +
            halo('M 194 100 C 172 116, 128 110, 70 96', '#e09f3e', 3.6) +
            kArrow('M 44 64 L 22 64', '16,64 25,60 25,68') +
            kArrow('M 326 64 L 350 64', '356,64 347,60 347,68') +
            `<text x="190" y="166" text-anchor="middle" fill="#facc15" font-size="10.2" font-weight="800">2× durchgesteckt → feucht &amp; gleichmäßig ziehen!</text>`
        },
        {
          t: '4. Anfeuchten, festziehen & Ende kürzen',
          d: 'Gut anfeuchten, an der linken Schlaufe und der rechten Hauptschnur gleichmäßig festziehen und das kurze Ende (Kupfer) auf 2–3 mm abschneiden.',
          svg:
            halo('M 156 92 C 132 68, 44 68, 44 92 C 44 116, 132 116, 156 92', '#56cfe1', 4.2) +
            halo('M 198 92 L 350 92', '#56cfe1', 4.2) +
            halo('M 196 97 L 230 112', '#e09f3e', 3.6) +
            coilBarrel(156, 92, 4, 10, 11.5, '#56cfe1', 4.2) +
            coilBarrel(161, 92, 3, 10, 10, '#e09f3e', 3.6) +
            `<line x1="216" y1="98" x2="212" y2="116" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="228" y="118" fill="#fda4af" font-size="9.5" font-weight="700">✂ 2–3 mm stehen lassen</text>` +
            `<text x="98" y="148" fill="#34d399" font-size="11.5" font-weight="800">✓ Fertige Vorfach-Schlaufe (~85–90 %)</text>`
        }
      ]
    },

    rapala: {
      name: 'Rapala-Knoten (Köderschlaufe)',
      cat: 'schlaufe', catLabel: '➰ Schlaufe &amp; Seitenarm', strength: '~85–90 % Tragkraft', lines: 'Mono &amp; Fluorocarbon (ohne Snap)',
      use: 'Bildet eine feste, offene Schlaufe direkt am Köderöhr – Wobbler, Twitchbaits, Popper, Küstenwobbler &amp; Wacky-Haken spielen deutlich lebendiger als mit starrem Knoten!',
      err: 'Zu große Schlaufe lassen (dann fängt sich der vordere Drilling darin!) – optimal sind ca. 1–1,5 cm Schlaufenlänge. Für dünnes Geflecht ungeeignet (immer ins FC/Mono-Vorfach binden!).',
      usedIn: [{ t: 'lure', v: 'wobbler', l: '🐟 Wobbler / Twitchbait' }, { t: 'lure', v: 'topwater', l: '🐟 Topwater / Popper' }, { t: 'rig', v: 9, l: '⚙️ Wacky Rig' }, { t: 'sea', v: 0, l: '🪨 Küstenspinnen' }],
      steps: [
        {
          t: '1. Einfachen Überhandknoten & durchs Öhr',
          d: 'Binde ca. 15 cm vor dem Ende einen LOCKEREN einfachen Überhandknoten ins Vorfach und führe das freie Ende (Kupfer) durch das Köderöhr.',
          svg:
            eyeBack(76, 92, 16, 'left') +
            halo('M 215 58 C 242 58, 244 86, 224 102', '#56cfe1', 4) +
            halo('M 350 86 L 246 86 C 228 86, 214 114, 198 92 C 188 76, 198 58, 215 58', '#56cfe1', 4) +
            halo('M 224 102 C 204 114, 174 86, 152 86 L 86 86 C 68 86, 68 102, 86 102', '#56cfe1', 4) +
            halo('M 86 102 L 178 102', '#e09f3e', 4) +
            eyeFrontArc(76, 92, 16, 'right') +
            kArrow('M 184 102 Q 204 102 212 88', '215,82 206,87 214,91') +
            `<text x="172" y="44" fill="#facc15" font-size="10" font-weight="800">Lockerer Überhandknoten</text>` +
            `<text x="98" y="132" fill="#e09f3e" font-size="10" font-weight="700">Ende zurück zum Knoten →</text>`
        },
        {
          t: '2. Zurück durch den Überhandknoten stecken',
          d: 'Führe das freie Ende (Kupfer) sauber durch die offene Mitte des lockeren Überhandknotens – das bestimmt die Größe deiner offenen Köderschlaufe!',
          svg:
            eyeBack(76, 92, 16, 'left') +
            halo('M 208 58 C 234 58, 236 86, 218 100', '#56cfe1', 4) +
            halo('M 350 86 L 238 86 C 222 86, 208 110, 192 92 C 184 76, 192 58, 208 58', '#56cfe1', 4) +
            halo('M 218 100 C 198 110, 174 82, 150 82 L 86 82 C 68 82, 68 102, 86 102', '#56cfe1', 4) +
            halo('M 86 102 L 176 102 C 194 102, 206 86, 218 76 L 258 62', '#e09f3e', 4) +
            halo('M 192 92 C 186 80, 190 64, 202 59', '#56cfe1', 4) +
            eyeFrontArc(76, 92, 16, 'right') +
            kArrow('M 264 60 Q 290 54 300 76', '302,82 303,72 295,75') +
            `<text x="98" y="132" fill="#34d399" font-size="10" font-weight="800">Offene Köderschlaufe (ca. 1 cm)</text>` +
            `<text x="236" y="44" fill="#facc15" font-size="10" font-weight="800">Jetzt 3–4× wickeln →</text>`
        },
        {
          t: '3. 3–4× wickeln & zurück durch Knoten + Schlaufe',
          d: 'Wickle das Ende 3–4 Mal um die Hauptschnur (Cyan), stecke es erst zurück durch den Überhandknoten ① und dann durch die dabei entstehende neue Schlaufe ②!',
          svg:
            eyeBack(64, 96, 14, 'left') +
            halo('M 152 68 C 170 68, 172 96, 158 106 C 142 114, 128 86, 112 86 L 74 86 C 58 86, 58 106, 74 106 L 146 106', '#56cfe1', 3.6) +
            halo('M 278 108 C 296 104, 294 40, 224 40 C 182 40, 160 58, 154 88', '#e09f3e', 3.6) +
            helixWrap(186, 96, 4, 22, 15, '#e09f3e', 3.6, () =>
              halo('M 352 96 L 164 96', '#56cfe1', 4)
            ) +
            halo('M 154 88 C 150 124, 174 140, 206 126 C 228 116, 238 78, 254 44 L 266 26', '#e09f3e', 3.6) +
            halo('M 278 52 C 264 42, 246 40, 224 40', '#e09f3e', 3.6) +
            eyeFrontArc(64, 96, 14, 'right') +
            `<circle cx="152" cy="124" r="8" fill="#08121a" stroke="#facc15" stroke-width="1.5"/><text x="152" y="128" text-anchor="middle" fill="#facc15" font-size="9.5" font-weight="800">1</text>` +
            `<circle cx="226" cy="58" r="8" fill="#08121a" stroke="#34d399" stroke-width="1.5"/><text x="226" y="62" text-anchor="middle" fill="#34d399" font-size="9.5" font-weight="800">2</text>` +
            `<text x="14" y="168" fill="#facc15" font-size="9.6" font-weight="800">① zurück durch Überhandknoten · ② durch große Schlaufe</text>`
        },
        {
          t: '4. Anfeuchten & feste Schlaufe zuziehen',
          d: 'Gut anfeuchten und gleichzeitig an Köder, Hauptschnur und kurzem Ende vorsichtig festziehen. Das Öhr hängt frei beweglich in der stehenden Schlaufe!',
          svg:
            eyeBack(76, 92, 16, 'left') +
            halo('M 164 88 C 142 74, 72 74, 72 92 C 72 110, 142 110, 164 96', '#56cfe1', 4.1) +
            halo('M 218 92 L 350 92', '#56cfe1', 4.2) +
            halo('M 212 86 L 240 72', '#e09f3e', 3.5) +
            coilBarrel(164, 92, 5, 10, 11, '#e09f3e', 4.1) +
            eyeFrontArc(76, 92, 16, 'right') +
            `<line x1="230" y1="68" x2="234" y2="84" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="244" y="76" fill="#fda4af" font-size="9.5" font-weight="700">✂ kürzen</text>` +
            `<text x="108" y="148" fill="#34d399" font-size="11.5" font-weight="800">✓ Freies Spiel ohne Snap (~88 %)</text>`
        }
      ]
    },

    plaettchen: {
      name: 'Plättchenhaken-Knoten (Snell)',
      cat: 'pose', catLabel: '🎈 Pose &amp; Haken', strength: '~90–95 % Tragkraft', lines: 'Mono &amp; FC (auch für Circle Hooks!)',
      use: 'Der Klassiker für öhrlose Friedfisch-, Aal- und Butthaken – zieht die Schnur kerzengerade am Schenkel entlang. Auch genial als „Snell-Knot“ für Norwegen-Circle-Hooks!',
      err: 'Die Schnur an der falschen Seite (Rücken statt Innenseite) am Plättchen austreten lassen – sie MUSS immer an der Innenseite (zur Hakenspitze hin) heraustreten, sonst dreht der Haken beim Anhieb weg!',
      usedIn: [{ t: 'nav', v: 'stippen', l: '🥢 Stippen &amp; Pose' }, { t: 'grund', v: 0, l: '🧺 Feedern' }, { t: 'grund', v: 1, l: '⚖️ Aal &amp; Grund' }, { t: 'sea', v: 1, l: '🏖️ Buttlöffel / Brandung' }, { t: 'sea', v: 4, l: '🪝 Tiefsee-Naturköder' }],
      steps: [
        {
          t: '1. Lange Schlaufe am Hakenschenkel anlegen',
          d: 'Halte das Hakenplättchen links und lege eine lange, offene Schnurschlaufe (Kupfer) parallel an den Hakenschenkel (Hauptschnur Cyan läuft nach links über das Plättchen).',
          svg:
            spadeHook(92) +
            halo('M 18 82 L 222 82 C 242 82, 242 126, 214 126 L 106 126', '#56cfe1', 3.8) +
            halo('M 106 126 L 76 126', '#e09f3e', 3.8) +
            kArrow('M 118 144 Q 146 154 156 120', '158,114 151,122 160,123') +
            `<text x="16" y="64" fill="#56cfe1" font-size="10.2" font-weight="700">← Hauptschnur (über Plättchen)</text>` +
            `<text x="98" y="162" fill="#facc15" font-size="10" font-weight="800">Mit unterem Strang gleich aufwärts wickeln</text>`
        },
        {
          t: '2. 6–8× eng Richtung Plättchen wickeln',
          d: 'Wickle das freie Ende (Kupfer) von rechts nach links (Richtung Plättchen!) 6–8 Mal sauber und eng um Hakenschenkel UND oberen Schnurstrang.',
          svg:
            helixWrap(116, 90, 6, 17, 17, '#e09f3e', 3.8, () =>
              spadeHook(92) +
              halo('M 18 82 L 224 82 C 242 82, 242 126, 216 126 L 116 126', '#56cfe1', 3.8)
            ) +
            halo('M 116 107 C 102 110, 96 120, 114 126', '#e09f3e', 3.8) +
            kArrow('M 206 52 L 126 52', '120,52 129,48 129,56') +
            `<text x="112" y="42" fill="#facc15" font-size="10" font-weight="800">← 6–8× eng Richtung Plättchen</text>`
        },
        {
          t: '3. Windungen halten & Hauptschnur ziehen',
          d: 'Halte die Windungen mit Daumen und Zeigefinger am Schenkel fest, feuchte sie an und ziehe langsam an der Hauptschnur (Cyan) nach links, bis sich die rechte Schlaufe unter die Windungen zieht.',
          svg:
            spadeHook(92) +
            halo('M 18 84 L 114 84', '#56cfe1', 4) +
            halo('M 206 86 C 234 86, 234 114, 206 114 L 114 114', '#e09f3e', 3.6) +
            coilBarrel(114, 92, 6, 14, 14, '#e09f3e', 4) +
            kArrow('M 64 62 L 24 62', '18,62 27,58 27,66') +
            `<text x="20" y="50" fill="#56cfe1" font-size="10" font-weight="800">← langsam ziehen</text>` +
            `<text x="128" y="156" fill="#facc15" font-size="10" font-weight="800">Schlaufe klemmt sich unter den Windungen fest!</text>`
        },
        {
          t: '4. Ans Plättchen schieben (Innenseite!)',
          d: 'Schiebe die fertige Wicklung satt bis ans Plättchen, prüfe dass die Hauptschnur an der INNENSEITE (zur Hakenspitze!) austritt, und kürze das überstehende Ende rechts.',
          svg:
            spadeHook(92) +
            halo('M 18 100 L 76 100', '#56cfe1', 4.2) +
            halo('M 136 96 L 172 112', '#e09f3e', 3.4) +
            coilBarrel(76, 92, 7, 8.8, 10.5, '#e09f3e', 4.1) +
            `<line x1="158" y1="98" x2="154" y2="116" stroke="#fb7185" stroke-width="2" stroke-dasharray="2 2"/>` +
            `<text x="168" y="118" fill="#fda4af" font-size="9.5" font-weight="700">✂ kürzen</text>` +
            `<text x="18" y="132" fill="#facc15" font-size="9.5" font-weight="800">↑ Austritt Innenseite!</text>` +
            `<text x="16" y="164" fill="#34d399" font-size="11.2" font-weight="800">✓ Kerzengerader Zug (~95 %)</text>`
        }
      ]
    },

    stopper: {
      name: 'Stopperknoten (Laufpose)',
      cat: 'pose', catLabel: '🎈 Pose &amp; Haken', strength: 'Verschiebbar (0 % Schnurschaden)', lines: 'Baumwoll-/Stopperfaden auf Mono &amp; Geflecht',
      use: 'Unverzichtbar für tiefe Seen mit Waggler, Laufpose oder Köderfisch-Pose: Gleitet beim Werfen problemlos durch die Rutenringe und hält die Pose exakt auf Wunsch-Tiefe.',
      err: 'Zu fest auf Monofil ziehen (kräuselt die Hauptschnur beim Verschieben!) oder Perle vergessen – ohne kleine Stopperperle rutscht die Posenöse oft über den Knoten!',
      usedIn: [{ t: 'nav', v: 'stippen', l: '🥢 Waggler &amp; Laufpose' }, { t: 'grund', v: 3, l: '🎈 Köderfisch-Pose' }],
      steps: [
        {
          t: '1. Stopperfaden-Schlaufe an Hauptschnur legen',
          d: 'Lege ein ca. 15 cm langes Stück Baumwoll- oder Stopperfaden (Kupfer) als U-Schlaufe parallel an deine straffe Hauptschnur (Cyan).',
          svg:
            halo('M 24 88 L 356 88', '#56cfe1', 4.2) +
            halo('M 98 100 L 252 100 C 282 100, 282 138, 252 138 L 116 138', '#e09f3e', 4) +
            kArrow('M 110 138 Q 88 134 94 106', '96,100 89,108 98,109') +
            `<text x="26" y="68" fill="#56cfe1" font-size="10.5" font-weight="700">Hauptschnur (durchgehend)</text>` +
            `<text x="128" y="160" fill="#e09f3e" font-size="10.2" font-weight="800">Stopperfaden-Schlaufe (ca. 15 cm)</text>`
        },
        {
          t: '2. 4–5× um Hauptschnur & durch die Schlaufe',
          d: 'Wickle das freie Ende des Stopperfadens (Kupfer) 4–5 Mal sauber um die Hauptschnur (Cyan) UND durch die eigene untere Schlaufe nach rechts.',
          svg:
            halo('M 258 98 C 284 98, 284 142, 254 142 L 122 142 C 102 142, 102 118, 114 106', '#e09f3e', 3.8) +
            helixWrap(124, 90, 5, 22, 18, '#e09f3e', 3.8, () =>
              halo('M 24 86 L 356 86', '#56cfe1', 4.2) +
              halo('M 82 98 L 258 98', '#e09f3e', 3.8)
            ) +
            halo('M 234 108 C 242 124, 244 130, 266 130', '#e09f3e', 3.8) +
            kArrow('M 272 130 L 306 130', '312,130 303,126 303,134') +
            `<text x="116" y="48" fill="#facc15" font-size="10.2" font-weight="800">4–5× um Hauptschnur wickeln</text>`
        },
        {
          t: '3. An beiden Fadenenden anfeuchten & zuziehen',
          d: 'Gut anfeuchten und an BEIDEN Enden des Stopperfadens (Kupfer) langsam nach links und rechts ziehen, bis der kleine Zylinder sauber auf der Hauptschnur sitzt.',
          svg:
            halo('M 24 92 L 356 92', '#56cfe1', 4.2) +
            halo('M 156 98 L 96 120', '#e09f3e', 3.8) +
            halo('M 218 98 L 278 120', '#e09f3e', 3.8) +
            coilBarrel(158, 92, 5, 11.5, 11.5, '#e09f3e', 4.2) +
            kArrow('M 88 123 L 54 135', '48,137 58,138 55,130') +
            kArrow('M 286 123 L 320 135', '326,137 319,130 316,138') +
            `<text x="190" y="54" text-anchor="middle" fill="#facc15" font-size="10.2" font-weight="800">An BEIDEN Fadenenden festziehen!</text>` +
            `<text x="190" y="164" text-anchor="middle" fill="#cbd5e1" font-size="9.8" font-weight="700">So fest, dass er beim Wurf hält – aber verschiebbar bleibt!</text>`
        },
        {
          t: '4. Enden 1–2 cm lang lassen + Stopperperle',
          d: 'Lasse beide Fadenenden ca. 1–2 cm lang (damit du ihn später nachziehen kannst) und setze dahinter eine kleine Stopperperle vor die Laufpose!',
          svg:
            halo('M 24 92 L 356 92', '#56cfe1', 4.2) +
            halo('M 150 94 L 122 72', '#e09f3e', 3.2) +
            halo('M 196 94 L 222 72', '#e09f3e', 3.2) +
            coilBarrel(152, 92, 5, 8.8, 9.5, '#e09f3e', 4) +
            `<circle cx="236" cy="92" r="8" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.5"/>` +
            `<circle cx="260" cy="92" r="6" fill="none" stroke="#facc15" stroke-width="2.5"/>` +
            `<line x1="260" y1="98" x2="260" y2="128" stroke="#e2e8f0" stroke-width="2.4"/>` +
            `<text x="172" y="54" text-anchor="middle" fill="#e09f3e" font-size="9.5" font-weight="800">1–2 cm Enden (Nachziehen!)</text>` +
            `<text x="236" y="122" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="800">Perle</text>` +
            `<text x="298" y="122" fill="#facc15" font-size="9.5" font-weight="800">Laufpose</text>` +
            `<text x="92" y="162" fill="#34d399" font-size="11.2" font-weight="800">✓ Tiefen-Stopper gleitet durch Ringe</text>`
        }
      ]
    },

    springer: {
      name: 'Springerknoten (Dropper Loop)',
      cat: 'schlaufe', catLabel: '➰ Schlaufe &amp; Seitenarm', strength: '~80–85 % Tragkraft', lines: 'Mono &amp; Fluorocarbon (0,25–0,80 mm)',
      use: 'Erzeugt mitten auf einer durchgehenden Schnur eine im 90°-Winkel abstehende Schlaufe – perfekt für Norwegen-Beifänger (Gummimakk), Meerforellen-Springerfliegen, Brandungs- &amp; Paternoster-Seitenarme!',
      err: 'Zu wenige Verdrillungen (mind. 5–6× verdrillen, sonst kippt die Schlaufe weg) oder beim Zuziehen ruckartig reißen statt langsam und feucht an beiden Hauptenden zu ziehen.',
      usedIn: [{ t: 'sea', v: 2, l: '⚓ Pilken &amp; Beifänger (NO)' }, { t: 'sea', v: 0, l: '🪨 Springerfliege (Ostsee)' }, { t: 'sea', v: 1, l: '🏖️ Brandungs-Seitenarm' }, { t: 'sea', v: 5, l: '✨ Paternoster' }, { t: 'rig', v: 2, l: '⚙️ Dropshot-Alternative' }],
      steps: [
        {
          t: '1. Großen Kreis (Schlaufe) in die Schnur legen',
          d: 'Forme mitten im Vorfach (ohne abzuschneiden!) eine große, sich oben überkreuzende Kreis-Schlaufe – der rechte Teil (Kupfer) liegt oben.',
          svg:
            halo('M 28 74 L 190 74 C 242 74, 246 146, 190 146 C 134 146, 138 74, 190 74', '#56cfe1', 4.2) +
            halo('M 190 74 L 352 74', '#e09f3e', 4.2) +
            halo('M 190 74 C 242 74, 246 146, 190 146', '#e09f3e', 4.2) +
            kArrow('M 164 46 Q 190 36 216 46', '222,49 214,42 213,50') +
            `<text x="190" y="30" text-anchor="middle" fill="#facc15" font-size="10.2" font-weight="800">Oben 5–6× umeinander verdrillen</text>` +
            `<text x="190" y="168" text-anchor="middle" fill="#cbd5e1" font-size="10" font-weight="700">Unterer Kreisbogen = spätere Seitenarm-Schlaufe</text>`
        },
        {
          t: '2. Oben 5–6× verdrillen & mittlere Lücke öffnen',
          d: 'Verdrille die beiden oberen Stränge 5–6 Mal umeinander und drücke genau in der Mitte der Windungen eine kleine Öffnung auseinander.',
          svg:
            halo('M 102 74 C 102 152, 278 152, 278 74', '#56cfe1', 4) +
            helixWrap(106, 74, 3, 18, 13, '#e09f3e', 3.8, () => halo('M 24 74 L 164 74', '#56cfe1', 4)) +
            halo('M 164 74 Q 190 54 216 74', '#56cfe1', 4) +
            halo('M 164 74 Q 190 94 216 74', '#e09f3e', 4) +
            helixWrap(218, 74, 3, 18, 13, '#e09f3e', 3.8, () => halo('M 216 74 L 356 74', '#56cfe1', 4)) +
            kArrow('M 190 132 L 190 92', '190,85 186,94 194,94') +
            `<circle cx="190" cy="74" r="10" fill="none" stroke="#facc15" stroke-width="1.8" stroke-dasharray="3 2"/>` +
            `<text x="190" y="38" text-anchor="middle" fill="#facc15" font-size="10.2" font-weight="800">Mittlere Lücke offenhalten!</text>` +
            `<text x="190" y="168" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="800">Unteren Bogen hier hochziehen ↑</text>`
        },
        {
          t: '3. Unteren Bogen durch die mittlere Lücke ziehen',
          d: 'Greife den unteren Kreisbogen (oder klemme ihn kurz zwischen die Zähne) und ziehe ihn sauber durch die mittlere Öffnung nach oben hindurch!',
          svg:
            helixWrap(106, 98, 3, 18, 12, '#e09f3e', 3.8, () => halo('M 24 98 L 164 98', '#56cfe1', 4)) +
            helixWrap(218, 98, 3, 18, 12, '#e09f3e', 3.8, () => halo('M 216 98 L 356 98', '#56cfe1', 4)) +
            halo('M 164 98 Q 190 82 216 98', '#56cfe1', 3.8) +
            halo('M 176 98 C 166 56, 166 28, 190 28 C 214 28, 214 56, 204 98', '#34d399', 4.2) +
            halo('M 164 98 Q 190 112 216 98', '#e09f3e', 3.8) +
            kArrow('M 76 130 L 36 130', '30,130 39,126 39,134') +
            kArrow('M 304 130 L 344 130', '350,130 341,126 341,134') +
            `<text x="190" y="18" text-anchor="middle" fill="#6ee7b7" font-size="10.2" font-weight="800">Abstehende Seitenarm-Schlaufe ↑</text>` +
            `<text x="190" y="156" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800">← An beiden Hauptenden langsam ziehen →</text>`
        },
        {
          t: '4. Anfeuchten & im 90°-Winkel festziehen',
          d: 'Gut anfeuchten und langsam an beiden Hauptenden (links &amp; rechts) ziehen – die mittlere Schlaufe steht steif im 90°-Winkel ab (verhindert Tüddel beim Ablassen!).',
          svg:
            halo('M 24 126 L 356 126', '#56cfe1', 4.2) +
            halo('M 186 118 C 164 84, 164 26, 190 26 C 216 26, 216 84, 194 118', '#34d399', 4.2) +
            coilBarrel(146, 126, 4, 9, 10, '#e09f3e', 3.9) +
            coilBarrel(196, 126, 4, 9, 10, '#e09f3e', 3.9) +
            `<text x="234" y="56" fill="#6ee7b7" font-size="10.2" font-weight="800">90°-Seitenarm</text>` +
            `<text x="234" y="72" fill="#a9bad0" font-size="9.5" font-weight="700">→ Gummimakk / Fliege</text>` +
            `<text x="234" y="86" fill="#a9bad0" font-size="9.5" font-weight="700">einfach einschlaufen!</text>` +
            `<text x="190" y="166" text-anchor="middle" fill="#34d399" font-size="11.2" font-weight="800">✓ Fertig: kein Verwickeln am Vorfach!</text>`
        }
      ]
    }
  };
})();
