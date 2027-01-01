(() => {
  'use strict';
  window.AGP_DATA = window.AGP_DATA || {};

  window.AGP_DATA.grundData = [
    {
      tab: '🧺 Feedern', title: '1. Feedern (Durchlauf-Futterkorb-Montage)', fish: 'Brasse, Rotauge, Barbe, Schleie',
      when: 'Ideal, wenn du Fische aktiv auf einen festen Futterplatz locken willst – ob im See auf Distanz oder im Fluss mit Strömung. Durch den Rollen-Clip landest du bei jedem Wurf auf demselben Quadratmeter und baust einen punktgenauen Futterteppich auf.',
      bite: 'Bisserkennung über die leicht vorgespannte Zitterspitze (Quivertip): Zucken oder langsames Durchbiegen – oder plötzliches Erschlaffen beim Fallbiss. Direkt und zügig anschlagen, nicht zu lange warten.',
      parts: 'Hauptschnur (0,22–0,28 mm Mono / 0,10–0,14 mm Geflecht) · Feeder-Link/Anti-Tangle · Futterkorb (20–150 g) · Gummiperle · Wirbel · 50–80 cm Vorfach · Haken Gr. 10–16',
      steps: ['Feeder-Link mit Futterkorb frei laufend auf Hauptschnur fädeln.', 'Gummiperle als Knotenschutz dahinter schieben.', 'Tönnchenwirbel per Verbessertem Clinch oder Grinner anknoten.', '50–80 cm Vorfach einschlaufen und Schnur für exakte Wurfweite in den Rollen-Clip klemmen (alle 5–10 Min. neu auswerfen).'],
      knots: [{ id: 'clinch', l: 'Verbesserter Clinch' }, { id: 'grinner', l: 'Grinner-Knoten' }, { id: 'schlaufe', l: 'Schlaufenknoten (Vorfach)' }, { id: 'plaettchen', l: 'Plättchenhaken-Knoten' }],
      svg: `<rect x="0" y="226" width="680" height="38" fill="#101e28"/><line x1="0" y1="226" x2="680" y2="226" stroke="#475569" stroke-width="2"/><path d="M24 52 L205 150 L314 150" fill="none" stroke="#56cfe1" stroke-width="2.5"/><circle cx="205" cy="150" r="5" fill="#08121a" stroke="#facc15" stroke-width="2"/><line x1="205" y1="155" x2="205" y2="178" stroke="#cbd5e1" stroke-width="2"/><rect x="184" y="178" width="42" height="46" rx="5" fill="#132c3d" stroke="#e09f3e" stroke-width="2"/><path d="M184 190 H226 M184 202 H226 M184 214 H226 M195 178 V224 M205 178 V224 M215 178 V224" stroke="#e09f3e" stroke-width="0.9" opacity="0.55"/><circle cx="300" cy="150" r="6.5" fill="#34d399"/><circle cx="314" cy="150" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><rect x="317" y="145" width="18" height="10" rx="4" fill="#cbd5e1"/><circle cx="338" cy="150" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><path d="M341 150 Q450 214 574 212" fill="none" stroke="#e09f3e" stroke-width="2.3"/><circle cx="574" cy="212" r="2.4" fill="none" stroke="#e2e8f0" stroke-width="1.6"/><path d="M576 212 L585 212 C595 212 596 196 585 196 L588 199" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/><g font-size="11" font-weight="700"><text x="26" y="38" fill="#56cfe1">Hauptschnur (zur Quivertip)</text><text x="96" y="205" fill="#e09f3e">Futterkorb</text><text x="292" y="126" fill="#34d399">Gummiperle + Wirbel</text><text x="415" y="182" fill="#e09f3e">50–80 cm Vorfach + Haken</text></g>`
    },
    {
      tab: '⚖️ Laufblei-Montage', title: '2. Klassische Laufblei-Montage', fish: 'Aal, Zander, Karpfen, Schleie',
      when: 'Der unkomplizierte, leise Allrounder für Tag und Nacht. Weil kein Futterkorb regelmäßig neu eingeworfen werden muss, bleibt der Spot absolut ruhig – perfekt für vorsichtige Aale, ufernahe Schleien oder den abendlichen Ansitz an der Steinpackung.',
      bite: 'Im Stillwasser mit offenem Bügel oder feinem Freilauf + leichtem Einhängebissanzeiger fischen. Bei klarem, stetigem Schnurabzug (oder konstantem Hochsteigen des Swingers) Bügel schließen, Schnur straffen und sauber anschlagen.',
      parts: 'Hauptschnur (0,25–0,35 mm Mono) · Laufkarabiner + Birnen-/Sargblei · Gummiperle · Wirbel · 40–70 cm Vorfach · Einzelhaken (Gr. 4–10 je nach Köder)',
      steps: ['Laufkarabiner mit Blei frei gleitend auf die Hauptschnur fädeln.', 'Gummiperle als Knotenschutz auffädeln.', 'Tönnchenwirbel per Palomar- oder Grinner-Knoten befestigen.', '40–70 cm abriebfestes Vorfach mit Einzelhaken (Tauwurm, Mais, Boilie oder Fischfetzen) anbinden.'],
      knots: [{ id: 'palomar', l: 'Palomar-Knoten' }, { id: 'grinner', l: 'Grinner-Knoten' }, { id: 'schlaufe', l: 'Schlaufenknoten' }, { id: 'plaettchen', l: 'Plättchenhaken (Aal/Grund)' }],
      svg: `<rect x="0" y="226" width="680" height="38" fill="#101e28"/><line x1="0" y1="226" x2="680" y2="226" stroke="#475569" stroke-width="2"/><path d="M24 52 L200 160 L320 160" fill="none" stroke="#56cfe1" stroke-width="2.5"/><circle cx="200" cy="160" r="5" fill="#08121a" stroke="#facc15" stroke-width="2"/><line x1="200" y1="165" x2="200" y2="183" stroke="#cbd5e1" stroke-width="2"/><circle cx="200" cy="186" r="2.8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/><polygon points="180,204 200,188 220,204 212,224 188,224" fill="#64748b" stroke="#e2e8f0" stroke-width="1.5"/><circle cx="306" cy="160" r="6.5" fill="#34d399"/><circle cx="320" cy="160" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><rect x="323" y="155" width="18" height="10" rx="4" fill="#cbd5e1"/><circle cx="344" cy="160" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><path d="M347 160 Q460 216 576 212" fill="none" stroke="#e09f3e" stroke-width="2.3"/><circle cx="576" cy="212" r="2.4" fill="none" stroke="#e2e8f0" stroke-width="1.6"/><path d="M578 212 L587 212 C597 212 598 196 587 196 L590 199" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round"/><g font-size="11" font-weight="700"><text x="26" y="38" fill="#56cfe1">Hauptschnur (freier Abzug!)</text><text x="68" y="208" fill="#cbd5e1">Durchlaufblei</text><text x="302" y="134" fill="#34d399">Gummiperle + Wirbel</text><text x="422" y="186" fill="#e09f3e">40–70 cm Vorfach + Einzelhaken</text></g>`
    },
    {
      tab: '🐟 Köderfisch auf Grund', title: '3. Köderfisch auf Grund (Quick-Strike)', fish: 'Hecht, Zander, Wels',
      when: 'Top-Methode von Herbst bis Winter sowie in der Dämmerung und Nacht, wenn große Räuber energiesparend am Grund nach toten Beutefischen suchen. Auch bei starkem Wind oder Strömung die deutlich bessere Wahl gegenüber einer Pose.',
      bite: 'Mit offenem Rollenbügel (Schnur leicht im Clip) oder feinem Freilauf angeln. Sobald der Räuber konstant Schnur nimmt, nicht ewig warten: Bügel schließen, Kontakt aufnehmen und den Anhieb kräftig setzen – durch das 2-Drilling-System sitzt der Haken sofort.',
      warn: '⚖️ Waidgerechtigkeit & Gesetz (DE): Lebender Köderfisch ist in Deutschland strikt VERBOTEN (§ 17 TierSchG) – immer nur toten Köderfisch nutzen! Bei Hechtgefahr ist Stahl/Titan PFLICHT.',
      parts: 'Hauptschnur (0,30–0,35 mm Mono / 0,16–0,20 mm Geflecht) · Durchlaufblei · Gummiperle · Wirbel · 50–70 cm 7×7 Stahl/Titan · 2 Drillinge Gr. 6–8 · toter Köderfisch',
      steps: ['Durchlaufblei, Gummiperle und Wirbel (Palomar-Knoten) montieren.', 'Mind. 50 cm geschmeidiges 7×7 Stahl- oder Titanvorfach mit 2 Drillingen einhängen.', 'Schwimmblase des toten Köderfisches anstechen (damit er natürlich und flach am Grund liegt) und Flanken leicht anritzen für Duftspur.', 'Einen Drilling am Rücken, den zweiten nahe der Brustflosse fixieren → sofortiger, waidgerechter Anhieb möglich!'],
      knots: [{ id: 'palomar', l: 'Palomar-Knoten' }, { id: 'albright', l: 'Albright-Knoten' }],
      svg: `<rect x="0" y="226" width="680" height="38" fill="#101e28"/><line x1="0" y1="226" x2="680" y2="226" stroke="#475569" stroke-width="2"/><path d="M24 52 L185 156 L278 156" fill="none" stroke="#56cfe1" stroke-width="2.5"/><circle cx="185" cy="156" r="5" fill="#08121a" stroke="#facc15" stroke-width="2"/><line x1="185" y1="161" x2="185" y2="182" stroke="#cbd5e1" stroke-width="2"/><circle cx="185" cy="185" r="2.8" fill="none" stroke="#e2e8f0" stroke-width="1.5"/><path d="M185 188 C197 197, 200 224, 185 225 C170 224, 173 197, 185 188 Z" fill="#64748b" stroke="#e2e8f0" stroke-width="1.6"/><circle cx="264" cy="156" r="6" fill="#34d399"/><circle cx="277" cy="156" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><rect x="280" y="151" width="18" height="10" rx="4" fill="#cbd5e1"/><circle cx="301" cy="156" r="2.8" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><path d="M446 196 C486 166, 554 168, 594 194 L624 178 L616 196 L624 214 L594 200 C554 224, 486 224, 446 196 Z" fill="#1e3a4c" stroke="#7dd3fc" stroke-width="1.7"/><circle cx="468" cy="191" r="3" fill="#08121a" stroke="#7dd3fc" stroke-width="1.1"/><path d="M486 181 Q492 195 486 209" fill="none" stroke="#7dd3fc" stroke-width="1.2" opacity="0.65"/><path d="M304 156 Q390 186 498 188 L552 180" fill="none" stroke="#e09f3e" stroke-width="2.5" stroke-dasharray="6 2"/><g transform="translate(498,188)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.2" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.2" x2="0" y2="9.5" stroke="#fb7185" stroke-width="1.7"/><path d="M0 9.5 C0 14.2, -6.2 14.2, -6.4 8.5 L-4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 14.2, 6.2 14.2, 6.4 8.5 L4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 13.8, 2.2 14.2, 2.5 10.2" stroke="#fda4af" stroke-width="1.3"/></g><g transform="translate(552,180)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.2" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.2" x2="0" y2="9.5" stroke="#fb7185" stroke-width="1.7"/><path d="M0 9.5 C0 14.2, -6.2 14.2, -6.4 8.5 L-4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 14.2, 6.2 14.2, 6.4 8.5 L4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 13.8, 2.2 14.2, 2.5 10.2" stroke="#fda4af" stroke-width="1.3"/></g><g font-size="11" font-weight="700"><text x="26" y="38" fill="#56cfe1">Hauptschnur (freier Abzug)</text><text x="20" y="210" fill="#cbd5e1">Durchlaufblei am Laufkarabiner</text><text x="230" y="130" fill="#34d399">Gummiperle + Wirbel</text><text x="318" y="150" fill="#e09f3e">50–70 cm Stahl/Titan</text><text x="466" y="144" fill="#fda4af">2-Drilling-Sofortanschlag</text></g>`
    },
    {
      tab: '🎈 Köderfisch-Pose (Hecht & Zander)', title: '4. Köderfisch-Pose (Raubfisch-Durchlaufpose)', fish: 'Hecht, Zander, Großbarsch',
      when: 'Immer dann überlegen, wenn der Grund stark verkrautet, schlammig oder hängerträchtig ist – oder wenn Hechte im Mittelwasser über Krautbänken und Kanten stehen. Im leichten Wind sucht eine Segelpose sogar aktiv große Wasserflächen ab.',
      bite: 'Sobald die Pose sauber abtaucht und gleichmäßig abwandert (nicht nur kurz wippt), Schnurbogen zügig einkurbeln, Rute leicht senken bis Kontakt da ist und kräftig anschlagen.',
      warn: '⚖️ Gesetz & Praxis (DE): Ausschließlich toter Köderfisch erlaubt! Schluss mit dem veralteten Mythos „Zigarettenlänge warten“ – mit 2-Drilling-Sofortanschlag (Gr. 6–8) wird zeitnah angeschlagen, sobald der Fisch abzieht, damit untermaßige Fische nicht verangelt werden!',
      parts: 'Hauptschnur (0,30–0,35 mm Mono / 0,14–0,18 mm Geflecht) · Fadenstopper + Perle · Durchlaufpose (6–12 g Zander / 15–30 g Hecht) · Olivenblei (70–80 % Tragkraft) · Gummiperle · Wirbel · 50–70 cm 7×7 Stahl/Titan · 2 Drillinge · toter Köfi',
      steps: ['Verschiebbaren Fadenstopper + kleine Stopperperle auf die Hauptschnur setzen.', 'Durchlaufpose und Olivenblei (70–80 % Posentragkraft) auffädeln.', 'Gummiperle + Wirbel per Palomar- oder Grinner-Knoten befestigen.', 'Stahl-/Titanvorfach einhängen, toten Köfi waagerecht am 2-Drilling-System anködern und am Ufer austarieren (nur Antenne schaut heraus).'],
      extra: `<div class="g2" style="margin-bottom:10px; font-size:0.8rem;">
        <div class="sub" style="border-color:rgba(224,159,62,0.45);"><strong style="color:var(--copper);">🐊 Hecht-Setup:</strong> 15–30 g bauchige Pose/Segelpose · zwingend 50–70 cm Stahl/Titan · 12–20 cm Köfi · Mittelwasser oder 0,5–1 m über Kraut.</div>
        <div class="sub" style="border-color:rgba(86,207,225,0.45);"><strong style="color:var(--cyan);">👁️ Zander-Setup:</strong> 6–12 g schlanke Knicklichtpose · 50–60 cm feines 7×7 Stahl (bei Hechtgefahr Pflicht!) · 8–13 cm schlanker Köfi · 20–50 cm über Grund.</div>
      </div>`,
      knots: [{ id: 'stopper', l: 'Stopperknoten (Laufpose)' }, { id: 'palomar', l: 'Palomar-Knoten' }, { id: 'grinner', l: 'Grinner-Knoten' }],
      svg: `<path d="M0 68 Q60 62 120 68 T240 68 T360 68 T480 68 T600 68 T680 68" fill="none" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/><path d="M0 244 Q200 238 400 246 T680 242 L680 264 L0 264 Z" fill="#13222d" stroke="#475569" stroke-width="2"/><path d="M36 22 Q125 30 190 44 L190 150" fill="none" stroke="#56cfe1" stroke-width="2.4"/><rect x="184" y="38" width="12" height="6" rx="3" fill="#facc15"/><circle cx="190" cy="49" r="3.6" fill="#fb7185"/><line x1="190" y1="53" x2="190" y2="112" stroke="#e2e8f0" stroke-width="2.3"/><rect x="187" y="53" width="6" height="17" rx="3" fill="#fb7185"/><ellipse cx="190" cy="86" rx="12" ry="17" fill="#e09f3e" stroke="#fde68a" stroke-width="1.5"/><ellipse cx="190" cy="128" rx="7" ry="9.5" fill="#94a3b8" stroke="#e2e8f0"/><circle cx="190" cy="144" r="4.8" fill="#34d399"/><rect x="185" y="150" width="10" height="14" rx="4" fill="#cbd5e1"/><path d="M120 212 C156 188, 222 188, 260 210 L284 196 L277 212 L284 228 L260 215 C222 234, 156 234, 120 212 Z" fill="#1e3a4c" stroke="#7dd3fc" stroke-width="1.7"/><path d="M192 193 L210 185 L215 196" fill="#1e3a4c" stroke="#7dd3fc" stroke-width="1.3"/><circle cx="138" cy="208" r="2.8" fill="#08121a" stroke="#7dd3fc" stroke-width="1.1"/><path d="M153 200 Q158 212 153 223" fill="none" stroke="#7dd3fc" stroke-width="1.1" opacity="0.65"/><path d="M190 164 L190 194 L156 206" fill="none" stroke="#e09f3e" stroke-width="2.5" stroke-dasharray="5 2"/><g transform="translate(190,194)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.2" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.2" x2="0" y2="9.5" stroke="#fb7185" stroke-width="1.7"/><path d="M0 9.5 C0 14.2, -6.2 14.2, -6.4 8.5 L-4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 14.2, 6.2 14.2, 6.4 8.5 L4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 13.8, 2.2 14.2, 2.5 10.2" stroke="#fda4af" stroke-width="1.3"/></g><g transform="translate(156,206)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.2" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.2" x2="0" y2="9.5" stroke="#fb7185" stroke-width="1.7"/><path d="M0 9.5 C0 14.2, -6.2 14.2, -6.4 8.5 L-4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 14.2, 6.2 14.2, 6.4 8.5 L4.8 9.8" stroke="#fb7185" stroke-width="1.6"/><path d="M0 9.5 C0 13.8, 2.2 14.2, 2.5 10.2" stroke="#fda4af" stroke-width="1.3"/></g><g font-size="10.5" font-weight="700"><line x1="202" y1="42" x2="250" y2="42" stroke="#facc15" opacity="0.65"/><text x="256" y="45" fill="#facc15">Stopperknoten + Perle (Tiefe variabel)</text><line x1="205" y1="86" x2="250" y2="86" stroke="#e09f3e" opacity="0.65"/><text x="256" y="90" fill="#e09f3e">Durchlaufpose (6–12 g Zander / 15–30 g Hecht)</text><line x1="202" y1="134" x2="250" y2="134" stroke="#cbd5e1" opacity="0.65"/><text x="256" y="138" fill="#cbd5e1">Olivenblei (70–80 %) + Gummiperle + Wirbel</text><line x1="154" y1="178" x2="186" y2="178" stroke="#e09f3e" opacity="0.65"/><text x="16" y="182" fill="#e09f3e">50–70 cm Stahl/Titan</text><line x1="202" y1="192" x2="296" y2="192" stroke="#fda4af" opacity="0.65"/><text x="302" y="196" fill="#fda4af">Aufhängung im Schwerpunkt (Rücken)</text><text x="302" y="214" fill="#cbd5e1" font-size="10">→ Köfi hängt sauber waagerecht!</text></g>`
    }
  ];

  window.AGP_DATA.rigsData = [
    { name: 'Jig-Rig (+ Stinger)', cat: 'Standard-Rig',
      use: 'Der absolute Allrounder für Zander, Barsch & Hecht an Kanten, im Fluss und im See.',
      when: 'Deine erste Wahl an jedem neuen Gewässer mit sauberem bis mittel-steinigem Grund – besonders bei Wind oder Strömung, weil du über das Kopfgewicht (3–28 g) immer klaren Grundkontakt behältst.',
      guide: 'Faulenzen (1–3 Kurbelumdrehungen, dann absinken lassen) oder aktives Jiggen über die Rutenspitze. Der Biss kommt meist als trockenes „Tock“ in der Absinkphase → sofort anschlagen!',
      steps: ['Geflochtene Hauptschnur per FG- oder Albright-Knoten mit 1–1,5 m Fluorocarbon (bei Hechtgefahr zusätzlich 40–50 cm Stahl/Titan) verbinden.', 'Gummifisch gerade auf den Rundkopf-Jig (3–28 g je nach Tiefe & Strömung) aufziehen, sodass die Hakenspitze im vorderen Drittel des Rückens austritt.', 'Bei größeren Gummifischen ab ca. 12 cm einen Stinger (Angstdrilling an kurzem Stahl/FC-Stück) in die Jig-Öse einhängen und im hinteren Drittel leicht fixieren.', 'Über einen stabilen Snap direkt einhängen – fertig für sofortigen Gewichtswechsel.'],
      tip: 'Wähle den Jig-Haken nicht zu lang (sonst versteift er den Schwanzlauf des Gummis). Faustregel: Haken tritt nach etwa 1/3 der Köderlänge aus – bei langen Zander-/Hechtgummis übernimmt der Stinger den hinteren Teil.',
      knots: [{ id: 'fg', l: 'FG-Knoten' }, { id: 'albright', l: 'Albright-Knoten' }, { id: 'clinch', l: 'Verbesserter Clinch' }],
      svg: `<rect x="0" y="216" width="680" height="24" fill="#101e28"/><line x1="0" y1="216" x2="680" y2="216" stroke="#475569" stroke-width="2"/><path d="M24 44 L190 120 L294 120" fill="none" stroke="#56cfe1" stroke-width="2.4"/><rect x="184" y="115" width="16" height="10" rx="4" fill="#facc15"/><line x1="200" y1="120" x2="294" y2="120" stroke="#e09f3e" stroke-width="2.4" stroke-dasharray="6 2"/><path d="M294 120 L306 116 C313 114 318 117 318 120 C318 124 312 126 306 124 Z" fill="none" stroke="#facc15" stroke-width="2"/><circle cx="326" cy="128" r="11" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="322" cy="116" r="3" fill="none" stroke="#e2e8f0" stroke-width="1.6"/><path d="M336 116 C392 106, 466 110, 520 124 L548 108 L552 146 L520 132 C466 142, 392 146, 336 138 Z" fill="#34d399" fill-opacity="0.72" stroke="#6ee7b7" stroke-width="1.8"/><path d="M333 128 L412 128 C426 128, 430 104, 416 104 L420 109" fill="none" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round"/><!-- Optionaler Stinger (Angstdrilling) ab 12 cm Gummi --><path d="M322 113 Q398 94 472 114" fill="none" stroke="#fb7185" stroke-width="2" stroke-dasharray="4 2"/><g transform="translate(472,114)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.2" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.2" x2="0" y2="10" stroke="#fb7185" stroke-width="1.7"/><path d="M0 10 C0 15, -6.5 15, -6.8 9 L-5 10.4" stroke="#fb7185" stroke-width="1.6"/><path d="M0 10 C0 15, 6.5 15, 6.8 9 L5 10.4" stroke="#fb7185" stroke-width="1.6"/></g><g font-size="11" font-weight="700"><text x="26" y="34" fill="#56cfe1">Geflecht (0,10–0,18 mm)</text><text x="148" y="154" fill="#facc15">FC / Stahlvorfach</text><text x="278" y="92" fill="#facc15">Snap + Jig-Öse</text><text x="302" y="176" fill="#cbd5e1">Rundkopf-Jig (3–28 g)</text><line x1="400" y1="86" x2="420" y2="102" stroke="#fb7185" opacity="0.8"/><text x="394" y="76" fill="#fda4af">Optionaler Stinger (ab 12 cm Gummi)</text><text x="454" y="174" fill="#6ee7b7">Schaufelschwanz-Gummi</text></g>` },
    { name: 'Shallow Rig', cat: 'Standard-Rig',
      use: 'Standard-Hechtmontage für sehr flaches Wasser (0,3–1,5 m) und dichte Krautfelder.',
      when: 'Immer dann, wenn normale Jigköpfe sofort im Kraut hängen bleiben oder Hechte im Frühjahr/Sommer flach über Krautbänken und Schilfkanten stehen. Durch die fehlende Bleibeschwerung laufen selbst 18–23 cm Gummis extrem flach und verführerisch.',
      guide: 'Gleichmäßig einleiern und alle paar Meter einen kurzen Spinnstopp oder sanften Schlag einbauen – der große Gummi flankt seitlich auf. Bei Bedarf ein kleines Einhängegewicht (5–10 g) in die vordere Öse klippen, um tiefer zu kommen.',
      steps: ['50 cm starkes 7×7 Stahl- oder Titanvorfach (mind. 12–18 kg Tragkraft) mit kräftigem Snap vorbereiten.', 'Shallow-Screw (Eindrehspirale) mittig und gerade in den Kopf des Hecht-Gummifisches (15–23 cm) drehen.', 'Fertiges 1- oder 2-Drilling-Stingersystem in die Öse der Spirale einhängen und die kleinen Stinger-Pins leicht in den Bauch des Gummis stecken.', 'Snap direkt in die vordere Öse einhängen – im Drill lösen sich die Pins aus dem Gummi, sodass der Fisch den Köder nicht aushebeln kann!'],
      tip: 'Statt zu großer Drillinge lieber eine Nummer kleiner (Gr. 1 bis 2/0 je nach Köder) und rasiermesserscharf wählen. Ein einziger sauber sitzender Bauchdrilling reicht bei Gummis bis 16 cm oft völlig aus und schont untermaßige Hechte.',
      knots: [{ id: 'palomar', l: 'Palomar-Knoten' }, { id: 'grinner', l: 'Grinner-Knoten' }],
      svg: `<rect x="0" y="34" width="680" height="176" fill="#0c202e" opacity="0.45"/><line x1="0" y1="34" x2="680" y2="34" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/><text x="14" y="25" fill="#56cfe1" font-size="10.5" font-weight="800">WASSEROBERFLÄCHE (LAUFTIEFE 0,3–1,2 M)</text><path d="M0 210 Q140 194 280 208 T560 202 T680 210 L680 240 L0 240 Z" fill="#102920" stroke="#34d399" stroke-width="1.6"/><text x="14" y="230" fill="#6ee7b7" font-size="10.5" font-weight="700">KRAUTFELD / FLACHWASSERGRUND</text><!-- Stahlvorfach + Snap + Screw-In-Spirale --><line x1="28" y1="98" x2="210" y2="98" stroke="#e09f3e" stroke-width="2.6" stroke-dasharray="7 2.5"/><path d="M210 98 L224 94 C232 92 238 95 238 98 C238 102 231 104 224 102 Z" fill="none" stroke="#facc15" stroke-width="2"/><circle cx="242" cy="98" r="3.4" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><!-- Großer Hecht-Gummifisch --><path d="M254 88 C326 68, 434 72, 504 94 L544 74 L550 124 L504 106 C434 126, 326 128, 254 110 Z" fill="#1e3a4c" stroke="#7dd3fc" stroke-width="1.8"/><circle cx="274" cy="93" r="3.2" fill="#08121a" stroke="#facc15" stroke-width="1.2"/><!-- Eindrehspirale im Kopf --><path d="M246 98 L254 98 L259 93 L265 103 L271 93 L277 103 L283 96" fill="none" stroke="#cbd5e1" stroke-width="2"/><!-- Shallow-Stahl-System mit 2 Bauch-Drillingen + Pins --><path d="M242 102 Q284 124 342 124 L436 120" fill="none" stroke="#e09f3e" stroke-width="2.3"/><g transform="translate(342,124)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.4" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.4" x2="0" y2="12" stroke="#fb7185" stroke-width="1.9"/><path d="M0 12 C0 18, -7.5 18, -8 10.5 L-6 12.2" stroke="#fb7185" stroke-width="1.7"/><path d="M0 12 C0 18, 7.5 18, 8 10.5 L6 12.2" stroke="#fb7185" stroke-width="1.7"/></g><g transform="translate(436,120)" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="0" cy="0" r="2.4" stroke="#ffe4e6" stroke-width="1.3"/><line x1="0" y1="2.4" x2="0" y2="12" stroke="#fb7185" stroke-width="1.9"/><path d="M0 12 C0 18, -7.5 18, -8 10.5 L-6 12.2" stroke="#fb7185" stroke-width="1.7"/><path d="M0 12 C0 18, 7.5 18, 8 10.5 L6 12.2" stroke="#fb7185" stroke-width="1.7"/></g><line x1="342" y1="120" x2="342" y2="108" stroke="#facc15" stroke-width="2"/><line x1="436" y1="116" x2="436" y2="105" stroke="#facc15" stroke-width="2"/><g font-size="11" font-weight="700"><text x="26" y="84" fill="#e09f3e">50 cm Stahl / Titan (Pflicht!)</text><text x="196" y="64" fill="#cbd5e1">Shallow-Screw (Spirale im Kopf)</text><text x="310" y="168" fill="#fda4af">2 Bauch-Drillinge mit Stinger-Pins (lösen im Drill aus!)</text><text x="486" y="64" fill="#7dd3fc">15–23 cm Gummifisch</text></g>` },
    { name: 'Dropshot Rig', cat: 'Finesse-Rig',
      use: 'Präzises Punktangeln an Spundwänden, Stegen & tiefen Kanten auf Barsch & Zander.',
      when: 'Perfekt für zickige, standorttreue Fische und vertikale Strukturen (Spundwände, Brückenpfeiler, Stege, Bootskanten). Der Köder bleibt extrem lange in der heißen Zone, ohne wegzudriften.',
      guide: 'Blei am Grund liegen lassen und die Schnur nur leicht spannen und entspannen, sodass der Köder auf der Stelle zittert. Zwischendurch 3–5 Sek. komplett stillhalten, dann 30 cm weiterziehen.',
      steps: ['Hauptschnur per FG- oder Albright-Knoten mit ca. 1,2 m Fluorocarbon (0,22–0,30 mm) verbinden.', 'Dropshot-Haken per Palomar-Knoten einbinden und das lange Ende von oben noch einmal durchs Öhr nach unten führen → Haken steht waagerecht mit Spitze nach oben!', 'Unten ein längliches Dropshot-Klemmblei (7–20 g) auf die gewünschte Abstandshöhe (20–60 cm) einklemmen.'],
      tip: 'Beim Biss nicht hart wie beim Jiggen anschlagen: kurz Spannung nachgeben, damit der Fisch den Köder sauber einsaugt, dann Rute zügig anheben. Bei starker Hechtgefahr ein hechtsicheres Titan-/Stahl-Seitenarm-System nutzen.',
      knots: [{ id: 'palomar', l: 'Palomar-Knoten (Standard)' }, { id: 'springer', l: 'Springerknoten (Seitenarm)' }, { id: 'fg', l: 'FG-Knoten' }],
      svg: `<rect x="0" y="220" width="680" height="20" fill="#101e28"/><line x1="0" y1="220" x2="680" y2="220" stroke="#475569" stroke-width="2"/><line x1="210" y1="18" x2="210" y2="184" stroke="#56cfe1" stroke-width="2.4"/><path d="M226 96 C262 84, 304 88, 338 96 L354 88 L348 98 L354 107 L338 101 C304 106, 262 108, 226 101 Z" fill="#34d399" fill-opacity="0.72" stroke="#6ee7b7" stroke-width="1.6"/><circle cx="210" cy="99" r="3.4" fill="#08121a" stroke="#facc15" stroke-width="1.8"/><path d="M213 99 L232 99 C244 99, 245 81, 233 81 L236 85" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><polygon points="205,184 215,184 212,193 208,193" fill="#facc15" stroke="#fde68a" stroke-width="1"/><rect x="203" y="193" width="14" height="27" rx="6" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><g font-size="11" font-weight="700"><text x="232" y="46" fill="#56cfe1">Fluorocarbon-Vorfach (oben durchs Öhr nach unten)</text><text x="366" y="96" fill="#6ee7b7">Waagerechter Haken</text><text x="366" y="112" fill="#e2e8f0" font-size="10">(Hakenspitze zeigt nach OBEN!)</text><text x="232" y="210" fill="#cbd5e1">Dropshot-Klemmblei am Grund</text></g>` },
    { name: 'Free Rig', cat: 'Finesse-Rig',
      use: 'Extrem natürliche Absinkphase nach dem Bleiaufschlag – genial für scheue Barsche & Zander.',
      when: 'Hervorragend bei starkem Angeldruck oder vorsichtigen Barschen und Zandern, die starre Jigköpfe verweigern. Kombiniert die Wurfweite eines Jigs mit einer fast schwerelosen Präsentation.',
      guide: 'Auswerfen und nach dem Bleiaufschlag kurz lockere Schnur geben, damit der Köder schwerelos hinterhersegelt. Danach sanft anzupfen oder langsam schleifen und wieder 2–4 Sek. pausieren.',
      steps: ['Längliches Stabblei mit großer Öse + kleine Gummi- oder Glasperle (Knotenschutz!) frei laufend auf das FC-Vorfach fädeln.', 'Offset- oder Einzelhaken per Grinner- oder Verbessertem Clinch-Knoten anbinden.', 'Beim Wurf fliegt alles kompakt zusammen; nach dem Bleiaufschlag am Grund gleitet der Köder an lockerer Schnur schwerelos hinterher.'],
      tip: 'Die kleine Knotenschutz-Perle verhindert, dass die Metallöse des Stabbleis beim Wurf auf den Hakenknoten hämmert. Bei Hechtgefahr eine feine 40 cm Titan-/Stahlspitze vorm Haken einsetzen oder aufs Cheburashka-Rig wechseln.',
      knots: [{ id: 'grinner', l: 'Grinner-Knoten' }, { id: 'rapala', l: 'Rapala-Schlaufe' }, { id: 'albright', l: 'Albright-Knoten' }],
      svg: `<rect x="0" y="214" width="680" height="26" fill="#101e28"/><line x1="0" y1="214" x2="680" y2="214" stroke="#475569" stroke-width="2"/><path d="M36 44 L204 164 L362 146" fill="none" stroke="#56cfe1" stroke-width="2.4"/><circle cx="204" cy="164" r="5.5" fill="#08121a" stroke="#facc15" stroke-width="2"/><rect x="197" y="170" width="14" height="44" rx="6" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><circle cx="350" cy="147" r="4.6" fill="#fb7185" stroke="#ffe4e6" stroke-width="1"/><path d="M370 142 C406 131, 462 135, 504 144 L524 134 L516 147 L524 159 L504 151 C462 159, 406 160, 370 151 Z" fill="#e09f3e" fill-opacity="0.72" stroke="#fde68a" stroke-width="1.6"/><circle cx="364" cy="146" r="3" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><path d="M367 146 L374 146 L378 160 C396 176, 438 174, 448 144 C449 139, 444 138, 440 140" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11" font-weight="700"><text x="30" y="198" fill="#cbd5e1">Stabblei mit großer Öse</text><line x1="350" y1="120" x2="350" y2="140" stroke="#fb7185" opacity="0.7"/><text x="276" y="114" fill="#fda4af">Knotenschutz-Perle</text><text x="380" y="196" fill="#e09f3e">Offset-Haken + Köder schwebt frei ab</text></g>` },
    { name: 'Carolina Rig', cat: 'Finesse-Rig',
      use: 'Weite Distanzen & langsames Schleifen über Muschelbänke und Sand auf Großbarsch.',
      when: 'Top bei Wind, großen Entfernungen und im Herbst/Winter, wenn Barsche auf flachen Plateaus, Sandbänken oder Muschelfeldern verstreut am Grund stehen und langsame Beute suchen.',
      guide: 'Nicht wild jiggen, sondern langsam über die Rutenspitze über den Grund schleifen, Schnur aufnehmen und 2–5 Sekunden pausieren. Bisse spürst du oft als zartes Zupfen oder plötzliche Schwere.',
      steps: ['Bullet-Blei/Tungsten (spitzes Ende voran) + Glasperle (Klickgeräusch & Knotenschutz) auf die Hauptschnur/Schlagschnur fädeln.', 'Kleinen Tönnchenwirbel per Palomar- oder Grinner-Knoten anknoten.', '50–90 cm FC-Vorfach (bei Hechtgefahr: 40–50 cm geschmeidiges 7×7 Stahl/Titan!) + Offset-Haken mit Krebs- oder Gummi-Imitat anbinden.'],
      tip: 'Tungsten-Bullets erzeugen an der Glasperle ein klares „Klack“-Geräusch und melden harten Grund (Steine/Muscheln) viel präziser als Blei. Über die Vorfachlänge steuerst du, wie träge der Köder nachschwebt.',
      knots: [{ id: 'palomar', l: 'Palomar-Knoten' }, { id: 'clinch', l: 'Verbesserter Clinch' }, { id: 'albright', l: 'Albright-Knoten' }],
      svg: `<rect x="0" y="214" width="680" height="26" fill="#101e28"/><line x1="0" y1="214" x2="680" y2="214" stroke="#475569" stroke-width="2"/><path d="M28 124 L216 124" fill="none" stroke="#56cfe1" stroke-width="2.5"/><path d="M142 124 C154 114, 174 110, 184 111 L184 137 C174 138, 154 134, 142 124 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><circle cx="196" cy="124" r="7.5" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.2"/><circle cx="216" cy="124" r="3" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><rect x="219" y="118" width="20" height="12" rx="4" fill="#cbd5e1"/><circle cx="242" cy="124" r="3" fill="none" stroke="#cbd5e1" stroke-width="1.6"/><path d="M245 124 Q338 162 436 144" fill="none" stroke="#e09f3e" stroke-width="2.3"/><path d="M442 138 C478 127, 534 130, 574 140 L594 130 L586 143 L594 155 L574 148 C534 156, 478 158, 442 149 Z" fill="#34d399" fill-opacity="0.72" stroke="#6ee7b7" stroke-width="1.6"/><circle cx="436" cy="144" r="3" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><path d="M439 144 L446 144 L450 158 C468 174, 510 172, 520 140 C521 136, 516 135, 512 137" fill="none" stroke="#e2e8f0" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11" font-weight="700"><text x="112" y="92" fill="#cbd5e1">Bullet-Blei + Glasperle + Wirbel</text><text x="272" y="190" fill="#e09f3e">50–90 cm FC-Vorfach + Offset-Haken mit Köder</text></g>` },
    { name: 'Texas Rig', cat: 'Finesse-Rig',
      use: '100 % krautfreies Fischen mitten in Seerosen, Totholz und Steinpackungen.',
      when: 'Immer dann, wenn die Räuber tief im Schutz stehen – zwischen Seerosenstängeln, versunkenen Ästen oder groben Steinen, wo offene Jigköpfe beim ersten Wurf abreißen würden.',
      guide: 'In kleinen Sprüngen oder langsam schleifend direkt durch Kraut und Holz ziehen. Bei einem Biss kurz eine halbe Sekunde warten und dann kräftig anschlagen, um die versteckte Offset-Spitze sauber durch den Gummi zu treiben.',
      steps: ['Bullet-Blei (spitzes Ende voran) + Glasperle (Klickreiz & Knotenschutz) auf das Vorfach fädeln.', 'Offset-Haken direkt per Grinner- oder Palomar-Knoten anknoten.', 'Hakenspitze flach im Rücken des Gummis verstecken (weedless / „skin-hooked“).'],
      tip: 'Im dichten Kraut einen kleinen Gummistopper direkt vor das Bullet setzen („Pegging“), damit Blei und Köder nicht auseinanderrutschen. Bei Hechtgefahr läuft das Bullet problemlos direkt auf 40–50 cm geschmeidigem 7×7 Stahl/Titan.',
      knots: [{ id: 'grinner', l: 'Grinner-Knoten' }, { id: 'palomar', l: 'Palomar-Knoten' }],
      svg: `<rect x="0" y="214" width="680" height="26" fill="#101e28"/><line x1="0" y1="214" x2="680" y2="214" stroke="#475569" stroke-width="2"/><path d="M36 126 L286 126" fill="none" stroke="#56cfe1" stroke-width="2.5"/><path d="M216 126 C228 115, 250 111, 260 112 L260 140 C250 141, 228 137, 216 126 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><circle cx="271" cy="126" r="6.5" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.2"/><path d="M296 120 C340 110, 412 112, 456 122 L476 113 L468 126 L476 138 L456 130 C412 140, 340 141, 296 132 Z" fill="#e09f3e" fill-opacity="0.68" stroke="#fde68a" stroke-width="1.6"/><circle cx="288" cy="126" r="3" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><path d="M291 126 L299 126 L303 142 C324 160, 374 158, 386 122 C387 118, 382 117, 377 119" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11" font-weight="700"><text x="176" y="92" fill="#cbd5e1">Bullet + Perle direkt vor dem Hakenöhr</text><text x="288" y="182" fill="#e09f3e">Offset-Haken (Spitze krautfrei im Gummi versteckt!)</text></g>` },
    { name: 'Ned Rig', cat: 'Finesse-Rig',
      use: 'Tödlich bei kaltem Wasser & passiven Barschen – der Köder steht aufrecht am Grund!',
      when: 'Unschlagbare Geheimwaffe bei kaltem Wasser, nach Wetterumschwüngen oder an stark beangelten Seen, wenn Barsche träge am Grund kleben und alles andere ignorieren.',
      guide: 'Winzige Zupfer (nur 5–10 cm) über den Grund ziehen und anschließend <strong>5–10 Sekunden komplett liegen lassen</strong>. Der auftreibende Wurm steht senkrecht wie ein fressender Kleinfisch und wackelt schon in leichter Strömung.',
      steps: ['FC-Vorfach (bei Hechtgefahr feines 40 cm Titan/Stahl mit kleinem Snap!) an den flachen Pilzkopf-Jig (3–7 g) binden.', 'Auftreibenden TPE-Gummiwurm (ca. 7 cm) gerade bis an den Bleikopf aufziehen.', 'Minimal über den Grund zupfen und lange Pausen (5–10 Sek.) einlegen – die meisten Bisse kommen im Stillstand!'],
      tip: 'Achtung Material-Falle: Auftreibende TPE-/Elaztech-Köder NIEMALS zusammen mit normalen PVC-Gummifischen in ein Boxfach legen – sie reagieren chemisch und schmelzen einander an! Immer in der Originaltüte lagern.',
      knots: [{ id: 'clinch', l: 'Verbesserter Clinch' }, { id: 'fg', l: 'FG-Knoten' }],
      svg: `<rect x="0" y="212" width="680" height="28" fill="#101e28"/><line x1="0" y1="212" x2="680" y2="212" stroke="#475569" stroke-width="2"/><path d="M52 68 L252 198" fill="none" stroke="#56cfe1" stroke-width="2.4"/><circle cx="255" cy="200" r="3.4" fill="none" stroke="#facc15" stroke-width="1.9"/><path d="M260 212 L294 212 L294 202 C294 195, 286 193, 277 193 C268 193, 260 195, 260 202 Z" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><rect x="269" y="92" width="16" height="101" rx="8" fill="#34d399" fill-opacity="0.72" stroke="#6ee7b7" stroke-width="1.7"/><line x1="277" y1="193" x2="277" y2="132" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/><path d="M277 178 L283 172" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round"/><path d="M277 132 C277 118, 300 116, 302 136 L297 133" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11" font-weight="700"><text x="320" y="114" fill="#6ee7b7">Auftreibender TPE-Köder steht senkrecht!</text><text x="320" y="142" fill="#e2e8f0">Jighaken tritt sauber seitlich aus</text><text x="320" y="204" fill="#cbd5e1">Flacher Pilzkopf-Jig (steht plan am Grund)</text></g>` },
    { name: 'Cheburashka Rig', cat: 'Finesse-Rig',
      use: 'Flexibles Gelenk-Jiggen: Gewicht & Haken lassen sich in Sekunden ohne Knoten tauschen.',
      when: 'Ideal für flexible Ufertouren mit kleinem Gepäck, wechselnden Tiefen und besonders in Hechtgewässern – durch die bewegliche Gelenkverbindung spielt der Gummi deutlich lebhafter als am starren Jigkopf.',
      guide: 'Wie beim klassischen Jiggen/Faulenzen oder mit leichten Schleifphasen führen. Beim Aufsetzen am Grund kippt der Gummi dank Gelenk verführerisch langsam nach.',
      steps: ['Drahtklammer aus der Cheburashka-Kugel ziehen.', 'Offset- oder Einzelhaken mit großem Öhr einhängen, Klammer wieder einschieben (Öse sitzt bündig).', 'Vorderöse per Snap (bei Hechtgefahr direkt an 40–50 cm Stahl/Titan!) oder Grinner-Knoten mit dem Vorfach verbinden.'],
      tip: 'Die einfachste Wahl für hechtsicheres Finesse-Angeln: Durch den Snap in der vorderen Öse lässt sich ein 40–50 cm feines Stahl-/Titanvorfach ohne jeden Laufverlust einhängen und das Gewicht in Sekunden wechseln.',
      knots: [{ id: 'grinner', l: 'Grinner-Knoten' }, { id: 'albright', l: 'Albright-Knoten' }],
      svg: `<rect x="0" y="214" width="680" height="26" fill="#101e28"/><line x1="0" y1="214" x2="680" y2="214" stroke="#475569" stroke-width="2"/><path d="M36 126 L208 126" fill="none" stroke="#56cfe1" stroke-width="2.5"/><circle cx="240" cy="126" r="19" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="214" cy="126" r="5" fill="none" stroke="#facc15" stroke-width="2.1"/><line x1="219" y1="126" x2="260" y2="126" stroke="#facc15" stroke-width="2.1" stroke-dasharray="4 2.5"/><circle cx="265" cy="126" r="5.5" fill="none" stroke="#facc15" stroke-width="2.1"/><path d="M284 118 C326 104, 386 108, 434 122 L456 108 L448 126 L456 142 L434 131 C386 144, 326 145, 284 135 Z" fill="#56cfe1" fill-opacity="0.62" stroke="#bae6fd" stroke-width="1.7"/><circle cx="274" cy="126" r="4" fill="none" stroke="#e2e8f0" stroke-width="2"/><path d="M278 126 L286 126 L290 142 C310 158, 356 156, 368 120 C369 112, 361 110, 356 114 L360 116" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><g font-size="11" font-weight="700"><line x1="240" y1="92" x2="240" y2="106" stroke="#facc15" opacity="0.7"/><line x1="265" y1="92" x2="265" y2="119" stroke="#facc15" opacity="0.7"/><text x="150" y="84" fill="#facc15">Herausziehbare Drahtklammer (Gelenk)</text><text x="166" y="176" fill="#cbd5e1">Bleikugel (wechselbar)</text><text x="316" y="176" fill="#bae6fd">Großöhr-Haken + Gummi (freies Spiel!)</text></g>` },
    { name: 'Jika Rig', cat: 'Spezial-Rig',
      use: 'Extrem weit werfbares, kompaktes Grund-Rig für Wind, steile Kanten und Totholz.',
      when: 'Genial bei starkem Gegenwind (fliegt wie ein Pfeil ohne zu trudeln!), steilen Böschungen, Spundwänden und groben Steinen: Durch das direkt am Ring hängende Stabblei sinkt das Rig kerzengerade ab und verkeilt sich deutlich seltener in Steinspalten als Rundköpfe.',
      guide: 'Präzise an Kanten oder ins Holz werfen, senkrecht durchsacken lassen und in kurzen, knackigen Hüpfern oder zitternd auf der Stelle über den Grund führen.',
      steps: ['Einen kleinen stabilen Sprengring (oder direkt den Snap) als zentralen Verbindungspunkt wählen.', 'Ein längliches Stabblei mit Öse/Wirbel (5–18 g) und einen Offset-Haken mit großem Öhr (mit Krebs oder Gummifisch) gemeinsam auf den Ring fädeln.', 'Vorfach (FC oder bei Hechtgefahr 40–50 cm Stahl/Titan) am selben Ring befestigen.'],
      tip: 'Das Jika Rig lässt sich am Wasser in 10 Sekunden improvisieren: Einfach ein Dropshot-/Stabblei mit Öse und einen Offset-Haken zusammen in denselben Duolock-Snap einhängen!',
      knots: [{ id: 'clinch', l: 'Verbesserter Clinch' }, { id: 'grinner', l: 'Grinner-Knoten' }],
      svg: `<rect x="0" y="214" width="680" height="26" fill="#101e28"/><line x1="0" y1="214" x2="680" y2="214" stroke="#475569" stroke-width="2"/><path d="M36 42 L262 152" fill="none" stroke="#56cfe1" stroke-width="2.4"/><!-- Zentraler Sprengring / Snap --><circle cx="268" cy="155" r="7" fill="#08121a" stroke="#facc15" stroke-width="2.2"/><!-- Direkt nach unten hängendes Stabblei --><line x1="268" y1="162" x2="268" y2="174" stroke="#cbd5e1" stroke-width="2"/><rect x="260" y="174" width="16" height="40" rx="7" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.6"/><!-- Offset-Haken direkt am selben Sprengring + Gummikrebs/Shad --><path d="M275 155 L286 155 L290 169 C310 185, 356 183, 366 152 C367 146, 361 145, 357 148" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M282 150 C322 138, 384 142, 428 152 L450 140 L444 156 L450 170 L428 160 C384 168, 322 170, 282 160 Z" fill="#e09f3e" fill-opacity="0.72" stroke="#fde68a" stroke-width="1.6"/><g font-size="11" font-weight="700"><text x="34" y="32" fill="#56cfe1">FC-Vorfach (oder Stahl/Titan)</text><line x1="268" y1="112" x2="268" y2="144" stroke="#facc15" opacity="0.75"/><text x="192" y="104" fill="#facc15">Zentraler Sprengring / Snap</text><text x="72" y="198" fill="#cbd5e1">Stabblei (5–18 g) direkt am Ring</text><text x="320" y="128" fill="#fde68a">Offset-Haken (krautfrei, frei beweglich!)</text><text x="320" y="200" fill="#a9bad0" font-size="10">→ Kompaktes Flugprofil für Wind &amp; steile Kanten</text></g>` },
    { name: 'Wacky Rig', cat: 'Finesse-Rig',
      use: 'Unbeschwerter, mittig angeköderter Gummiwurm – Geheimwaffe für extrem zickige Barsche!',
      when: 'Unschlagbar im flachen, klaren Wasser (0,5–2,5 m) im Frühjahr und Sommer – besonders an Stegen, Seerosenkanten und überhängenden Büschen, wenn misstrauische Barsche jeden normalen Köder nur noch neugierig verfolgen, aber nicht beißen.',
      guide: 'An lockerer Schnur ganz langsam durchs Mittelwasser absinken lassen – beide Enden zittern dabei hypnotisch! Zwischendurch 2–3 sanfte Zupfer geben und wieder an loser Schnur taumeln lassen. Bisse erkennst du oft nur daran, dass die Schnur seitlich wegläuft oder plötzlich stoppt!',
      steps: ['Dünnes Fluorocarbon-Vorfach (0,18–0,24 mm) direkt per Verbessertem Clinch oder Palomar an einen kurzen, weiten Wacky-Haken (Gr. 2–6) binden.', 'Einen kleinen Silikon-O-Ring über die Mitte eines gesalzenen Soft-Stickbaits (ca. 7–10 cm, sinkt durch Eigengewicht) schieben.', 'Haken quer unter den O-Ring schieben (so hält der weiche Gummi zehnmal länger statt beim ersten Biss auszureißen!).'],
      tip: 'Wenn Wind aufkommt oder die Fische etwas tiefer stehen (2–4 m), nutze einen leicht beschwerten Wacky-Jigkopf (1,5–3 g) oder stecke ein winziges Nail-Weight (Steckgewicht) in ein Ende des Wurms.',
      knots: [{ id: 'rapala', l: 'Rapala-Knoten (freies Spiel!)' }, { id: 'palomar', l: 'Palomar-Knoten' }, { id: 'clinch', l: 'Verbesserter Clinch' }],
      svg: `<rect x="0" y="216" width="680" height="24" fill="#101e28"/><line x1="0" y1="216" x2="680" y2="216" stroke="#475569" stroke-width="2"/><line x1="0" y1="36" x2="680" y2="36" stroke="#56cfe1" stroke-width="1.8" stroke-dasharray="7 4"/><text x="14" y="27" fill="#56cfe1" font-size="10.5" font-weight="800">FLACHES / KLARES WASSER (UNBESCHWERTES ABSINKEN)</text><!-- Feines FC-Vorfach --><path d="M180 36 Q280 70 336 106" fill="none" stroke="#56cfe1" stroke-width="2.2"/><!-- Wacky-Haken mittig eingehängt --><circle cx="338" cy="108" r="2.8" fill="none" stroke="#e2e8f0" stroke-width="1.7"/><path d="M338 111 L338 122 C338 138, 360 138, 360 120 L356 123" fill="none" stroke="#e2e8f0" stroke-width="2.3" stroke-linecap="round"/><!-- Gebogener Soft-Stickbait / Gummiwurm mit O-Ring in der Mitte --><path d="M232 146 Q284 114 344 126 Q404 138 456 112" fill="none" stroke="#34d399" stroke-width="14" stroke-linecap="round" opacity="0.85"/><path d="M232 146 Q284 114 344 126 Q404 138 456 112" fill="none" stroke="#6ee7b7" stroke-width="2" stroke-linecap="round"/><!-- Silikon-O-Ring in der Mitte --><ellipse cx="344" cy="126" rx="4.5" ry="9" transform="rotate(14 344 126)" fill="none" stroke="#facc15" stroke-width="3"/><!-- Bewegungs-Pfeile an beiden Enden --><path d="M224 132 Q216 146 224 160" fill="none" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/><path d="M464 98 Q472 112 464 126" fill="none" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/><g font-size="11" font-weight="700"><text x="36" y="72" fill="#56cfe1">Feines FC (0,18–0,24 mm)</text><text x="366" y="96" fill="#facc15">Wacky-Haken + Silikon-O-Ring (mittig!)</text><text x="206" y="186" fill="#fda4af">Beide Enden zittern &amp; flattern beim langsamen Absinken!</text><text x="488" y="154" fill="#6ee7b7">Gesalzener Soft-Stickbait</text><text x="488" y="170" fill="#a9bad0" font-size="10">(sinkt durch Eigengewicht)</text></g>` }
  ];

  window.AGP_DATA.boatCards = [
    { t: '1. Angelkajak', tag: 'Paddel / Pedal',
      ideal: 'Allein-Angler, mittlere bis große Seen, Kanten, Bodden &amp; geschützte Küste.',
      setup: 'Rüstzeit ca. 5–10 Min. · ca. 700–3.500 € (Pedal teurer, aber Hände frei!)',
      pro: 'Lautlos, wendig, große Reichweite; mit Pedalantrieb hältst du gegen Wind die Spur während beide Hände an der Rute bleiben.',
      con: '30–45 kg Gewicht (Dachlast/Slipwagen nötig), Seitenwind-Anfälligkeit und begrenzter Stauraum.',
      svg: `
        <!-- Wasserfläche -->
        <rect x="0" y="106" width="340" height="42" fill="#0d2230" opacity="0.65"/>
        <line x1="0" y1="106" x2="340" y2="106" stroke="#56cfe1" stroke-width="1.5" stroke-dasharray="5 4"/>
        <!-- Antriebsflossen unter dem Rumpf (Pedalantrieb im Wasser!) -->
        <path d="M196 116 L186 138 L194 138 L201 118 Z" fill="#e09f3e" stroke="#fde68a" stroke-width="1"/>
        <path d="M204 116 L214 138 L206 138 L199 118 Z" fill="#b8791f" stroke="#fde68a" stroke-width="1"/>
        <!-- Sit-on-Top Kajakrumpf (Seitenansicht, Bug rechts) -->
        <path d="M22 92 L78 96 L112 100 L226 100 L262 94 L320 82 C308 106, 286 118, 250 119 L74 119 C44 118, 28 108, 22 92 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2" stroke-linejoin="round"/>
        <!-- Rutenhalter + Angelrute hinten -->
        <line x1="94" y1="98" x2="72" y2="52" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
        <line x1="78" y1="64" x2="48" y2="24" stroke="#e09f3e" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="70" cy="56" r="4" fill="#cbd5e1"/>
        <!-- Erhöhter Rahmen-Angelsitz -->
        <path d="M126 100 L126 62 L134 62 L134 94 L166 94 L166 100" fill="none" stroke="#cbd5e1" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="134" y="88" width="32" height="7" rx="3" fill="#1e3a4c" stroke="#cbd5e1" stroke-width="1.2"/>
        <!-- Pedal-Kurbeln + Schaft oben -->
        <rect x="195" y="84" width="10" height="32" rx="3" fill="#e09f3e" stroke="#fde68a" stroke-width="1.1"/>
        <line x1="184" y1="74" x2="216" y2="88" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="178" y="70" width="11" height="5" rx="2" fill="#facc15"/>
        <rect x="211" y="85" width="11" height="5" rx="2" fill="#facc15"/>
        <!-- Echolot auf Schiene -->
        <line x1="234" y1="98" x2="234" y2="84" stroke="#94a3b8" stroke-width="2"/>
        <rect x="226" y="71" width="18" height="13" rx="2.5" fill="#08121a" stroke="#56cfe1" stroke-width="1.5"/>
        <!-- Beschriftungen -->
        <text x="16" y="42" fill="#e09f3e" font-size="9.5" font-weight="700">Rutenhalter</text>
        <text x="116" y="54" fill="#cbd5e1" font-size="9.5" font-weight="700">Sitz</text>
        <text x="176" y="58" fill="#facc15" font-size="9.5" font-weight="700">Pedale + Flossen</text>
        <text x="234" y="64" fill="#56cfe1" font-size="9.5" font-weight="700">Echolot</text>` },
    { t: '2. Bellyboot', tag: 'Flossen / kl. E-Motor',
      ideal: 'Kleine/mittlere Seen, Altarme &amp; krautige Uferzonen für schnelle Feierabend-Touren.',
      setup: 'Rüstzeit ca. 5–10 Min. · ca. 250–700 € (plus Wathose &amp; Flossen)',
      pro: 'Passt in jeden Kofferraum, sehr günstig, extrem leise und punktgenau direkt an Seerosen und Schilfkanten.',
      con: 'Sehr langsam (1–2 km/h)! Ablandiger Wind, Welle &amp; Flussströmung sind schnell lebensgefährlich.',
      svg: `
        <!-- V-Form PVC-Schläuche (Draufsicht, Spitzen rechts) -->
        <path d="M52 74 C52 28, 128 24, 246 42 C256 44, 256 60, 244 62 C176 54, 114 56, 114 74 C114 92, 176 94, 244 86 C256 88, 256 104, 246 106 C128 124, 52 120, 52 74 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2"/>
        <!-- 2 getrennte Luftkammern (Mittelnaht hinten + Ventile) -->
        <line x1="52" y1="74" x2="114" y2="74" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 2"/>
        <circle cx="88" cy="46" r="3" fill="#08121a" stroke="#facc15" stroke-width="1.4"/>
        <circle cx="88" cy="102" r="3" fill="#08121a" stroke="#facc15" stroke-width="1.4"/>
        <!-- Seitentaschen (Tackle-Bags) -->
        <rect x="134" y="34" width="54" height="16" rx="4" fill="#1e3a4c" stroke="#e09f3e" stroke-width="1.4"/>
        <rect x="134" y="98" width="54" height="16" rx="4" fill="#1e3a4c" stroke="#e09f3e" stroke-width="1.4"/>
        <!-- Gepolsterter Sitz & Rückenlehne -->
        <rect x="114" y="57" width="44" height="34" rx="6" fill="#1e3a4c" stroke="#cbd5e1" stroke-width="1.5"/>
        <rect x="108" y="59" width="10" height="30" rx="4" fill="#334155" stroke="#cbd5e1" stroke-width="1.3"/>
        <!-- Querstange / Maßband-Ablage (Stripping Apron) -->
        <rect x="174" y="54" width="18" height="40" rx="3" fill="#0f202c" stroke="#34d399" stroke-width="1.4"/>
        <line x1="183" y1="56" x2="183" y2="92" stroke="#34d399" stroke-width="1" stroke-dasharray="2 2"/>
        <!-- Schwimmflossen im Wasser -->
        <path d="M206 62 L278 52 L284 68 L206 71 Z" fill="#e09f3e" fill-opacity="0.78" stroke="#fde68a" stroke-width="1.3"/>
        <path d="M206 77 L284 80 L278 96 L206 86 Z" fill="#e09f3e" fill-opacity="0.78" stroke="#fde68a" stroke-width="1.3"/>
        <text x="128" y="24" fill="#e09f3e" font-size="9.5" font-weight="700">Seitentaschen</text>
        <text x="234" y="124" fill="#fde68a" font-size="9.5" font-weight="700">Flossen</text>
        <text x="48" y="138" fill="#56cfe1" font-size="9.5" font-weight="700">V-Form (2 Kammern) + Ablage</text>` },
    { t: '3. Schlauchboot', tag: 'Rudern / Motor',
      ideal: '1–2 Angler, viel Gepäck, große Seen, Buhnen großer Flüsse &amp; Ansitz-/Wels-Touren.',
      setup: 'Rüstzeit ca. 20–35 Min. · ca. 600–2.500 € (+ ggf. E-Motor/Akku oder Außenborder)',
      pro: 'Viel Platz für 2 Personen &amp; Tackle, sehr hohe Kippstabilität und Tragkraft (mit Alu- oder Hochdruckboden auch im Stehen angelbar).',
      con: 'Auf- und Abbau dauern, hohes Gesamtgewicht mit Motor/Akku, starke Winddrift ohne Driftsack. Nie Badeboote nutzen!',
      svg: `
        <!-- Äußerer Schlauchkörper (Bug links rund, Heck rechts offen mit Spiegel) -->
        <path d="M44 74 C44 36, 86 28, 134 28 L254 28 C264 28, 266 48, 254 48 L244 48 L244 100 L254 100 C266 100, 264 120, 254 120 L134 120 C86 120, 44 112, 44 74 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2"/>
        <!-- Innenboden (Alu-/Hochdruckboden) -->
        <path d="M74 74 C74 52, 102 48, 134 48 L236 48 L236 100 L134 100 C102 100, 74 96, 74 74 Z" fill="#0f202c" stroke="#94a3b8" stroke-width="1.4"/>
        <!-- Kammer-Trennlinien (3 Luftkammern!) -->
        <line x1="108" y1="31" x2="112" y2="49" stroke="#facc15" stroke-width="1.6"/>
        <line x1="108" y1="117" x2="112" y2="99" stroke="#facc15" stroke-width="1.6"/>
        <!-- Sitzbank quer -->
        <rect x="148" y="42" width="16" height="64" rx="3" fill="#334155" stroke="#cbd5e1" stroke-width="1.4"/>
        <!-- 2 angelegte Ruder in Dollen -->
        <circle cx="156" cy="36" r="3" fill="#facc15"/><line x1="126" y1="34" x2="216" y2="34" stroke="#cbd5e1" stroke-width="2.2"/><ellipse cx="224" cy="34" rx="10" ry="3.5" fill="#cbd5e1"/>
        <circle cx="156" cy="112" r="3" fill="#facc15"/><line x1="126" y1="114" x2="216" y2="114" stroke="#cbd5e1" stroke-width="2.2"/><ellipse cx="224" cy="114" rx="10" ry="3.5" fill="#cbd5e1"/>
        <!-- Fester Heckspiegel + E-Motor/Außenborder + Pinne -->
        <rect x="235" y="48" width="9" height="52" rx="2" fill="#cbd5e1"/>
        <rect x="246" y="63" width="32" height="22" rx="6" fill="#e09f3e" stroke="#fde68a" stroke-width="1.4"/>
        <line x1="246" y1="74" x2="208" y2="66" stroke="#fde68a" stroke-width="2.6" stroke-linecap="round"/>
        <text x="58" y="20" fill="#facc15" font-size="9.5" font-weight="700">3 Luftkammern</text>
        <text x="234" y="56" fill="#e09f3e" font-size="9.5" font-weight="700">Motor + Pinne</text>
        <text x="56" y="138" fill="#cbd5e1" font-size="9.5" font-weight="700">Sitzbank · Ruder · Heckspiegel</text>` }
  ];

  window.AGP_DATA.bRules = [
    { k: 'Vereinssee / Teich',
      permit: 'Maßgeblich ist allein die Gewässerordnung des Vereins/Pächters: Häufig komplettes Bootsverbot oder Bootskarte nur für Vereinsmitglieder.',
      motor: 'Verbrenner praktisch immer verboten; E-Motoren nur selten und mit ausdrücklicher Freigabe erlaubt.',
      trap: 'Bellyboot zählt fast überall rechtlich als Boot! Auch Schleppen (Trolling) und Echolot sind auf vielen Vereinsseen untersagt.' },
    { k: 'Großer Natursee',
      permit: 'Bootsangeln oft per Tages- oder Jahres-Zusatzkarte erlaubt – dennoch immer trennen zwischen allgemeinem Wasserrecht und Fischereierlaubnis.',
      motor: 'E-Motoren sind nicht pauschal frei (manche Länder/Seen begrenzen z. B. auf 1 kW oder verlangen Genehmigung). Am Bodensee gilt ab 4,4 kW (6 PS) das Bodenseeschifferpatent.',
      trap: 'Naturschutzgebiete, Vogelinseln und Schilfgürtel sind strenge Sperrzonen. Auf manchen Seen gilt beim Angeln ein striktes Ankergebot (kein Driften!).' },
    { k: 'Bundeswasserstraße / Fluss',
      permit: 'Fischereischein + jeweiliger Erlaubnisschein (oft getrennte Streckenlose!) – prüfen, ob Bootsangeln auf dem Abschnitt freigegeben ist.',
      motor: 'Wasserrechtlich bis 11,03 kW (15 PS) Verbrenner bzw. 7,5 kW E-Motor (S1-Dauerleistung) meist führerscheinfrei (Ausnahmen z. B. Innenstadt Berlin). Ab &gt; 2,21 kW (3 PS) gilt Kennzeichenpflicht!',
      trap: 'Berufsschifffahrt hat absoluten Vorrang! Nie im Fahrwasser ankern, Schiffs-Sog &amp; Heckwellen einkalkulieren – Bellyboot im Hauptstrom ist lebensgefährlich!' },
    { k: 'Bodden / Ostsee',
      permit: 'Je nach Bundesland: In MV zwingend Fischereischein + Küstenangelkarte MV; in SH an freien Küstengewässern Fischereischein + Fischereiabgabe (Sonderkarten u. a. für Schlei/Trave).',
      motor: 'Seeschifffahrtsstraßen-Ordnung beachten; bis 15 PS (Verbrenner) meist führerscheinfrei. Im Nationalpark Vorpommersche Boddenlandschaft gelten strenge Befahrens- &amp; Kernzonen-Verbote!',
      trap: 'Schnell umschlagender Wind, Kaltwasser (&lt; 10–12 °C → Trockenanzug Pflicht!) sowie EU-Fangverbote für Ostsee-Dorsch und Freizeit-Aal unbedingt beachten.' },
    { k: 'Norwegen / Schweden',
      permit: 'Norwegen: Meeresangeln von Küste &amp; Boot frei (Süßwasser braucht Fiskekort/Lachsschein; Ausfuhrquote beachten!). Schweden: Küste &amp; die 5 großen Seen sind fürs Handangeln frei.',
      motor: 'Norwegen: Führerscheinfrei ab Jg. 1980 bis 8 m Länge &amp; max. 25 PS (vor 01.01.1980 geboren bis 15 m). Rettungswesten-Tragepflicht während der Fahrt auf Booten unter 8 m!',
      trap: 'In Schweden gelten für Schleppangeln (Trolling), Lachs-/Meerforellenzonen und Schutzgebiete oft Sonderregeln – immer vor Ort oder bei iFiske prüfen!' }
  ];

  window.AGP_DATA.bmData = [
    { tab: '🎯 Werfen', knots: [{ id: 'fg', l: 'FG-Knoten' }, { id: 'rapala', l: 'Rapala-Knoten' }], t: '1. Werfen an Kanten, Schilf &amp; Krautfeldern',
      when: 'Die klassische aktive Bootsmethode für flache bis mitteltiefe Strukturen (1–5 m): Schilfgürtel, Seerosen, Stege, versunkenes Holz und Abbruchkanten.',
      txt: 'Positioniere das Boot mit Abstand <strong>parallel zur Kante</strong> (nie mitten auf den Hotspot fahren!). So zieht dein Köder den ganzen Weg an der heißen Zone entlang. Kurze Ruten (1,95–2,25 m) erleichtern das Werfen und Landen im Sitzen enorm.',
      tips: ['Immer zuerst die flache Innenkante abwerfen, bevor du näher heranfährst.', 'Bei Wind langsam an der Kante abtreiben und schräg voraus werfen.', 'Köderwechsel zwischen schnellem Suchköder (Chatterbait/Spinner) und Finesse-Rig (Wacky/Texas) direkt am Spot.'],
      links: [{ type: 'rig', idx: 1, l: 'Shallow Rig' }, { type: 'lure', id: 'chatterbait', l: 'Chatterbait' }, { type: 'lure', id: 'jerkbait', l: 'Jerkbait' }, { type: 'rig', idx: 9, l: 'Wacky Rig' }],
      warn: 'Lärm im Boot (Trampeln, klappernde Boxen, hartes Ablegen) verscheucht flach stehende Hechte und Barsche sofort – besonders bei Windstille und klarem Wasser.',
      svg: `
        <!-- Schilfgürtel oben + Abbruchkante parallel dazu -->
        <rect width="680" height="46" fill="#132b22"/>
        <g stroke="#34d399" stroke-width="1.8" opacity="0.72">
          <path d="M36 46 Q32 22 38 8 M52 46 Q56 20 50 10 M76 46 Q72 24 78 12 M140 46 Q136 22 142 8 M160 46 Q165 20 158 10 M248 46 Q244 22 250 10 M392 46 Q388 22 394 8 M418 46 Q424 20 416 10 M546 46 Q542 24 548 10 M612 46 Q608 20 616 8 M642 46 Q648 22 640 12"/>
        </g>
        <line x1="0" y1="46" x2="680" y2="46" stroke="#34d399" stroke-width="2"/>
        <!-- Abbruchkante (Hotspot-Streifen) -->
        <rect x="0" y="46" width="680" height="36" fill="#163242" opacity="0.55"/>
        <line x1="0" y1="82" x2="680" y2="82" stroke="#56cfe1" stroke-width="1.6" stroke-dasharray="6 4"/>
        <text x="16" y="28" fill="#6ee7b7" font-size="11" font-weight="800">SCHILFKANTE (FLACHWASSER)</text>
        <text x="480" y="68" fill="#56cfe1" font-size="10.5" font-weight="700">Hotspot-Kante (Abstand halten!)</text>
        <!-- Boot parallel zur Kante -->
        <path d="M274 146 Q340 131 406 146 Q340 161 274 146 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2"/>
        <circle cx="340" cy="146" r="6" fill="#e09f3e"/>
        <!-- Wurf-Fächer parallel entlang der Kante -->
        <path d="M332 140 Q218 88 86 64" fill="none" stroke="#facc15" stroke-width="2.2" stroke-dasharray="6 4"/>
        <path d="M334 140 Q252 108 166 70" fill="none" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.8"/>
        <path d="M348 140 Q462 88 594 64" fill="none" stroke="#facc15" stroke-width="2.2" stroke-dasharray="6 4"/>
        <path d="M346 140 Q428 108 514 70" fill="none" stroke="#facc15" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.8"/>
        <circle cx="86" cy="64" r="4.5" fill="#facc15"/><circle cx="166" cy="70" r="4" fill="#facc15"/>
        <circle cx="594" cy="64" r="4.5" fill="#facc15"/><circle cx="514" cy="70" r="4" fill="#facc15"/>
        <text x="190" y="194" fill="#cbd5e1" font-size="11" font-weight="700">Parallel zur Kante stehen &amp; schräg entlangwerfen (nie über den Spot fahren!)</text>` },
    { tab: '🌊 Driften', knots: [{ id: 'palomar', l: 'Palomar (Dropshot/Wirbel)' }, { id: 'fg', l: 'FG-Knoten' }], t: '2. Kontrolliertes Driften (mit Driftsack)',
      when: 'Unschlagbar auf großen Seen, über weiten Plateaus, Kanten und beim Vertikal- oder Pelagisch-Angeln auf Zander, Barsch und Freiwasser-Hechte.',
      txt: 'Ohne Bremse schiebt dich mäßiger Wind oft mit 2–3 km/h übers Wasser – viel zu schnell für sauberen Grundkontakt! Ein <strong>Driftsack (Treibanker)</strong> bremst die Drift auf ideale 0,5–1,5 km/h ab und hält das Boot stabil.',
      tips: ['Driftsack über eine Leine seitlich oder am Heck/Bug (per Trolley) befestigen, damit du entspannt auf der Leeseite angeln kannst.', 'Vertikal direkt unterm Boot (Jig-Rig / Dropshot) oder fächerförmig vor die Drift werfen.', 'Jig-Gewicht an die Driftgeschwindigkeit anpassen – lieber 3–5 g schwerer für klaren Grundkontakt.'],
      links: [{ type: 'rig', idx: 0, l: 'Jig-Rig' }, { type: 'rig', idx: 2, l: 'Dropshot Rig' }, { type: 'rig', idx: 6, l: 'Ned Rig' }, { type: 'lure', id: 'jigspinner', l: 'Jigspinner' }],
      warn: 'Prüfe vorab in der Gewässerordnung, ob auf deinem See ein striktes <strong>Ankergebot</strong> gilt! Driftsack-Leine stets mit Rückholleine sichern, damit du sie rasch einholen kannst.',
      svg: `
        <!-- Wasser + Grund -->
        <rect x="0" y="64" width="680" height="128" fill="#0d2230" opacity="0.65"/>
        <line x1="0" y1="64" x2="680" y2="64" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M0 192 Q200 186 420 195 T680 190 L680 218 L0 218 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
        <!-- Wind-/Drift-Richtungspfeil -->
        <line x1="40" y1="30" x2="156" y2="30" stroke="#56cfe1" stroke-width="2.4"/>
        <polygon points="164,30 152,24 152,36" fill="#56cfe1"/>
        <text x="40" y="20" fill="#56cfe1" font-size="10.5" font-weight="800">WIND / DRIFT → (gebremst auf 0,5–1,5 km/h)</text>
        <!-- Echolot-Kegel unterm Boot -->
        <polygon points="418,70 364,192 472,192" fill="#56cfe1" fill-opacity="0.09" stroke="#56cfe1" stroke-opacity="0.28" stroke-dasharray="3 3"/>
        <!-- Boot im Querschnitt -->
        <path d="M352 50 L480 50 L466 68 L364 68 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2" stroke-linejoin="round"/>
        <!-- Driftsack (Treibanker) hinten mit Zugleinen + Bergungsleine -->
        <line x1="356" y1="58" x2="218" y2="86" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="218" y1="86" x2="196" y2="74" stroke="#cbd5e1" stroke-width="1.4"/>
        <line x1="218" y1="86" x2="196" y2="108" stroke="#cbd5e1" stroke-width="1.4"/>
        <polygon points="196,74 196,108 144,99 144,83" fill="#e09f3e" fill-opacity="0.82" stroke="#fde68a" stroke-width="1.6"/>
        <path d="M144 91 Q246 124 358 62" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
        <!-- Vertikalrute + Schnur + echter Jigkopf & Gummifisch knapp über Grund -->
        <line x1="422" y1="50" x2="432" y2="28" stroke="#e09f3e" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="432" y1="28" x2="432" y2="170" stroke="#34d399" stroke-width="2.2"/>
        <circle cx="432" cy="173" r="4.5" fill="#94a3b8" stroke="#e2e8f0" stroke-width="1.2"/>
        <path d="M436 170 C450 166, 466 168, 476 173 L482 167 L482 179 L476 175 C466 179, 450 179, 436 176 Z" fill="#34d399" stroke="#6ee7b7" stroke-width="1.2"/>
        <text x="86" y="138" fill="#e09f3e" font-size="10.5" font-weight="700">Driftsack (Treibanker)</text>
        <text x="86" y="152" fill="#94a3b8" font-size="9.5">+ dünne Bergungsleine hinten</text>
        <text x="488" y="146" fill="#6ee7b7" font-size="10.5" font-weight="700">Vertikal-Jig direkt im</text>
        <text x="488" y="160" fill="#6ee7b7" font-size="10.5" font-weight="700">Echolotkegel über Grund</text>` },
    { tab: '🚤 Schleppen', knots: [{ id: 'palomar', l: 'Palomar (starker Wirbel)' }, { id: 'rapala', l: 'Rapala-Schlaufe' }, { id: 'fg', l: 'FG-Knoten' }], t: '3. Schleppen / Trolling (S-Kurven fahren)',
      when: 'Die effektivste Suchmethode auf sehr großen Seen oder im Freiwasser, wenn Räuber weit verstreut stehen und du erst herausfinden musst, in welcher Tiefe sie jagen.',
      txt: 'Schleppe mit ruhigen <strong>2–4 km/h</strong> (Paddel, Pedal oder erlaubter Motor) und fahre gezielt <strong>leichte S-Kurven</strong>: Der innere Köder wird langsamer und sinkt etwas ab, der äußere beschleunigt – genau dieser Tempowechsel löst die meisten Bisse aus!',
      tips: ['Ruten ca. 45° seitlich nach außen in stabile Rutenhalter stellen (weit weg vom Antrieb/Paddel!).', 'Mit 2 Ruten zwei verschiedene Tiefen abdecken (z. B. 2 m &amp; 5 m), bis du die heiße Schicht findest.', 'Lauftiefe über Schnurlänge hinterm Boot (20–40 m) und Tauchschaufel/Jiggewicht steuern.'],
      links: [{ type: 'lure', id: 'wobbler', l: 'Wobbler' }, { type: 'lure', id: 'gummi', l: 'Gummifisch' }, { type: 'lure', id: 'blinker', l: 'Blinker' }],
      warn: 'Rollenbremse so weich einstellen, dass sie bei einem Grundhänger sauber Schnur gibt (sonst droht Rutenbruch oder Kentern!). Ruten per <strong>Leash sichern</strong> &amp; lokales Schleppverbot prüfen!',
      svg: `
        <!-- S-Kurven-Fahrspur mit Fahrtrichtung -->
        <path d="M40 132 Q190 66 340 116 T626 98" fill="none" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 5" opacity="0.6"/>
        <polygon points="636,96 622,90 624,104" fill="#56cfe1"/>
        <text x="546" y="80" fill="#56cfe1" font-size="10" font-weight="800">FAHRTRICHTUNG →</text>
        <!-- Boot in der S-Kurve -->
        <g transform="translate(468,112) rotate(-8)">
          <path d="M-52 0 Q0 -16 52 0 Q0 16 -52 0 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2"/>
          <circle cx="0" cy="0" r="5" fill="#cbd5e1"/>
          <!-- 2 Ruten im 45°-Winkel nach außen -->
          <line x1="-10" y1="-8" x2="-34" y2="-32" stroke="#facc15" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="-10" y1="8" x2="-34" y2="32" stroke="#34d399" stroke-width="2.6" stroke-linecap="round"/>
        </g>
        <!-- Äußere Schleppleine + Wobbler -->
        <path d="M430 84 Q306 54 166 56" fill="none" stroke="#facc15" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M166 56 C148 48, 128 50, 118 56 C128 62, 148 64, 166 56 Z" fill="#e09f3e" stroke="#fde68a" stroke-width="1.3"/>
        <!-- Innere Schleppleine + Wobbler -->
        <path d="M438 148 Q336 178 214 168" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="5 4"/>
        <path d="M214 168 C196 160, 176 162, 166 168 C176 174, 196 176, 214 168 Z" fill="#34d399" stroke="#6ee7b7" stroke-width="1.3"/>
        <text x="58" y="38" fill="#facc15" font-size="10.5" font-weight="700">Außenkurve: Köder läuft schneller &amp; flacher</text>
        <text x="58" y="196" fill="#6ee7b7" font-size="10.5" font-weight="700">Innenkurve: Köder bremst ab &amp; sinkt → Biss-Trigger!</text>` },
    { tab: '⚓ Ankern', knots: [{ id: 'schlaufe', l: 'Schlaufenknoten (Vorfach)' }, { id: 'palomar', l: 'Palomar-Knoten' }], t: '4. Punktgenaues Ankern (per Anker-Trolley)',
      when: 'Wenn du einen eng begrenzten Hotspot (Kante, Barschberg, Krautlücke, tiefes Loch) intensiv ausfischen willst, beim Friedfisch-/Ansitzangeln vom Boot oder bei gesetzlichem Ankergebot.',
      txt: 'Nutze einen 1,5–3 kg Klapp- oder Pilzanker mit <strong>1–2 m Kettenvorlauf</strong> (sorgt für flachen Zugwinkel, damit der Anker richtig greift) und gib Leine in mindestens <strong>3-facher Wassertiefe</strong>. Eine Schnelllöse-Boje erlaubt es dir, dich im Großfisch-Drill blitzschnell abzukoppeln.',
      tips: ['Vor dem Ankern Wind- und Strömungsrichtung prüfen und etwas <em>oberhalb</em> des Spots ankern, damit dich die Leine exakt in Wurfweite trägt.', 'Anker langsam bis zum Grund ablassen (nicht ins Wasser werfen → verscheucht Fische!).', 'Über den Anker-Trolley schiebst du den Zugpunkt sauber ganz nach vorn (Bug) oder ganz nach hinten (Heck).'],
      links: [{ type: 'rig', idx: 2, l: 'Dropshot Rig' }, { type: 'rig', idx: 3, l: 'Free Rig' }, { type: 'rig', idx: 4, l: 'Carolina Rig' }],
      warn: 'LEBENSGEFAHR: Niemals <strong>seitlich</strong> (mittschiffs) in Strömung oder Welle ankern – das Wasser drückt das Boot sofort unter (extreme Kentergefahr!). Immer per Anker-Trolley an Bug oder Heck führen und Kappmesser griffbereit am Körper tragen!',
      svg: `
        <!-- LINKS: RICHTIG -->
        <rect x="14" y="12" width="316" height="194" rx="10" fill="rgba(52,211,153,0.08)" stroke="#34d399"/>
        <text x="28" y="34" fill="#6ee7b7" font-size="11" font-weight="800">✓ RICHTIG: Anker über Bug (Anker-Trolley)</text>
        <!-- Strömungs-/Windpfeile von links -->
        <g stroke="#56cfe1" stroke-width="1.8" opacity="0.85">
          <line x1="28" y1="62" x2="78" y2="62"/><polygon points="84,62 75,58 75,66" fill="#56cfe1"/>
          <line x1="28" y1="84" x2="78" y2="84"/><polygon points="84,84 75,80 75,88" fill="#56cfe1"/>
        </g>
        <text x="28" y="54" fill="#56cfe1" font-size="9.5" font-weight="700">STRÖMUNG / WIND →</text>
        <!-- Boot mit Bug in Strömung -->
        <path d="M132 106 Q198 90 264 106 Q198 122 132 106 Z" fill="#132c3d" stroke="#56cfe1" stroke-width="2"/>
        <circle cx="132" cy="106" r="4" fill="#facc15"/>
        <!-- Ankerleine + kurzer Kettenvorlauf + Klappanker -->
        <line x1="132" y1="106" x2="72" y2="162" stroke="#facc15" stroke-width="2.2"/>
        <line x1="72" y1="162" x2="54" y2="176" stroke="#cbd5e1" stroke-width="2.6" stroke-dasharray="3 2"/>
        <g transform="translate(52,178)" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round">
          <line x1="0" y1="-8" x2="0" y2="10"/><path d="M-9 4 Q0 12 9 4"/>
        </g>
        <text x="92" y="186" fill="#cbd5e1" font-size="10" font-weight="700">Bug teilt Welle → Boot liegt stabil!</text>

        <!-- RECHTS: GEFAHR -->
        <rect x="350" y="12" width="316" height="194" rx="10" fill="rgba(251,113,133,0.1)" stroke="#fb7185"/>
        <text x="364" y="34" fill="#fda4af" font-size="11" font-weight="800">✗ GEFAHR: Seitlich ankern!</text>
        <!-- Gleiche Strömungs-/Windpfeile von links drücken auf die Breitseite! -->
        <g stroke="#fb7185" stroke-width="2">
          <line x1="366" y1="90" x2="438" y2="90"/><polygon points="444,90 434,85 434,95" fill="#fb7185"/>
          <line x1="366" y1="112" x2="438" y2="112"/><polygon points="444,112 434,107 434,117" fill="#fb7185"/>
          <line x1="366" y1="134" x2="438" y2="134"/><polygon points="444,134 434,129 434,139" fill="#fb7185"/>
        </g>
        <text x="364" y="74" fill="#fda4af" font-size="9.5" font-weight="700">DRUCK AUF BREITSEITE →</text>
        <!-- Boot quer zur Strömung (seitlich festgehalten) -->
        <path d="M484 64 Q502 112 484 160 Q466 112 484 64 Z" fill="#132c3d" stroke="#fb7185" stroke-width="2.2"/>
        <!-- Seitliche Ankerleine + Klappanker -->
        <line x1="470" y1="112" x2="424" y2="168" stroke="#fb7185" stroke-width="2.2" stroke-dasharray="4 2"/>
        <g transform="translate(422,174)" fill="none" stroke="#fda4af" stroke-width="1.8" stroke-linecap="round">
          <line x1="0" y1="-6" x2="0" y2="8"/><path d="M-7 3 Q0 10 7 3"/>
        </g>
        <!-- Roter Kipp-/Kenter-Pfeil rechts am Boot -->
        <path d="M510 88 A26 26 0 0 1 516 144" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/>
        <polygon points="512,148 524,145 516,136" fill="#fb7185"/>
        <text x="536" y="108" fill="#fda4af" font-size="10.5" font-weight="800">KENTER-</text>
        <text x="536" y="122" fill="#fda4af" font-size="10.5" font-weight="800">GEFAHR!</text>
        <text x="456" y="190" fill="#fda4af" font-size="9.8" font-weight="700">Welle schlägt sofort über die Bordwand!</text>` }
  ];

        window.AGP_DATA.seaMethods = [
          {
            tab: '🪨 Küstenspinnen', title: '1. Küstenspinnen (Ufer, Felsen, Steine & Waten)',
            fish: 'Meerforelle, Pollack, Hornhecht, Makrele, Wolfsbarsch',
            when: 'Perfekt ohne Boot: An der Ostsee &amp; in Dänemark beim Waten über <strong>Leopardengrund</strong> (Steine, Sand &amp; Tang) auf Meerforelle; an steilen norwegischen Felsküsten &amp; Nordsee-Molen auf kampfstarke <strong>Pollacks</strong> und <strong>Wolfsbarsche</strong>.',
            setup: '<strong>Rute:</strong> 2,70–3,10 m (10–35 g Ostsee / 20–60 g Norwegen-Felsen) · <strong>Schnur:</strong> 0,10–0,16 mm Geflecht + 1–1,5 m FC (0,25–0,40 mm) · <strong>Köder:</strong> 14–28 g Durchlaufblinker oder 20–50 g Sandaal-Gummi.',
            tips: [
              '<strong>Erste Rinne zuerst abwerfen!</strong> Viele Meerforellen stehen nur 5–15 m vor deinen Füßen – nicht blind ins Wasser stapfen.',
              '<strong>Durchlaufblinker nutzen:</strong> Im Drill rutscht das Metallgewicht auf der Schnur weg, sodass der Fisch den Haken nicht aushebeln kann.',
              '<strong>Norwegen-Felsen (Pollack):</strong> Steile Kanten anwerfen, Sandaal-Gummi 3–8 Sekunden abzählen und langsam, gleichmäßig über das Tangfeld kurbeln.'
            ],
            lures: [{ id: 'kuestenblinker', l: 'Küsten-/Durchlaufblinker' }, { id: 'meeresgummi', l: 'Sandaal-Gummi' }, { id: 'blinker', l: 'Blinker' }, { id: 'jigspinner', l: 'Jigspinner' }],
            knots: [{ id: 'fg', l: 'FG-Knoten' }, { id: 'albright', l: 'Albright-Knoten' }, { id: 'rapala', l: 'Rapala (Küstenwobbler)' }, { id: 'springer', l: 'Springerknoten (Springerfliege)' }],
            warn: 'Beim Waten IMMER engen <strong>Watgürtel</strong> tragen und rutschige, algenbewachsene Steine meiden! Auf steilen Felsküsten in Norwegen/Nordsee auf plötzliche große Wellen (Grundsee) achten.',
            svg: `<rect x="0" y="70" width="680" height="170" fill="#0b1f2d" opacity="0.65"/>
  <line x1="0" y1="70" x2="680" y2="70" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- Felsküste / Steine links -->
  <path d="M0 44 L84 54 L132 108 L184 162 L270 198 L680 218 L680 240 L0 240 Z" fill="#172733" stroke="#64748b" stroke-width="2"/>
  <ellipse cx="176" cy="176" rx="18" ry="8" fill="#334155"/><ellipse cx="235" cy="196" rx="22" ry="9" fill="#334155"/>
  <path d="M148 158 Q154 134 146 116 M160 162 Q168 138 162 122 M214 190 Q222 164 214 146" fill="none" stroke="#34d399" stroke-width="2.4" opacity="0.7"/>
  <!-- Angler / Wurfparabel + Durchlaufblinker -->
  <path d="M62 46 Q290 12 520 70 Q470 128 370 132 L210 124" fill="none" stroke="#56cfe1" stroke-width="2.2"/>
  <!-- Durchlaufblinker + Perle + Einzelhaken vergrößert -->
  <path d="M352 128 C374 118, 412 118, 434 128 C412 138, 374 138, 352 128 Z" fill="#e2e8f0" stroke="#e09f3e" stroke-width="1.8"/>
  <circle cx="442" cy="128" r="4.5" fill="#fb7185"/>
  <path d="M447 128 L458 128 C467 128, 468 140, 456 140" fill="none" stroke="#f8fafc" stroke-width="2.2" stroke-linecap="round"/>
  <g font-size="11" font-weight="700">
    <text x="16" y="34" fill="#e09f3e">Felsen / Steine / Wat-Ufer</text>
    <text x="200" y="28" fill="#56cfe1">Weiter Wurf über 1. Rinne / Tang-Kante (0,10–0,14 mm Geflecht + 1 m FC)</text>
    <text x="342" y="108" fill="#fcd34d">Durchlaufblinker (14–28 g) / Sandaal (25–50 g)</text>
    <text x="340" y="166" fill="#6ee7b7">Spinnstopps über Leopardengrund (Steine + Tang + Sand)!</text>
    <text x="20" y="226" fill="#94a3b8" font-size="10">Norwegen-Felsen: Kante steil abfallend → Sandaal 30–50 g an Kante abzählen (Pollack!)</text>
  </g>`
          },
          {
            tab: '🏖️ Brandung & Buttlöffel', title: '2. Brandungs- & aktives Buttlöffel-Angeln (Strand)',
            fish: 'Flunder, Scholle, Kliesche, Steinbutt, Wittling, Wolfsbarsch',
            when: '<strong>Brandungsangeln</strong> punktet bei auflandigem Wind, Welle und in der Dämmerung/Nacht an flachen Sandstränden von Ostsee, Nordsee &amp; DK. Bei ruhigem Wetter und leichtem Wind fängst du mit dem <strong>Buttlöffel</strong> aktiv deutlich spannender und leichter!',
            setup: '<strong>Brandung:</strong> 3,90–4,20 m Rute (100–250 g), 0,55 mm Schlagschnur, 120–180 g Krallenblei, 2-Haken-Vorfach + Watt-/Seeringelwurm.<br/><strong>Buttlöffel:</strong> Normale 2,40–2,70 m Spinn-/Grundrute (30–80 g), 30–60 g Buttlöffel + 40 cm Vorfach + Lockperlen.',
            tips: [
              '<strong>Struktur lesen:</strong> Suche bei Ebbe oder gutem Licht Rinnen, Sandbänke und Muschelfelder – genau dort ziehen Plattfische entlang.',
              '<strong>Schlagschnur beim Brandungsangeln Pflicht:</strong> 2× Rutenlänge 0,55–0,60 mm Mono vor die dünne Hauptschnur knoten, sonst reißt das 150-g-Blei beim Gewaltwurf ab!',
              '<strong>Buttlöffel-Trick:</strong> Langsam über den Sand schleifen, zwischendurch kurz zupfen (Sandwolke!) und beim feinen Zupfer 2–3 Sekunden Schnur geben, bevor du anschlägst.'
            ],
            lures: [{ id: 'buttloeffel', l: 'Buttlöffel & Naturköder' }, { id: 'kuestenblinker', l: 'Küstenblinker' }],
            knots: [{ id: 'albright', l: 'Albright (Schlagschnur)' }, { id: 'springer', l: 'Springerknoten (Seitenarm)' }, { id: 'plaettchen', l: 'Plättchenhaken (Butthaken)' }, { id: 'palomar', l: 'Palomar-Knoten' }],
            warn: 'An der <strong>Nordsee</strong> unbedingt Gezeitenkalender prüfen – bei auflaufender Flut werden Sandbänke und Priele rasend schnell überspült! Ostsee: Dorsch-Fangverbot beachten (Beifang schonend zurücksetzen).',
            svg: `<rect x="0" y="64" width="680" height="176" fill="#0b1f2d" opacity="0.6"/>
  <line x1="0" y1="64" x2="680" y2="64" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- Sandstrand mit 1. & 2. Sandbank -->
  <path d="M0 112 Q90 156 190 176 Q290 192 380 162 Q490 212 680 202 L680 240 L0 240 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
  <!-- Brandungsmontage rechts -->
  <path d="M36 28 L330 64 L540 172" fill="none" stroke="#56cfe1" stroke-width="2.4"/>
  <!-- Mundschnur (2 Seitenarme mit Lockperlen & Wattwurm) -->
  <path d="M446 124 Q404 146 378 148" fill="none" stroke="#e09f3e" stroke-width="2.2"/>
  <circle cx="394" cy="146" r="3.8" fill="#fb7185"/><circle cx="384" cy="147" r="3.8" fill="#facc15"/>
  <path d="M494 149 Q458 178 428 184" fill="none" stroke="#e09f3e" stroke-width="2.2"/>
  <circle cx="444" cy="180" r="3.8" fill="#34d399"/><circle cx="434" cy="182" r="3.8" fill="#fb7185"/>
  <!-- Krallenblei verankert im Sand -->
  <polygon points="540,168 564,196 540,204 522,192" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.7"/>
  <path d="M532 198 L522 212 M546 202 L556 214 M556 196 L570 206" stroke="#facc15" stroke-width="2" stroke-linecap="round"/>
  <g font-size="11" font-weight="700">
    <text x="16" y="22" fill="#56cfe1">Brandungsrute (3,90–4,20 m steil im Dreibein) · Schlagschnur 0,55 mm!</text>
    <text x="148" y="196" fill="#cbd5e1">1. Rinne</text>
    <text x="348" y="156" fill="#fcd34d">Sandbank</text>
    <text x="278" y="128" fill="#e09f3e">2 Seitenarme + Lockperlen + Wattwurm</text>
    <text x="510" y="158" fill="#facc15">Krallenblei (120–180 g)</text>
    <text x="24" y="230" fill="#6ee7b7" font-size="10.5">Leichte Alternative am ruhigen Strand: Aktiver Buttlöffel (30–60 g) an normaler Spinn-/Grundrute!</text>
  </g>`
          },
          {
            tab: '⚓ Pilken & Speedpilken', title: '3. Pilken & Speedpilken (Boot & Kajak in NO / Nordmeer)',
            fish: 'Dorsch (Kabeljau), Köhler (Seelachs), Pollack, Schellfisch',
            when: 'Die klassische Allround-Technik in Norwegen und im Nordmeer für Tiefen von <strong>20 bis 90 m</strong> an Kanten, Unterwasserbergen (Untiefen) und über Echolot-Fischschwärmen. Vom Kajak leicht (40–100 g), vom Motorboot je nach Drift 60–250 g.',
            setup: '<strong>Rute:</strong> 2,10–2,40 m Bootsrute (80–200 g / 15–20 lbs; Kajak: 40–120 g) · <strong>Schnur:</strong> 0,16–0,20 mm Geflecht + 1,5 m Mono (0,60–0,80 mm) · <strong>Köder:</strong> 60–200 g Pilker, optional 1 Beifänger (Gummimakk) darüber.',
            tips: [
              '<strong>So leicht wie möglich, so schwer wie nötig:</strong> Gerade so schwer wählen, dass du den Grund sauber spürst und die Schnur nicht zu schräg abtreibt.',
              '<strong>Klassisches Pilken (Dorsch):</strong> Grundkontakt → 2 Kurbelumdrehungen hoch → Rute kontrolliert anheben und an gespannter Schnur absinken lassen (Bisse kommen fast immer in der Absinkphase!).',
              '<strong>Speedpilken (Großköhler):</strong> Schlanken Pilker (60–120 g) ins tiefe Mittelwasser (40–70 m) ablassen und <strong>so schnell wie möglich</strong> gerade hochkurbeln – der Einschlag ist brutal, Bremse nicht zu hart stellen!'
            ],
            lures: [{ id: 'pilker', l: 'Pilker & Speedpilker' }, { id: 'meeresgummi', l: 'Meeres-Gummifisch' }, { id: 'paternoster', l: 'Paternoster' }],
            knots: [{ id: 'fg', l: 'FG-Knoten' }, { id: 'palomar', l: 'Palomar-Knoten' }, { id: 'springer', l: 'Springerknoten (Beifänger)' }],
            warn: 'Bei starkem Fels- &amp; Tanggrund den Drilling am Pilker durch einen <strong>starken Einzelhaken</strong> ersetzen – das spart unzählige Hänger und schont untermaßige Fische! Nie zu viele Beifänger montieren (Tüddel- &amp; Überlastungsgefahr bei Großfisch).',
            svg: `<rect x="0" y="54" width="680" height="186" fill="#0b1f2d" opacity="0.65"/>
  <line x1="0" y1="54" x2="680" y2="54" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- Kante / Unterwasserberg -->
  <path d="M0 156 L140 162 L270 218 L470 220 L580 152 L680 148 L680 240 L0 240 Z" fill="#13222d" stroke="#64748b" stroke-width="2"/>
  <!-- Boot / Kajak Silhouette auf der Wasserfläche -->
  <path d="M236 54 L254 42 L354 42 L374 54 L356 62 L252 62 Z" fill="#e09f3e" stroke="#fef08a" stroke-width="1.6"/>
  <path d="M352 44 L402 24" stroke="#f8fafc" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Schnur senkrecht runter + Pilk-Bewegung -->
  <line x1="402" y1="24" x2="402" y2="188" stroke="#56cfe1" stroke-width="2.4"/>
  <!-- Beifänger (Gummimakk) oberhalb -->
  <path d="M402 124 L434 118" stroke="#e09f3e" stroke-width="2"/>
  <path d="M434 118 Q448 112 456 122 Q448 128 434 118 Z" fill="#fb7185" stroke="#ffe4e6" stroke-width="1.2"/>
  <!-- Pilker knapp über Grund -->
  <path d="M396 174 L408 174 L411 200 L402 208 L393 200 Z" fill="#cbd5e1" stroke="#38bdf8" stroke-width="1.6"/>
  <path d="M378 192 L378 158 M378 158 L372 166 M378 158 L384 166" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M428 158 L428 192 M428 192 L422 184 M428 192 L434 184" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
  <g font-size="11" font-weight="700">
    <text x="18" y="34" fill="#fcd34d">Boot / Kajak in langsamer Drift (20–80 m)</text>
    <text x="466" y="122" fill="#fda4af">Optional: 1 Beifänger (Gummimakk)</text>
    <text x="444" y="168" fill="#6ee7b7">Anheben / Speed-Kurbeln (Köhler!)</text>
    <text x="444" y="196" fill="#fcd34d">Taumeln an gespannter Schnur (Dorsch!)</text>
    <text x="18" y="226" fill="#94a3b8" font-size="10">Tipp: Immer 1–2 Kurbelumdrehungen über Grund starten → drastisch weniger Hänger!</text>
  </g>`
          },
          {
            tab: '🐟 Meeres-Gummi & Sandaal', title: '4. Meeres-Gummifisch & Sandaal (Boot, Kajak & Felsen)',
            fish: 'Pollack, Großdorsch, Heilbutt, Großköhler, Wolfsbarsch',
            when: 'In Norwegen und dem Nordmeer oft die selektivste Waffe auf <strong>große Fische</strong> in 15–70 m Tiefe: Sandaale &amp; schlanke Gummis (25–80 g) räumen an Felskanten die Pollacks ab; große Shads (15–23 cm, 100–300 g) sind die Top-Köder auf <strong>Heilbutt &amp; Kapitaldorsch</strong>.',
            setup: '<strong>Leicht (Pollack / Kajak):</strong> 2,20–2,40 m Spinnrute (30–80 g), 0,14–0,16 mm Geflecht, 0,45–0,60 mm FC.<br/><strong>Schwer (Heilbutt / Großdorsch):</strong> 2,10 m Bootsrute (20–30 lbs), 0,20–0,24 mm Geflecht, 0,80–1,00 mm Mono-Vorfach.',
            tips: [
              '<strong>Heilbutt-„Fahrstuhl“:</strong> Großgummi über Sand-/Kiesplateaus (20–50 m) zum Grund lassen und ganz ruhig, langsam 10–15 m hochkurbeln – Heilbutte verfolgen den Köder oft lange und packen plötzlich im Mittelwasser zu!',
              '<strong>Nicht hektisch anschlagen:</strong> Wenn es beim Heilbutt „zuppelt“, einfach langsam weiterkurbeln, bis die Rute richtig krumm wird – erst dann sicher kontern.',
              '<strong>Pollack an Kanten:</strong> Naturfarben (Grün, Schwarz, Motoroil, Sandaal) bringen im klaren Fjordwasser deutlich mehr Bisse als grelle Pilker.'
            ],
            lures: [{ id: 'meeresgummi', l: 'Meeres-Gummifisch & Sandaal' }, { id: 'pilker', l: 'Pilker & Speedpilker' }],
            knots: [{ id: 'fg', l: 'FG-Knoten' }, { id: 'grinner', l: 'Grinner-Knoten' }, { id: 'palomar', l: 'Palomar-Knoten' }],
            warn: 'Heilbutt-Mindestmaß in Norwegen (<strong>84–200 cm</strong>, größere Fische müssen zurück!) und <strong>Pollack-Mindestmaß 45 cm (neu ab 01.01.2027)</strong> strikt einhalten. Beim Heilbutt-Drill Bremse sauber dosieren – erste Flucht geht oft 30–50 m geradeaus zurück zum Grund!',
            svg: `<rect x="0" y="54" width="680" height="186" fill="#0b1f2d" opacity="0.65"/>
  <line x1="0" y1="54" x2="680" y2="54" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- Steile Felskante & Sandplateau -->
  <path d="M0 112 L120 120 L240 212 L680 212 L680 240 L0 240 Z" fill="#13222d" stroke="#64748b" stroke-width="2"/>
  <!-- Boot -->
  <path d="M296 54 L314 42 L414 42 L432 54 L414 62 L312 62 Z" fill="#168aad" stroke="#7dd3fc" stroke-width="1.6"/>
  <!-- 2 Führungskurven: Links Pollack an Kante, Rechts Heilbutt-Fahrstuhl -->
  <path d="M312 46 L160 132 Q210 156 265 182" fill="none" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>
  <path d="M416 46 L486 190 L486 112" fill="none" stroke="#e09f3e" stroke-width="2.4"/>
  <path d="M474 174 L474 128 M474 128 L468 136 M474 128 L480 136" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round"/>
  <!-- Sandaal / Großgummi Symbol -->
  <ellipse cx="486" cy="186" rx="22" ry="7" fill="#34d399" stroke="#a7f3d0" stroke-width="1.5"/>
  <circle cx="464" cy="186" r="6" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.4"/>
  <g font-size="11" font-weight="700">
    <text x="16" y="34" fill="#6ee7b7">Pollack-Technik: Kante anwerfen &amp; ruhig herankurbeln</text>
    <text x="438" y="34" fill="#fcd34d">Heilbutt-„Fahrstuhl“ (100–300 g)</text>
    <text x="504" y="144" fill="#fcd34d">Langsam 10–15 m</text>
    <text x="504" y="159" fill="#fcd34d">hochkurbeln (kaum rucken!)</text>
    <text x="18" y="230" fill="#a9bad0" font-size="10">Ab 0,60–0,90 mm Mono-Vorfach (1,5–2 m) + Stinger bei Gummis ab 16 cm!</text>
  </g>`
          },
          {
            tab: '🪝 Tiefsee-Naturköder', title: '5. Tiefsee-Naturköderangeln (Fjord & Nordmeer 80–200 m+)',
            fish: 'Leng, Lumb, Seehecht, Rotbarsch, Steinbeißer, Heilbutt',
            when: 'Wenn du gezielt auf urige Tiefsee-Räuber über steinigen Kanten, tiefen Fjord-Rinnen und Plateaus (60–200 m+) angelst – besonders stark, wenn Kunstköder bei träger Beißlaune ignoriert werden.',
            setup: '<strong>Rute:</strong> 2,10 m Bootsrute (30 lbs) + robuste Multirolle · <strong>Schnur:</strong> 0,22–0,28 mm Geflecht · <strong>Montage:</strong> Durchlaufblei (200–600 g+) an dünnerer Sollbruchstelle + 1,0–1,4 m Nachläufer (0,80–1,00 mm Mono) mit Leuchtschlauch, Spinnerblatt &amp; frischem Makrelen-/Köhlerfetzen.',
            tips: [
              '<strong>Frischer Köder ist Trumpf:</strong> Erst mit Paternoster 2–3 frische Makrelen oder kleine Köhler fangen – frische, blutige Filetstreifen fangen um Welten besser als alte Gefrierware!',
              '<strong>Sollbruchstelle ans Blei:</strong> Das schwere Blei mit schwächerem Mono (0,40 mm) einhängen – bei einem Felshänger reißt nur das Blei, nicht deine ganze Montage + 150 m Geflecht.',
              '<strong>Kontrolliert ablassen &amp; Geduld beim Biss:</strong> Immer mit Daumen auf der Spule (nicht ungebremst!) ablassen, sonst vertüddelt der Nachläufer. Bei zarten Zupfern von Leng/Seehecht kurz Schnur geben, bis Zug kommt (bei Circle Hooks nur ankurbeln, nicht ruckartig anschlagen!).'
            ],
            lures: [{ id: 'buttloeffel', l: 'Tiefsee-Nachläufer-System' }, { id: 'paternoster', l: 'Paternoster (Köfi-Fang)' }],
            knots: [{ id: 'palomar', l: 'Palomar-Knoten' }, { id: 'plaettchen', l: 'Snell / Circle-Hook' }, { id: 'schlaufe', l: 'Schlaufe (Blei-Sollbruchstelle)' }, { id: 'grinner', l: 'Grinner-Knoten' }],
            warn: '<strong>Tierschutz-Hinweis (Barotrauma):</strong> Fische aus über 60–80 m Tiefe (v. a. Leng, Lumb, Rotbarsch) überleben ein Zurücksetzen wegen der ausgedehnten Schwimmblase nicht! Angle daher mit großen Haken (8/0–10/0) selektiv auf maßige Fische und wechsle den Spot, wenn nur kleine Fische beißen.',
            svg: `<rect x="0" y="44" width="680" height="196" fill="#081621" opacity="0.8"/>
  <!-- Tiefsee-Felsgrund (80–200 m) -->
  <path d="M0 206 Q160 198 320 210 T680 202 L680 240 L0 240 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
  <!-- Hauptschnur (0,22–0,28 mm Geflecht) -> Wirbel -> Boom / Seitenarm -> Blei unten + langer Nachläufer -->
  <path d="M56 26 L194 128" fill="none" stroke="#56cfe1" stroke-width="2.6"/>
  <!-- Stabiler Wirbel / Anti-Tangle-Boom -->
  <rect x="184" y="122" width="22" height="12" rx="4" fill="#facc15"/>
  <!-- Sollbruchstelle nach unten zum schweren Blei -->
  <line x1="195" y1="134" x2="195" y2="174" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 2"/>
  <path d="M180 174 L210 174 L204 204 L186 204 Z" fill="#64748b" stroke="#e2e8f0" stroke-width="1.8"/>
  <!-- Langer Nachläufer (100–140 cm, 0,80–1,00 mm Mono) + Leuchtschlauch + Spinnerblatt + Circle/Naturköderhaken + Fischfetzen -->
  <path d="M206 128 Q350 166 520 168" fill="none" stroke="#e09f3e" stroke-width="3"/>
  <rect x="332" y="148" width="54" height="10" rx="5" fill="#34d399" stroke="#a7f3d0" stroke-width="1.2"/>
  <ellipse cx="424" cy="162" rx="16" ry="8" fill="#facc15" stroke="#fef08a" stroke-width="1.3"/>
  <!-- Naturköder-Fischfetzen am Doppel- oder Circle-Hook -->
  <path d="M518 168 L544 168 C562 168, 564 146, 542 146" fill="none" stroke="#f8fafc" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M532 154 C562 150, 594 156, 616 168 C590 178, 558 180, 532 172 Z" fill="#fb7185" fill-opacity="0.72" stroke="#fda4af" stroke-width="1.6"/>
  <g font-size="11" font-weight="700">
    <text x="16" y="20" fill="#56cfe1">Geflecht (0,22–0,28 mm) · Tiefe 80–200 m+</text>
    <text x="18" y="192" fill="#cbd5e1">Blei (200–600 g)</text>
    <text x="18" y="206" fill="#94a3b8" font-size="9.5">an Sollbruchstelle (0,40 Mono)</text>
    <text x="358" y="138" text-anchor="middle" fill="#6ee7b7">Leuchtschlauch + Spinnerblatt</text>
    <text x="560" y="136" text-anchor="middle" fill="#fda4af">Makrelen-/Köhlerfetzen</text>
    <text x="360" y="228" text-anchor="middle" fill="#fcd34d" font-size="10.5">0,80–1,00 mm Mono-Vorfach (1,2 m) gegen scharfe Leng- &amp; Lumb-Zähne!</text>
  </g>`
          },
          {
            tab: '✨ Paternoster', title: '6. Paternoster-Angeln (Mole, Hafen, Boot & Kajak)',
            fish: 'Hering, Makrele, junge Köhler, Stint',
            when: 'Die erfolgreichste Schwarmfisch-Methode für Einsteiger und Kinder: Im <strong>Frühjahr (März–Mai)</strong> stehen riesige Heringsschwärme in Ostsee-Häfen, Kanälen und Buchten (z. B. Kiel, Rügen, Hvide Sande); im <strong>Sommer &amp; Frühherbst</strong> jagen Makrelen an Nordsee-Molen, in DK und überall in Norwegens Fjorden.',
            setup: '<strong>Rute:</strong> 2,40–3,00 m Spinn- oder Grundrute (30–80 g) · <strong>Schnur:</strong> 0,10–0,14 mm Geflecht oder 0,25 mm Mono · <strong>Montage:</strong> Heringspaternoster (kleine Fischhaut-Fliegen Gr. 8–12) oder Makrelenpaternoster (größere Federn Gr. 1–2/0) + 30–60 g Blei/Pilker unten.',
            tips: [
              '<strong>Schwarmtiefe zählen:</strong> Nach dem Wurf erst 3 Sek., beim nächsten Wurf 6 Sek. zählen, bis die ersten Bisse kommen – Schwärme ziehen oft in einer ganz bestimmten Tiefe!',
              '<strong>Sanftes Zupfen:</strong> Rute gefühlvoll anheben und kurz absinken lassen; nach dem ersten Zupfer ruhig noch 2–3 Sekunden weiterführen für Doppel- oder Dreifachbisse.',
              '<strong>Sofort verwerten:</strong> Makrelen und Heringe haben empfindliches Fleisch – sofort waidgerecht versorgen, ausbluten und kühl lagern!'
            ],
            lures: [{ id: 'paternoster', l: 'Paternoster (Makrele & Hering)' }, { id: 'kuestenblinker', l: 'Küstenblinker' }],
            knots: [{ id: 'springer', l: 'Springerknoten (Seitenarme)' }, { id: 'palomar', l: 'Palomar-Knoten' }, { id: 'clinch', l: 'Verbesserter Clinch' }],
            warn: '<strong>Hakenlimit prüfen!</strong> In manchen deutschen Küsten- und Hafenbereichen (z. B. in Teilen von MV oder an bestimmten Schleusen) ist die maximale Hakenanzahl am Paternoster begrenzt (z. B. max. 2–5 Haken). Immer lokal prüfen!',
            svg: `<rect x="0" y="64" width="680" height="176" fill="#0b1f2d" opacity="0.65"/>
  <line x1="0" y1="64" x2="680" y2="64" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 4"/>
  <!-- Mole / Hafenwand links -->
  <rect x="0" y="24" width="128" height="216" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <text x="64" y="54" text-anchor="middle" fill="#e09f3e" font-size="11" font-weight="800">MOLE / HAFEN</text>
  <text x="64" y="70" text-anchor="middle" fill="#94a3b8" font-size="9.5">(oder Boot / Kajak)</text>
  <!-- Rute + Schnur schräg ins Mittelwasser -->
  <line x1="112" y1="24" x2="184" y2="10" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M184 10 L360 92 L360 206" fill="none" stroke="#56cfe1" stroke-width="2.4"/>
  <!-- 4 Seitenarme (Paternoster) -->
  <path d="M360 112 L404 106 M360 136 L316 130 M360 160 L404 154 M360 184 L316 178" stroke="#cbd5e1" stroke-width="1.8"/>
  <polygon points="404,106 430,98 426,114" fill="#e0f2fe" stroke="#34d399" stroke-width="1.2"/>
  <polygon points="316,130 290,122 294,138" fill="#e0f2fe" stroke="#34d399" stroke-width="1.2"/>
  <polygon points="404,154 430,146 426,162" fill="#e0f2fe" stroke="#34d399" stroke-width="1.2"/>
  <polygon points="316,178 290,170 294,186" fill="#e0f2fe" stroke="#34d399" stroke-width="1.2"/>
  <!-- Endblei / Pilker -->
  <ellipse cx="360" cy="214" rx="10" ry="14" fill="#94a3b8" stroke="#f8fafc" stroke-width="1.6"/>
  <g font-size="11" font-weight="700">
    <text x="454" y="114" fill="#7dd3fc">3–5 Seitenarme mit Fischhaut-Fliegen</text>
    <text x="454" y="132" fill="#6ee7b7" font-size="10">Hering: klein (Gr. 8–12) · Makrele: größer (Gr. 1–2/0)</text>
    <text x="454" y="176" fill="#fcd34d">Sanft zupfen &amp; absinken lassen</text>
    <text x="454" y="218" fill="#cbd5e1">30–80 g Blei oder kleiner Pilker als Gewicht</text>
  </g>`
          }
        ];
})();
