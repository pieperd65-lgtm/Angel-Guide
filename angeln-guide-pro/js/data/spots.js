(() => {
  'use strict';
  window.AGP_DATA = window.AGP_DATA || {};

  window.AGP_DATA.spotsData = [
    { s: '🌿 Teich', view: 'Querschnitt', t: 'Teich & kleiner Tümpel', sub: 'Flache, strukturreiche Gewässer für Friedfisch, Schleie, Karpfen, Hecht & Barsch – hier ist leises Auftreten am Ufer die halbe Miete.',
      bg: `
        <rect x="0" y="82" width="760" height="248" fill="#0d2230"/>
        <line x1="0" y1="82" x2="760" y2="82" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="642" y="72" fill="#56cfe1" font-size="10.5" font-weight="800">WASSERFLÄCHE</text>
        <!-- Teichgrund & linkes/rechtes Ufer -->
        <path d="M0 72 L46 76 Q115 150 220 185 Q340 202 455 245 Q555 292 645 256 L722 140 L760 88 L760 330 L0 330 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
        <!-- 1. Überhängende Bäume am linken Ufer -->
        <path d="M18 76 Q26 42 54 28 M28 52 Q68 38 124 48 M42 40 Q86 24 134 38" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="66" cy="28" rx="44" ry="20" fill="#14532d" stroke="#34d399" stroke-width="1.3"/>
        <ellipse cx="112" cy="40" rx="38" ry="16" fill="#166534" fill-opacity="0.92" stroke="#34d399" stroke-width="1.2"/>
        <rect x="52" y="83" width="96" height="10" rx="5" fill="#040c12" opacity="0.45"/>
        <!-- 2. Schilfkante -->
        <g stroke="#34d399" stroke-width="2" stroke-linecap="round">
          <path d="M184 174 Q180 112 178 44"/><path d="M196 178 Q198 110 194 36"/>
          <path d="M210 182 Q214 114 212 42"/><path d="M224 185 Q228 118 228 52"/>
          <path d="M236 187 Q240 124 242 58"/>
        </g>
        <g fill="#92400e" stroke="#e09f3e" stroke-width="0.9">
          <rect x="175" y="48" width="5" height="14" rx="2.5"/><rect x="192" y="40" width="5" height="15" rx="2.5"/>
          <rect x="210" y="46" width="5" height="14" rx="2.5"/><rect x="226" y="55" width="5" height="13" rx="2.5"/>
        </g>
        <!-- 3. Seerosenfeld (Stängel + schwimmende Blätter mit Einschnitt + Blüten!) -->
        <g fill="none" stroke="#15803d" stroke-width="1.8" opacity="0.85">
          <path d="M332 200 Q326 140 338 84"/><path d="M358 206 Q366 142 362 84"/>
          <path d="M388 214 Q382 146 392 84"/><path d="M416 226 Q424 152 418 84"/>
        </g>
        <g fill="#16a34a" stroke="#6ee7b7" stroke-width="1.3">
          <path d="M338 82 m-18 0 a18 6 0 1 0 36 0 a18 6 0 1 0 -36 0 M338 82 L352 79"/>
          <path d="M364 82 m-20 0 a20 6.5 0 1 0 40 0 a20 6.5 0 1 0 -40 0 M364 82 L348 80"/>
          <path d="M396 82 m-18 0 a18 6 0 1 0 36 0 a18 6 0 1 0 -36 0 M396 82 L410 80"/>
          <path d="M424 82 m-15 0 a15 5 0 1 0 30 0 a15 5 0 1 0 -30 0"/>
        </g>
        <g>
          <path d="M358 78 L362 68 L366 78 L372 72 L368 80 L356 80 L352 72 Z" fill="#fda4af" stroke="#ffe4e6" stroke-width="0.8"/>
          <path d="M398 78 L401 70 L404 78 L409 73 L406 80 L396 80 L393 73 Z" fill="#fde68a" stroke="#fff" stroke-width="0.8"/>
        </g>
        <!-- 4. Tiefe Mulde Markierung -->
        <text x="488" y="298" fill="#94a3b8" font-size="10.5" font-weight="700">Tiefe Mulde / Grund</text>`,
      hs: [
        { x: 105, y: 122, n: 'Überhängende Bäume', f: 'Karpfen, Döbel, Barsch, Rotauge',
          why: 'Herabfallende Insekten, Raupen und Samen bieten Gratis-Futter; das Blätterdach spendet Schatten und Schutz vor Greifvögeln.',
          time: 'Spätfrühling bis Frühherbst – besonders stark an sonnigen Nachmittagen.',
          m: 'Leise anschleichen! Freie Leine mit Brotflocke, feine Pose knapp über Grund oder kleiner Crankbait/Spinner dicht unter die Äste geworfen.',
          err: 'Mit schweren Schritten ans Ufer trampeln oder den Schattenwurf ignorieren – im flachen Uferwasser vertreibt ein Schatten sofort jeden Karpfen!',
          links: [{ t: 'nav', v: 'stippen', l: '🥢 Posenmontage' }, { t: 'lure', v: 'wobbler', l: '🐟 Wobbler' }, { t: 'lure', v: 'spinner', l: '🐟 Spinner' }] },
        { x: 242, y: 150, n: 'Schilfkante', f: 'Schleie, Rotauge, Brasse, Hecht',
          why: 'Schnecken, Larven und Kleinfische leben direkt an den Schilfhalmen – Friedfische ziehen die Kante wie auf Schienen entlang, Hechte lauern getarnt darin.',
          time: 'Frühjahr bis Herbst; Morgen- und Abenddämmerung sind absolute Top-Phasen.',
          m: 'Exakt ausgelotete Pose 30–50 cm vor der Kante (Made/Mais/Wurm) oder flach laufende Kunstköder parallel am Schilf entlangführen.',
          err: 'Senkrecht vom Ufer ans Schilf werfen statt parallel – beim Parallelwurf bleibt der Köder 10× länger in der heißen Zone!',
          links: [{ t: 'nav', v: 'stippen', l: '🥢 Stippen & Pose' }, { t: 'lure', v: 'chatterbait', l: '🐟 Chatterbait' }, { t: 'rig', v: 1, l: '⚙️ Shallow Rig' }] },
        { x: 376, y: 132, n: 'Seerosenfeld', f: 'Schleie, Karpfen, Hecht, Barsch',
          why: 'Schattiger Unterstand mit riesigem Nahrungsangebot (Insektenlarven an den Stängeln). Im Sommer das sicherste Versteck im ganzen Teich.',
          time: 'Mai bis September; bei strahlender Sonne tagsüber oft der einzige fängige Platz.',
          m: 'Kräftigere Schnur (0,25 mm+ Mono oder Geflecht) für sicheres Halten! Krautfreies Texas Rig, Wacky Rig, Topwater über Lücken oder Posenmontage genau an eine freie Gasse.',
          err: 'Mit Drillingen mitten ins Feld werfen oder zu feines Vorfach nutzen – ein gehakter Fisch flüchtet sofort in die zähen Stängel!',
          links: [{ t: 'rig', v: 5, l: '⚙️ Texas Rig' }, { t: 'lure', v: 'topwater', l: '🐟 Topwater / Popper' }, { t: 'rig', v: 9, l: '⚙️ Wacky Rig' }] },
        { x: 545, y: 262, n: 'Tiefe Mulde', f: 'Brasse, Karpfen, Aal, Zander',
          why: 'Nahrung sinkt durch Wind und Wasserbewegung in Vertiefungen ab; zudem ist das Wasser hier im Winter am wärmsten (ca. 4 °C) und im Hochsommer kühler.',
          time: 'Ganzjährig – unverzichtbar im Winter, bei starkem Frost und nachts auf Aal.',
          m: 'Leichter Futterkorb (20–40 g) oder Laufblei-Montage mit Tauwurm/Mais; auf Raubfisch langsames Ned Rig oder Gummifisch in Zeitlupe.',
          err: 'Zu dicke, faulige Faulschlamm-Schichten nicht bemerken – stinkt das Blei beim Einholen stark nach faulen Eiern, lieber auf den festen Muldenrand wechseln!',
          links: [{ t: 'grund', v: 0, l: '🧺 Feedern' }, { t: 'grund', v: 1, l: '⚖️ Laufblei' }, { t: 'rig', v: 6, l: '⚙️ Ned Rig' }] }
      ] },
    { s: '🏞️ Bach', view: 'Draufsicht', t: 'Bach & kleiner Fluss', sub: 'Im Fließwasser kostet Schwimmen Energie – Fische stehen fast immer im Strömungsschatten direkt neben der Futterrinne.',
      bg: `
        <rect width="760" height="330" fill="#111d17"/>
        <!-- Flussbett -->
        <path d="M0 105 Q190 40 380 135 T760 105 L760 250 Q570 290 380 235 T0 220 Z" fill="#102938" stroke="#56cfe1" stroke-width="2"/>
        <!-- 1. Tiefes Wasser am Prallhang (Gumpen) -->
        <path d="M135 80 Q215 62 292 98 Q225 128 150 116 Z" fill="#081824" opacity="0.85"/>
        <!-- 2. Flache Kiesbank am Gleithang -->
        <path d="M148 212 Q225 182 302 222 Q225 244 148 212 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.2" opacity="0.8"/>
        <g fill="#cbd5e1" opacity="0.65">
          <circle cx="195" cy="212" r="2.2"/><circle cx="212" cy="204" r="2"/><circle cx="242" cy="214" r="2.4"/><circle cx="260" cy="222" r="1.8"/>
        </g>
        <!-- 3. Rausche (Wellenlinien + Steine) -->
        <g fill="none" stroke="#7dd3fc" stroke-width="1.5" stroke-linecap="round" opacity="0.78">
          <path d="M392 162 Q404 156 416 162 T440 162 T464 162"/>
          <path d="M388 178 Q402 172 416 178 T444 178 T472 178"/>
          <path d="M396 194 Q410 188 424 194 T452 194"/>
        </g>
        <!-- 4. Totholz & große Steine + Kehrwasser -->
        <path d="M560 226 L618 164 M590 194 L622 196 M604 178 L630 166" fill="none" stroke="#92400e" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="585" cy="166" rx="13" ry="9" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/>
        <ellipse cx="628" cy="202" rx="11" ry="8" fill="#475569" stroke="#cbd5e1" stroke-width="1.2"/>
        <path d="M644 174 A14 14 0 1 1 638 196" fill="none" stroke="#56cfe1" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.75"/>
        <text x="20" y="168" fill="#56cfe1" font-size="12" font-weight="800">STRÖMUNG →</text>
        <text x="16" y="34" fill="#6ee7b7" font-size="10.5" font-weight="700">UFER / PRALLHANG</text>
        <text x="16" y="308" fill="#94a3b8" font-size="10.5" font-weight="700">UFER / GLEITHANG</text>`,
      hs: [
        { x: 215, y: 98, n: 'Prallhang & Gumpen', f: 'Bachforelle, Döbel, Barsch, Aal',
          why: 'Die Außenkurve wird von der Strömung tief ausgespült: Unterspülte Ufer, Wurzeln und ruhiges Tiefenwasser bieten perfekten Schutz für die größten Fische im Bach.',
          time: 'Frühjahr bis Herbst (Schonzeit Bachforelle beachten!); bei klarem Wasser geduckt annähern.',
          m: 'Stromaufwärts anwerfen und Spinner (Gr. 1–2), kleinen Twitchbait oder eine treibende Pose natürlich an der Kante entlangführen.',
          err: 'Direkt auf die Abbruchkante treten – Vibrationen und Schatten verscheuchen scheue Forellen auf 15 m Entfernung!',
          links: [{ t: 'lure', v: 'spinner', l: '🐟 Spinner' }, { t: 'lure', v: 'wobbler', l: '🐟 Twitchbait' }, { t: 'nav', v: 'stippen', l: '🥢 Treibende Pose' }] },
        { x: 225, y: 212, n: 'Kiesbank / Gleithang', f: 'Äsche, Döbel, Barbe, Kleinfisch',
          why: 'Auf der flachen, strömungsärmeren Innenseite erwärmt sich das Wasser schnell; zwischen dem Kies leben massenhaft Bachflohkrebse und Köcherfliegenlarven.',
          time: 'Frühjahr bis Spätsommer – abends ziehen selbst große Forellen zum Jagen aus dem Gumpen auf die flache Kiesbank!',
          m: 'Sehr feine Montage: UL-Wobbler, kleiner Spinner oder leichtes Grundblei/Pose über die Kante hinweg zur Rinne.',
          err: 'Auf Kiesbänken im Spätherbst/Winter herumwaten – genau hier liegen die empfindlichen Laichgruben von Bachforelle &amp; Lachs!',
          links: [{ t: 'lure', v: 'spinner', l: '🐟 Spinner' }, { t: 'lure', v: 'wobbler', l: '🐟 UL-Crankbait' }] },
        { x: 430, y: 176, n: 'Rausche (Sauerstoff-Tank)', f: 'Bachforelle, Äsche, Barbe, Döbel',
          why: 'Schnelles, über Steine plätscherndes Wasser reichert maximal Sauerstoff an und spült permanent Insektenlarven direkt ins dahinterliegende ruhigere Wasser.',
          time: 'Besonders stark im warmen Sommer, wenn träge Abschnitte wenig Sauerstoff haben.',
          m: 'Stromauf in die Rausche werfen und den Köder zügig mit der Strömung (etwas schneller als das Wasser!) am Auslauf vorbeiführen.',
          err: 'Zu langsam einholen – dann dreht das Spinnerblatt nicht an oder der Wobbler verhakt sich zwischen den flachen Steinen.',
          links: [{ t: 'lure', v: 'spinner', l: '🐟 Spinner' }, { t: 'lure', v: 'wobbler', l: '🐟 Wobbler' }] },
        { x: 604, y: 184, n: 'Totholz & große Steine', f: 'Kapitale Bachforelle, Döbel, Aal',
          why: 'Hinter jedem großen Stein und versunkenen Stamm entsteht ein ruhiges Kehrwasser: Der Fisch steht dort fast kraftlos, während die Nahrung links und rechts an ihm vorbeitreibt.',
          time: 'Ganzjährig der zuverlässigste Standplatz für erfahrene Standfische.',
          m: 'Köder immer 2–3 m <em>oberhalb</em> des Hindernisses einwerfen und exakt in die Kehrströmung hineintreiben lassen.',
          err: 'Bei Hängern blind abreißen – besser Einzelhaken (ohne Widerhaken!) nutzen, das schont sowohl kleine Forellen als auch deine Köderbox.',
          links: [{ t: 'lure', v: 'wobbler', l: '🐟 Twitchbait' }, { t: 'lure', v: 'gummi', l: '🐟 Kleiner Gummi' }, { t: 'grund', v: 1, l: '⚖️ Laufblei' }] }
      ] },
    { s: '🏔️ See', view: 'Querschnitt', t: 'Natursee & Baggersee', sub: 'Große Seen wirken oft endlos – doch fast das gesamte Leben spielt sich an Krautbänken, Abbruchkanten und Unterwasserbergen ab.',
      bg: `
        <rect x="0" y="75" width="760" height="255" fill="#0d2230"/>
        <line x1="0" y1="75" x2="760" y2="75" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M0 70 L32 108 L152 134 L235 215 L340 222 L425 145 L512 226 L658 295 L760 304 L760 330 L0 330 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
        <!-- Krautbank links -->
        <g fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round" opacity="0.82">
          <path d="M68 116 Q62 96 70 84"/><path d="M84 120 Q90 98 82 86"/><path d="M102 124 Q96 102 105 88"/>
          <path d="M122 128 Q128 106 120 92"/><path d="M138 131 Q134 110 142 98"/>
        </g>
        <!-- Steine/Muscheln am Barschberg -->
        <g fill="#475569" stroke="#94a3b8" stroke-width="1">
          <ellipse cx="408" cy="158" rx="8" ry="4"/><ellipse cx="434" cy="152" rx="9" ry="4.5"/><ellipse cx="452" cy="166" rx="7" ry="3.5"/>
        </g>
        <text x="640" y="64" fill="#56cfe1" font-size="10.5" font-weight="800">WASSERFLÄCHE</text>
        <text x="386" y="130" fill="#94a3b8" font-size="10.5" font-weight="700">Unterwasserberg</text>`,
      hs: [
        { x: 112, y: 118, n: 'Flache Krautbank', f: 'Hecht, Barsch, Schleie, Rotfeder',
          why: 'Brutstube für Millionen Jungfische, Insekten und Krebse. Im Frühjahr das wärmste Wasser, im Sommer das perfekte Jagdrevier für Hechte.',
          time: 'April bis Oktober; in der Dämmerung oft extrem aktiv direkt über den Krautspitzen.',
          m: 'Flach über das Kraut fischen mit Shallow Rig, Jerkbait, Chatterbait, Topwater oder krautfreiem Texas Rig.',
          err: 'Mit normalen schweren Jigköpfen durchs Kraut pflügen – nach jedem Wurf hängt ein Krautbüschel am Haken.',
          links: [{ t: 'rig', v: 1, l: '⚙️ Shallow Rig' }, { t: 'lure', v: 'chatterbait', l: '🐟 Chatterbait' }, { t: 'lure', v: 'jerkbait', l: '🐟 Jerkbait' }, { t: 'rig', v: 5, l: '⚙️ Texas Rig' }] },
        { x: 215, y: 184, n: 'Erste Abbruchkante', f: 'Barsch, Zander, Hecht, Brasse',
          why: 'Die „Autobahn“ jedes Sees: Hier fällt das flache Ufer steil ins Tiefe ab. Räuber patrouillieren exakt an der oberen und unteren Kante entlang.',
          time: 'Ganzjährig Top-Spot! Im Sommer knapp oberhalb der Sprungschicht, im Herbst in voller Breite.',
          m: 'Vom Ufer: Köder die Kante hinunterfaulenzen (nicht blind hochrutschen lassen!). Vom Boot: parallel zur Kante werfen oder mit Dropshot/Jig driften.',
          err: 'Den Köder zu leicht wählen – wenn er die steile Kante nicht sauber herunterkommt, fliegst du 3 m über den Zandern hinweg!',
          links: [{ t: 'rig', v: 0, l: '⚙️ Jig-Rig' }, { t: 'rig', v: 2, l: '⚙️ Dropshot' }, { t: 'rig', v: 7, l: '⚙️ Cheburashka' }] },
        { x: 425, y: 152, n: 'Unterwasserberg (Barschberg)', f: 'Flussbarsch, Zander, Großhecht',
          why: 'Eine flache Erhebung mitten im tiefen See wirkt wie eine Oase: Kleinfische sammeln sich auf dem Plateau, Räuber drängen sie an den steilen Flanken zusammen.',
          time: 'Juni bis November – besonders stark, wenn Wind eine leichte Strömung über den Berg schiebt.',
          m: 'Vom Boot/Kajak an der windzugewandten Seite ankern/driften und rundherum mit Jigspinner, Carolina Rig, Ned Rig oder Jig abfischen.',
          err: 'Mit dem Boot direkt mitten auf die Bergkuppe fahren und dort laut den Anker werfen – immer mit 15–25 m Abstand daneben bleiben!',
          links: [{ t: 'lure', v: 'jigspinner', l: '🐟 Jigspinner' }, { t: 'rig', v: 4, l: '⚙️ Carolina Rig' }, { t: 'rig', v: 6, l: '⚙️ Ned Rig' }] },
        { x: 675, y: 286, n: 'Tiefes Becken (Winter-Loch)', f: 'Zander, Großbarsch, Brasse, Maräne',
          why: 'Im Winter sammelt sich am tiefsten Grund das ca. 4 °C warme Wasser – ganze Fischschwärme überwintern dort eng beieinander.',
          time: 'Spätherbst bis Ende Winter (im Hochsommer in nährstoffreichen Seen oft sauerstoffarm unter der Sprungschicht!).',
          m: 'Zeitlupen-Führung direkt am Grund: Dropshot auf der Stelle, schweres Ned Rig oder sehr langsames Faulenzen.',
          err: 'Aus extremen Tiefen (&gt; 12–15 m) unüberlegt auf untermaßige Zander/Barsche angeln – Gefahr von Barotrauma beim Hochkurbeln!',
          links: [{ t: 'rig', v: 2, l: '⚙️ Dropshot' }, { t: 'rig', v: 0, l: '⚙️ Jig-Rig' }, { t: 'rig', v: 6, l: '⚙️ Ned Rig' }] }
      ] },
    { s: '🌊 Großer Fluss', view: 'Draufsicht', t: 'Großer Fluss (Elbe, Rhein, Oder – Buhnenfelder)', sub: 'Buhnen brechen den harten Hauptstrom und schaffen auf engstem Raum Strömungskanten, ruhige Kessel und fischreiche Steinpackungen.',
      bg: `
        <!-- Wasserfläche -->
        <rect x="0" y="24" width="760" height="256" fill="#102938"/>
        <rect x="0" y="24" width="760" height="134" fill="#0d2332"/>
        <!-- Gegenüberliegende Flussbegrenzung oben -->
        <rect x="0" y="0" width="760" height="26" fill="#182722"/>
        <line x1="0" y1="26" x2="760" y2="26" stroke="#475569" stroke-width="1.5"/>
        <!-- Echtes Flussufer unten mit klarer Steinpackung! -->
        <rect x="0" y="280" width="760" height="50" fill="#1a2621"/>
        <rect x="0" y="264" width="760" height="22" fill="#334155" stroke="#64748b" stroke-width="1.4"/>
        <!-- Steine entlang der gesamten Ufer-Steinpackung -->
        <g fill="#475569" stroke="#94a3b8" stroke-width="1">
          <polygon points="10,282 22,268 42,270 46,283"/><polygon points="48,283 58,267 82,269 88,283"/>
          <polygon points="92,283 106,267 132,268 138,283"/><polygon points="142,283 154,269 178,268 184,283"/>
          <polygon points="258,283 272,268 298,269 306,283"/><polygon points="310,283 324,267 352,269 358,283"/>
          <polygon points="362,283 376,268 404,269 412,283"/><polygon points="416,283 432,267 458,269 466,283"/>
          <polygon points="470,283 480,269 494,268 498,283"/><polygon points="568,283 582,268 610,269 616,283"/>
          <polygon points="620,283 636,267 664,269 672,283"/><polygon points="676,283 692,268 722,269 730,283"/>
        </g>
        <!-- Zwei Stein-Buhnen, sauber ans Ufer angebunden -->
        <path d="M180 280 L200 152 L236 152 L256 280 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.6"/>
        <path d="M490 280 L510 152 L546 152 L566 280 Z" fill="#334155" stroke="#94a3b8" stroke-width="1.6"/>
        <g stroke="#64748b" stroke-width="1.2" opacity="0.8">
          <line x1="196" y1="186" x2="240" y2="186"/><line x1="191" y1="216" x2="245" y2="216"/><line x1="186" y1="246" x2="250" y2="246"/>
          <line x1="506" y1="186" x2="550" y2="186"/><line x1="501" y1="216" x2="555" y2="216"/><line x1="496" y1="246" x2="560" y2="246"/>
        </g>
        <!-- Strömungskante + Kehrströmung im Buhnenkessel -->
        <line x1="0" y1="158" x2="760" y2="158" stroke="#56cfe1" stroke-width="2" stroke-dasharray="7 5"/>
        <path d="M312 222 A48 26 0 1 1 398 242" fill="none" stroke="#56cfe1" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.65"/>
        <text x="20" y="92" fill="#56cfe1" font-size="12" font-weight="800">HAUPTSTROM →</text>
        <text x="590" y="92" fill="#56cfe1" font-size="11" font-weight="700" opacity="0.75">→ → →</text>
        <text x="292" y="310" fill="#cbd5e1" font-size="11" font-weight="800">UFER / STEINPACKUNG</text>`,
      hs: [
        { x: 218, y: 154, n: 'Buhnenkopf (Prall- & Drehzone)', f: 'Zander, Rapfen, Wels, Barbe',
          why: 'Hier prallt der Hauptstrom auf die Steine und teilt sich: Maximale Sauerstoffzufuhr und orientierungslose Beutefische im Wirbel.',
          time: 'Frühjahr bis Spätherbst – Rapfen oft voll am Tag, Zander &amp; Wels ab Dämmerung.',
          m: 'Zander mit 14–24 g Jig schräg stromauf werfen und an der Kante abklopfen; auf raubende Rapfen schnelle Topwater-Köder oder Jigspinner.',
          err: 'Auf glitschigen, moosigen Buhnensteinen zu weit vorklettern oder den Sog/Wellenschlag vorbeifahrender Frachtschiffe unterschätzen!',
          links: [{ t: 'rig', v: 0, l: '⚙️ Jig-Rig' }, { t: 'lure', v: 'topwater', l: '🐟 Topwater / Popper' }, { t: 'lure', v: 'jigspinner', l: '🐟 Jigspinner' }] },
        { x: 375, y: 158, n: 'Strömungskante', f: 'Zander, Rapfen, Barsch, Barbe',
          why: 'Die sichtbare Trennlinie zwischen schnellem Hauptstrom und langsamer Kehrströmung im Buhnenfeld: Räuber liegen im ruhigen Wasser und schnappen Beute aus der Kante.',
          time: 'Ganzjährig einer der besten Raubfisch-Spots im Strom.',
          m: 'Schlanke Gummis (10–13 cm, 14–24 g Jig) oder schlanke Wobbler sauber an der Kante entlangführen; beim Grundansitz schweres Sargblei direkt auf den Kantenrand.',
          err: 'Zu dickbauchige Gummifische nehmen – sie bieten dem Strom zu viel Angriffsfläche und treiben sofort unkontrolliert ab.',
          links: [{ t: 'lure', v: 'gummi', l: '🐟 Gummifisch' }, { t: 'rig', v: 0, l: '⚙️ Jig-Rig' }, { t: 'grund', v: 0, l: '🧺 Heavy Feedern' }] },
        { x: 375, y: 222, n: 'Buhnenkessel (Kehrströmung)', f: 'Brasse, Barsch, Hecht, Zander, Aland',
          why: 'Die sanfte Kreisströmung sammelt Nahrung und bietet Friedfischen wie Räubern Erholung vom Hauptstrom – oft mit einer ausgespülten tiefen Rinne in der Mitte.',
          time: 'Ganzjährig – bei Hochwasser und im Winter ziehen fast alle Fische in die ruhigen Kessel!',
          m: 'Feederkorb (40–80 g) an den Rand der Kehrströmung; für Barsche &amp; Zander perfekt mit Free Rig, Dropshot oder leichtem Jig (7–12 g).',
          err: 'Immer nur ins Zentrum werfen – oft stehen die besten Barsche und Hechte flach im ruhigen Innenwinkel zwischen zwei Buhnen.',
          links: [{ t: 'grund', v: 0, l: '🧺 Feedern' }, { t: 'rig', v: 3, l: '⚙️ Free Rig' }, { t: 'rig', v: 2, l: '⚙️ Dropshot' }] },
        { x: 112, y: 272, n: 'Steinpackung (Nacht-Hotspot)', f: 'Zander, Aal, Wels, Grundel',
          why: 'Zwischen den Steinen wimmelt es von Grundeln, Krebsen und Jungfischen. Sobald es dunkel wird, kommen Zander und Aale bis auf 1 m ans Ufer!',
          time: 'Dämmerung &amp; Nacht (Mai bis November) – oft knallen die Bisse 30 Min. nach Sonnenuntergang.',
          m: 'Flachlaufende, schlanke Wobbler (0,5–1,2 m Tiefe) extrem langsam parallel zur Steinpackung einleiern; für Aal robuste Laufblei-Montage mit Tauwurm/Grundel.',
          err: 'Mit Kopflampe ständig aufs Uferwasser leuchten – grelles Licht vertreibt flach stehende Zander sofort! Immer abriebfestes 0,32–0,35 mm FC vorschalten.',
          links: [{ t: 'lure', v: 'wobbler', l: '🐟 Flach-Wobbler' }, { t: 'grund', v: 1, l: '⚖️ Laufblei' }] }
      ] },
    { s: '🚢 Kanal & Hafen', view: 'Draufsicht', t: 'Schifffahrtskanal & Hafen (MLK, DEK, Häfen)', sub: 'Kanäle sehen auf den ersten Blick eintönig aus – genau deshalb ballen sich die Fische an jedem noch so kleinen Strukturwechsel extrem stark!',
      bg: `
        <!-- Kanal-Hauptwasser & Hafenbecken (Draufsicht) -->
        <rect x="0" y="0" width="760" height="330" fill="#0c202e"/>
        <!-- Obere Uferbefestigung: Spundwand links + Hafenbecken rechts -->
        <path d="M0 0 L760 0 L760 66 L590 66 L565 138 L420 138 L395 66 L0 66 Z" fill="#182733" stroke="#64748b" stroke-width="2"/>
        <!-- Spundwand-Spundbohlen (Zickzack-Linie oben links) -->
        <path d="M0 66 L22 66 L26 73 L42 73 L46 66 L68 66 L72 73 L88 73 L92 66 L114 66 L118 73 L134 73 L138 66 L160 66 L164 73 L180 73 L184 66 L206 66 L210 73 L226 73 L230 66 L252 66 L256 73 L272 73 L276 66 L298 66 L302 73 L318 73 L322 66 L344 66 L348 73 L364 73 L368 66 L395 66" fill="none" stroke="#94a3b8" stroke-width="2.4"/>
        <text x="16" y="42" fill="#e09f3e" font-size="11" font-weight="800">SPUNDWAND (STEIL &amp; TIEF)</text>
        <!-- Hafeneinfahrt / Wendebecken oben Mitte-Rechts -->
        <path d="M402 66 L425 134 L560 134 L583 66" fill="#091a26" stroke="#56cfe1" stroke-width="1.5" stroke-dasharray="5 3"/>
        <text x="492" y="102" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">HAFEN / WENDEBECKEN</text>
        <text x="492" y="117" text-anchor="middle" fill="#94a3b8" font-size="9.5">(Ruhezone &amp; Winterquartier)</text>
        <!-- Unteres Ufer: Steinpackung + Fußkante -->
        <path d="M0 264 L760 264 L760 330 L0 330 Z" fill="#172733" stroke="#64748b" stroke-width="2"/>
        <g fill="#334155" stroke="#64748b" stroke-width="1">
          <ellipse cx="42" cy="272" rx="18" ry="6"/><ellipse cx="86" cy="274" rx="20" ry="7"/><ellipse cx="136" cy="271" rx="19" ry="6"/>
          <ellipse cx="188" cy="274" rx="21" ry="7"/><ellipse cx="242" cy="272" rx="18" ry="6"/><ellipse cx="294" cy="274" rx="22" ry="7"/>
          <ellipse cx="348" cy="272" rx="19" ry="6"/><ellipse cx="404" cy="274" rx="21" ry="7"/><ellipse cx="458" cy="272" rx="18" ry="6"/>
          <ellipse cx="514" cy="274" rx="20" ry="7"/><ellipse cx="568" cy="272" rx="19" ry="6"/><ellipse cx="622" cy="274" rx="21" ry="7"/>
          <ellipse cx="680" cy="272" rx="22" ry="6"/><ellipse cx="732" cy="274" rx="18" ry="7"/>
        </g>
        <!-- Fußkante (Übergang Steinpackung -> Fahrrinne) -->
        <line x1="0" y1="242" x2="760" y2="242" stroke="#56cfe1" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.75"/>
        <text x="16" y="308" fill="#cbd5e1" font-size="11" font-weight="800">STEINPACKUNG (SCHRÄG) + FUSSKANTE (2–4 m)</text>
        <!-- Fahrrinne / Schiffsverkehr-Pfeile -->
        <line x1="0" y1="168" x2="760" y2="168" stroke="#56cfe1" stroke-width="1.2" stroke-dasharray="10 8" opacity="0.35"/>
        <path d="M90 194 L210 194 M200 189 L210 194 L200 199" fill="none" stroke="#56cfe1" stroke-width="1.6" opacity="0.5"/>
        <text x="150" y="186" text-anchor="middle" fill="#7dd3fc" font-size="10" opacity="0.75">Schiffs-Sog &amp; Kehrströmung</text>
        <!-- Brücke rechts mit Pfeilern -->
        <rect x="615" y="0" width="76" height="330" fill="#0f172a" fill-opacity="0.45" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <rect x="633" y="64" width="40" height="22" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1.6"/>
        <rect x="633" y="242" width="40" height="22" rx="4" fill="#475569" stroke="#cbd5e1" stroke-width="1.6"/>
        <text x="653" y="156" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="800">BRÜCKE</text>
        <text x="653" y="170" text-anchor="middle" fill="#94a3b8" font-size="9.5">(Schatten &amp; Pfeiler)</text>`,
      hs: [
        { x: 175, y: 88, n: 'Spundwand (direkt an der Wand)', f: 'Barsch, Zander, Aal, Rotauge',
          why: 'Muschelbänke, Algen und Krebse wachsen direkt am Stahl – die senkrechte Wand spendet Schatten und bietet Zander &amp; Barsch eine ideale Deckung.',
          time: 'Ganzjährig! Besonders stark bei Sonne (Schattenseite wählen!) und im Winter.',
          m: 'Nicht weit rauswerfen: Dropshot Rig oder leichter Jig (5–10 g) direkt 20–50 cm vor der Wand ablassen und im Gehen langsam abklopfen („Spundwand-Schleifen“).',
          err: 'Sinnlos in die Mitte der leeren Fahrrinne werfen – 80 % der Kanal-Barsche und -Zander stehen auf den ersten 2 Metern an der Wand!',
          links: [{ t: 'rig', v: 2, l: '⚙️ Dropshot' }, { t: 'rig', v: 8, l: '⚙️ Jika Rig' }, { t: 'rig', v: 6, l: '⚙️ Ned Rig' }] },
        { x: 245, y: 244, n: 'Steinpackung & Fußkante', f: 'Zander, Barsch, Aal, Grundel',
          why: 'Am Fuß der schrägen Ufersteine (2–4 m vom Ufer) bildet sich eine Kante zur Fahrrinne. Schiffssog spült dort ständig Nahrung frei – Zander warten exakt an dieser Linie!',
          time: 'Morgens, abends &amp; nachts; und genau 2–5 Minuten NACH einem vorbeifahrenden Frachtschiff (aufgewirbeltes Futter!).',
          m: 'Tagsüber Jig/Chebu/Carolina Rig sauber die Fußkante entlangführen; nachts flachlaufenden Wobbler über die oberen Steine leiern.',
          err: 'Während ein großes Schiff direkt vorbeifährt auswerfen – starker Sog und plötzlicher Wasserabfall ziehen Schnur &amp; Blei sofort in die Steine!',
          links: [{ t: 'rig', v: 4, l: '⚙️ Carolina Rig' }, { t: 'rig', v: 7, l: '⚙️ Cheburashka' }, { t: 'lure', v: 'wobbler', l: '🐟 Wobbler' }] },
        { x: 492, y: 112, n: 'Hafeneinfahrt & Wendebecken', f: 'Zander, Großbarsch, Hecht, Weißfisch',
          why: 'Strömungsberuhigte Zone neben der Fahrrinne: Kleinfischschwärme suchen Schutz vor Schiffs-Turbulenzen – im Winter versammeln sich hier ganze Bestände!',
          time: 'Herbst bis Frühjahr der absolute Top-Magnet im gesamten Kanalsystem.',
          m: 'Die Kante an der Einfahrt systematisch mit Dropshot, Free Rig, Jig oder Feederkorb absuchen; im Winter extrem langsam führen.',
          err: 'Hafen- &amp; Betretungsverbote missachten – in vielen Industriehäfen gilt striktes Angelverbot, immer Schilder und Erlaubnisschein prüfen!',
          links: [{ t: 'rig', v: 3, l: '⚙️ Free Rig' }, { t: 'rig', v: 2, l: '⚙️ Dropshot' }, { t: 'grund', v: 0, l: '🧺 Feedern' }] },
        { x: 653, y: 214, n: 'Brückenpfeiler & Engstelle', f: 'Barsch, Zander, Rapfen, Döbel',
          why: 'Schatten an hellen Tagen, verengter Querschnitt (leicht verstärkte Strömung) und harte Pfeilerkanten: Jede Kanalbrücke ist ein natürlicher Sammelpunkt.',
          time: 'Ganzjährig; mittags im Sommer unschlagbar durch den kühlen Schatten.',
          m: 'Schattenkante und Pfeilerfuß fächerförmig mit Jig, Jika Rig, Twitchbait oder Spinner abwerfen.',
          err: 'Beim Wurf nach oben die niedrige Brückendecke vergessen – teurer Rutenbruch droht beim Überkopfwurf! Immer flachen Seitenwurf nutzen.',
          links: [{ t: 'rig', v: 8, l: '⚙️ Jika Rig' }, { t: 'lure', v: 'gummi', l: '🐟 Gummifisch' }, { t: 'lure', v: 'wobbler', l: '🐟 Twitchbait' }] }
      ] },
    { s: '🐚 Ost- & Nordsee', view: 'Querschnitt', t: 'Ostsee- & Nordseeküste (Strand & Waten)', sub: 'Rinnen, Sandbänke und Leopardengrund (Steine + Tang + Sand) bestimmen, wo Meerforelle, Plattfisch, Hornhecht und Wolfsbarsch ziehen.',
      bg: `
        <rect x="0" y="80" width="760" height="250" fill="#0d2230"/>
        <line x1="0" y1="80" x2="760" y2="80" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M0 54 L90 120 L180 146 Q240 122 292 152 Q360 206 442 186 Q522 164 600 150 L760 276 L760 330 L0 330 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
        <!-- Leopardengrund: dunkle Steine + Tangbüschel -->
        <g fill="#475569" stroke="#94a3b8" stroke-width="1.2">
          <ellipse cx="368" cy="190" rx="12" ry="6"/><ellipse cx="404" cy="192" rx="14" ry="7"/><ellipse cx="440" cy="184" rx="11" ry="6"/>
        </g>
        <g fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" opacity="0.85">
          <path d="M364 185 Q358 164 366 154"/><path d="M398 186 Q406 164 398 152"/><path d="M438 179 Q446 160 436 148"/>
        </g>
        <text x="10" y="44" fill="#cbd5e1" font-size="10.5" font-weight="700">STRAND</text>
        <text x="640" y="70" fill="#56cfe1" font-size="10.5" font-weight="800">WASSERFLÄCHE</text>`,
      hs: [
        { x: 125, y: 126, n: 'Erste Rinne (direkt am Ufer)', f: 'Meerforelle, Flunder, Wolfsbarsch',
          why: 'Die brechende Welle spült Krebse, Garnelen und Würmer in die erste Vertiefung direkt am Strand. Meerforellen patrouillieren oft knietief nur 5–10 m vom Ufer!',
          time: 'März–Mai &amp; Okt.–Dez. (Meerforelle); Dämmerung &amp; leichter auflandiger Wind sind top.',
          m: 'Vor dem Einwaten IMMER vom trockenen Strand fächerförmig die erste Rinne abwerfen! Leichtes Küstenspinnen (14–18 g) oder kurzer Buttlöffel.',
          err: 'Ohne einen Wurf sofort bis zur Hüfte ins Wasser stapfen und genau mitten auf dem Standplatz der Fische stehen!',
          links: [{ t: 'sea', v: 0, l: '🌊 Küstenspinnen' }, { t: 'lure', v: 'kuestenblinker', l: '🐟 Durchlaufblinker' }] },
        { x: 245, y: 136, n: 'Erste Sandbank', f: 'Meerforelle, Hornhecht, Scholle, Flunder',
          why: 'Am flachen Übergang brechen Wellen, das Wasser erwärmt sich im Frühjahr schnell und Plattfische nutzen die Kanten als Futterstraße.',
          time: 'Frühjahr (Meerforelle, ab Mai Hornhecht); abends/nachts top fürs Brandungsangeln.',
          m: 'Mit Durchlaufblinker (14–20 g) zügig über die Bank führen und Spinnstopps hinter der Kante setzen; auf Plattfisch Buttlöffel langsam über den Sand schleifen.',
          err: 'An der Nordsee bei auflaufender Flut zu lange auf vorgelagerten Sandbänken stehen – der Rückweg über die erste Rinne wird rasend schnell zu tief!',
          links: [{ t: 'sea', v: 0, l: '🌊 Küstenspinnen' }, { t: 'sea', v: 1, l: '🏖️ Brandung & Buttlöffel' }, { t: 'lure', v: 'buttloeffel', l: '🐟 Buttlöffel' }] },
        { x: 404, y: 180, n: 'Leopardengrund (Steine + Tang + Sand)', f: 'Meerforelle, Hornhecht, Makrele, Wolfsbarsch',
          why: 'Das absolute Traumrevier an der Ostsee: Dunkle Steine und Blasentang speichern Wärme und beherbergen Millionen Tangläufer, Garnelen und Sandaale.',
          time: 'Ganzjährig (v. a. Frühjahr &amp; Herbst; Schonzeiten für gefärbte Fische &amp; Mündungsschutzzonen beachten!).',
          m: 'Durchlaufblinker (14–24 g) oder Küstenwobbler mit regelmäßigen Spinnstopps über den hell-dunklen Wechsel führen – Einzelhaken spart Tang-Hänger!',
          err: 'Bei spiegelglatter See und eiskaltem Ostwind stundenlang an derselben Stelle bleiben – lieber Strecke machen und dunklen Grund mit Bewegung suchen.',
          links: [{ t: 'sea', v: 0, l: '🌊 Küstenspinnen' }, { t: 'lure', v: 'kuestenblinker', l: '🐟 Durchlaufblinker' }, { t: 'lure', v: 'blinker', l: '🐟 Blinker' }] },
        { x: 585, y: 150, n: 'Zweite Sandbank & Außenriff', f: 'Meerforelle, Makrele, Scholle, Steinbutt',
          why: 'Bei ruhigem, klarem Wetter oder starker Sonneneinstrahlung ziehen Fische ins tiefere Wasser hinter der ersten Bank; abends kommen sie wieder dichter.',
          time: 'Sommer (Makrele/Hornhecht), Herbst/Winter bei auflandiger Brandung (Plattfisch).',
          m: 'Schlanke Weitwurf-Blinker (20–28 g) gegen den Wind, oder Brandungsrute (120–180 g Krallenblei) mit Wattwurm bis hinter die zweite Bank.',
          err: 'An der Ostsee gezielt auf Dorsch fischen – EU-Fangverbot beachten (Zufallsfänge sofort schonend zurücksetzen)!',
          links: [{ t: 'sea', v: 1, l: '🏖️ Brandung & Buttlöffel' }, { t: 'lure', v: 'kuestenblinker', l: '🐟 Küstenblinker' }] }
      ] },
    { s: '🏔️ Fjord & Schären', view: 'Querschnitt', t: 'Fjord, Schären & Nordmeer (NO & SE)', sub: 'Von knietiefen schwedischen Brackwasser-Schären bis zu 150 m tiefen norwegischen Fjordgräben – Echolot, Seekarte und Tide sind hier dein Schlüssel.',
      bg: `
        <rect x="0" y="75" width="760" height="255" fill="#0b1f2e"/>
        <line x1="0" y1="75" x2="760" y2="75" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M0 46 L86 110 L186 120 L256 226 L345 236 L425 142 L515 216 L630 226 L700 305 L760 312 L760 330 L0 330 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
        <!-- Schilf/Tang in der Schärenbucht -->
        <g fill="none" stroke="#34d399" stroke-width="2" stroke-linecap="round" opacity="0.8">
          <path d="M104 112 Q100 94 106 84"/><path d="M126 115 Q132 96 126 86"/><path d="M150 118 Q146 98 152 88"/>
        </g>
        <!-- Tiefenlinien zur Orientierung -->
        <g stroke="#56cfe1" stroke-width="0.8" stroke-dasharray="3 5" opacity="0.35">
          <line x1="256" y1="216" x2="760" y2="216"/><line x1="650" y1="296" x2="760" y2="296"/>
        </g>
        <text x="640" y="64" fill="#56cfe1" font-size="10.5" font-weight="800">WASSERFLÄCHE</text>
        <text x="530" y="208" fill="#94a3b8" font-size="10" font-weight="700">20–50 m</text>
        <text x="712" y="290" fill="#94a3b8" font-size="10" font-weight="700">100 m+</text>`,
      hs: [
        { x: 125, y: 112, n: 'Schärenbucht (SE / Brackwasser)', f: 'Hecht, Barsch, Meerforelle',
          why: 'Windgeschützte, flache Buchten mit Schilf und Blasentang erwärmen sich im Frühjahr rasant und sind in Schweden legendäre Großhecht-Reviere.',
          time: 'April–Juni &amp; Sept.–Nov.; auflandiger Wind in die Bucht ist ein Garant für Aktivität.',
          m: 'Shallow Rig, Jerkbaits, Chatterbaits und große Gummifische (16–23 cm) vom Boot oder Kajak parallel zur Schilf- &amp; Felskante.',
          err: 'Lokale Schutzgebiete (Laichzonen im Frühjahr) übersehen – in vielen Schärenbereichen gilt bis 31. Mai Betretungs-/Angelverbot!',
          links: [{ t: 'rig', v: 1, l: '⚙️ Shallow Rig' }, { t: 'lure', v: 'jerkbait', l: '🐟 Jerkbait' }, { t: 'nav', v: 'boot-methoden', l: '⚓ Boot-Methoden' }] },
        { x: 235, y: 178, n: 'Steile Felswand (5–25 m)', f: 'Pollack, Küstendorsch, Makrele',
          why: 'Direkt an abfallenden Granitwänden wachsen Tangwälder voller Krebse und Kleinfische – das klassische Revier kampfstarker Pollacks.',
          time: 'Mai bis Oktober – besonders stark bei auflaufendem Wasser (2 Std. vor Hochwasser).',
          m: 'Vom Boot/Kajak oder vom Ufer: Schlanke Sandaal-Gummis (25–60 g) in Naturfarben dicht an die Wand werfen, kurz abzählen und gleichmäßig einleiern.',
          err: 'Bremse zu hart zugedreht! Ein großer Pollack schießt beim Biss sofort senkrecht zurück in den Tang – und vergiss nicht das neue 45-cm-Mindestmaß (ab 2027)!',
          links: [{ t: 'sea', v: 3, l: '🐟 Meeres-Gummi & Sandaal' }, { t: 'sea', v: 0, l: '🪨 Küstenspinnen' }, { t: 'lure', v: 'meeresgummi', l: '🐟 Sandaal-Gummi' }] },
        { x: 425, y: 146, n: 'Unterwasserberg / Skalle (15–50 m)', f: 'Köhler (Seelachs), Dorsch, Pollack',
          why: 'Die Tidenströmung bricht sich am Unterwasserberg und drückt nährstoffreiches Wasser + Kleinfischschwärme nach oben – ein absoluter Räuber-Magnet im Fjord!',
          time: 'Immer 2 Std. vor bis 2 Std. nach dem Tidenwechsel (laufendes Wasser!).',
          m: 'Dorsch grundnah pilken (60–150 g); für Großköhler Speedpilker bis 40–70 m ablassen und extrem schnell gerade hochkurbeln!',
          err: 'Bei starkem Seegang über flachen Untiefen driften – über flachen Bergen bauen sich Wellen viel steiler auf als daneben!',
          links: [{ t: 'sea', v: 2, l: '⚓ Pilken & Speedpilken' }, { t: 'lure', v: 'pilker', l: '🐟 Pilker & Speedpilker' }] },
        { x: 580, y: 218, n: 'Sandplateau (20–50 m)', f: 'Heilbutt, Großdorsch, Scholle, Kliesche',
          why: 'Sandige, leicht durchströmte Plateaus und Rinnen zwischen Inseln sind das typische Jagd- und Ruhegebiet des Heilbutts.',
          time: 'Frühsommer bis Herbst bei guter Drift (0,5–1,5 kn) über Sand- und Kiesgrund.',
          m: 'Große Meeres-Gummifische (16–23 cm, 100–300 g) langsam im „Fahrstuhl“ vom Grund 10–15 m hochleiern – kaum rucken!',
          err: 'Beim ersten Zupfer panisch anschlagen oder ohne Heilbutt-Schonmaß-Wissen (84–200 cm!) fischen.',
          links: [{ t: 'sea', v: 3, l: '🐟 Meeres-Gummi & Sandaal' }, { t: 'lure', v: 'meeresgummi', l: '🐟 Groß-Gummifisch' }] },
        { x: 705, y: 300, n: 'Tiefer Fjordgraben (80–200 m+)', f: 'Leng, Lumb, Seehecht, Rotbarsch',
          why: 'Kaltes, dunkles Tiefenwasser über steilen Steinkanten und Rinnen – Heimat uriger Tiefsee-Räuber, die stark über Geruch jagen.',
          time: 'Bei mäßiger Drift (sonst trägt selbst 500 g Blei nicht sauber zum Grund).',
          m: 'Kräftige Naturköder-Montage (0,80–1,00 mm Mono, Leuchtschlauch, 200–600 g Blei an Sollbruchstelle) mit frischem Makrelen- oder Köhlerfetzen.',
          err: 'Mit zu kleinen Haken in 120 m Tiefe angeln – Fische aus dieser Tiefe überleben ein Zurücksetzen wegen Barotrauma nicht! Große Haken (8/0–10/0) selektieren maßige Fische.',
          links: [{ t: 'sea', v: 4, l: '🪝 Tiefsee-Naturköder' }, { t: 'lure', v: 'buttloeffel', l: '🐟 Naturköder-System' }, { t: 'lure', v: 'paternoster', l: '🐟 Köfi-Paternoster' }] }
      ] }
  ];

      window.AGP_DATA.seasonsData = [
        {
          tab: '🌸 Frühjahr (6–15 °C)',
          title: 'Frühjahr: Warmwasser-Suche im Flachen',
          where: 'Flache, windgeschützte <strong>Nord- und Ostbuchten</strong> (dort knallt die Sonne am längsten drauf!), flache Schilfkanten, Krautansätze und flache Kanaleinfahrten. Nach dem Winter zählt jedes Grad Wärme!',
          tactic: '<strong>Friedfisch:</strong> Feine Pose oder leichter Futterkorb mit wenig, aber würzigem Futter.<br/><strong>Raubfisch:</strong> Nach den Schonzeiten (!) mittelgroße, ruhige Köder flach präsentieren – Hechte stehen nach dem Laichen hungrig im Flachen.',
          tip: 'Unbedingt <strong>Schonzeiten (Hecht, Zander, Bachforelle)</strong> und Laichschonbezirke prüfen! An kühlen Frühlingstagen sind die Mittags- und Nachmittagsstunden deutlich besser als eisige Morgenstunden.',
          svg: `
  <rect x="0" y="42" width="680" height="178" fill="#0b2230"/>
  <line x1="0" y1="42" x2="680" y2="42" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- Warme Flachwasserbucht links (Sonne wärmt schnell auf!) -->
  <path d="M0 42 L265 42 L265 112 Q180 105 90 95 L0 80 Z" fill="#e09f3e" opacity="0.28"/>
  <!-- Seegrund -->
  <path d="M0 78 Q120 96 240 112 Q340 165 440 198 L680 198 L680 220 L0 220 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
  <!-- Sonne links oben -->
  <circle cx="88" cy="20" r="11" fill="#facc15" opacity="0.9"/>
  <g stroke="#facc15" stroke-width="1.5" opacity="0.7">
    <line x1="88" y1="33" x2="88" y2="56"/><line x1="102" y1="28" x2="128" y2="52"/><line x1="110" y1="22" x2="152" y2="46"/>
  </g>
  <!-- Kraut / Schilf im Flachen -->
  <g stroke="#34d399" stroke-width="2" opacity="0.8">
    <path d="M46 84 L44 50 M56 86 L58 48 M68 88 L66 54"/>
    <path d="M178 104 Q182 86 176 72 M192 106 Q198 88 194 74"/>
  </g>
  <!-- Fisch-Zone Markierung -->
  <ellipse cx="165" cy="76" rx="76" ry="18" fill="none" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>
  <g font-size="11" font-weight="700">
    <text x="165" y="79" text-anchor="middle" fill="#6ee7b7">HOTSPOT: Flache Nord-/Ostbucht (10–15 °C)</text>
    <text x="480" y="94" text-anchor="middle" fill="#7dd3fc">Tiefes Freiwasser noch kalt (6–9 °C)</text>
    <text x="480" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">Vollzirkulation: überall genug Sauerstoff</text>
    <text x="340" y="212" text-anchor="middle" fill="#fcd34d" font-size="10.5">Faustregel Frühjahr: Wo die Sonne zuerst hinkommt &amp; warmer Wind reindrückt, stehen die Fische!</text>
  </g>`
        },
        {
          tab: '☀️ Sommer (18–25 °C+)',
          title: 'Sommer: Sauerstoff, Schatten & Sprungschicht',
          where: '<strong>Morgens, abends &amp; nachts:</strong> extrem flach an Kraut, Seerosen, Schilf &amp; Steinpackungen.<br/><strong>Tagsüber bei Hitze:</strong> an schattigen Kanten, unter Bäumen/Brücken, in sauerstoffreichen Rauschen oder im See <strong>knapp ÜBER der Sprungschicht (ca. 4–10 m)</strong>.',
          tactic: 'Jetzt darf es <strong>schneller und aktiver</strong> sein: Topwater/Popper in der Dämmerung, Crankbaits, Chatterbaits, Spinner und kleine bis mittlere Gummis (passend zur frischen Fischbrut!).',
          tip: '<strong>Sprungschicht-Falle:</strong> In tieferen, nährstoffreichen Seen ist das kalte Tiefenwasser unterhalb der Sprungschicht im Hochsommer oft fast sauerstofffrei – dort zu angeln bringt Null Bisse!',
          svg: `
  <rect x="0" y="42" width="680" height="58" fill="#0f3447"/>
  <rect x="0" y="100" width="680" height="24" fill="#e09f3e" opacity="0.28"/>
  <rect x="0" y="124" width="680" height="96" fill="#07131d"/>
  <line x1="0" y1="42" x2="680" y2="42" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
  <line x1="0" y1="100" x2="680" y2="100" stroke="#e09f3e" stroke-width="1.8" stroke-dasharray="6 3"/>
  <line x1="0" y1="124" x2="680" y2="124" stroke="#fb7185" stroke-width="1.6" stroke-dasharray="4 3"/>
  <!-- Seegrund -->
  <path d="M0 78 Q110 92 210 112 Q310 165 410 198 L680 198 L680 220 L0 220 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
  <!-- Hotspot-Kreis genau an der Kante über der Sprungschicht -->
  <ellipse cx="220" cy="96" rx="68" ry="20" fill="none" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 3"/>
  <g font-size="11" font-weight="700">
    <text x="18" y="34" fill="#56cfe1">Oberschicht (Epilimnion): warm (20–25 °C), viel O₂ (morgens/abends top!)</text>
    <text x="505" y="116" text-anchor="middle" fill="#fcd34d">SPRUNGSCHICHT (Thermokline, ca. 6–12 m)</text>
    <text x="520" y="160" text-anchor="middle" fill="#fda4af">Tiefenschicht (Hypolimnion): kalt (6–10 °C),</text>
    <text x="520" y="176" text-anchor="middle" fill="#fda4af" font-size="10">in nährstoffreichen Seen oft SAUERSTOFFARM → kaum Fisch!</text>
    <text x="220" y="99" text-anchor="middle" fill="#6ee7b7" font-size="10">TOP: Kante ÜBER Sprungschicht!</text>
    <text x="340" y="212" text-anchor="middle" fill="#a9bad0" font-size="10.5">Tipp: Im Hochsommer flach in der Dämmerung/Nacht oder tagsüber knapp ÜBER der Sprungschicht angeln!</text>
  </g>`
        },
        {
          tab: '🍂 Herbst (8–15 °C)',
          title: 'Herbst: Vollzirkulation & große Fressphase',
          where: 'Sobald der Herbstwind den See komplett durchmischt, bricht die Sprungschicht auf: Weißfische ziehen in großen Schwärmen an <strong>Abbruchkanten, Barschberge und Hafenmündungen</strong> – Hecht, Zander und Großbarsch stehen direkt darunter oder daneben!',
          tactic: '<strong>Beste Großfisch-Zeit des Jahres!</strong> Ködergröße hoch (12–20 cm für Hecht, 10–14 cm für Zander), fette Mahlzeiten anbieten (Gummifisch am Jig, Jerkbait, großer Wobbler oder toter Köderfisch).',
          tip: 'Bei kräftigem Herbstwind das <strong>auflandige Ufer</strong> und windumströmte Kanten anfahren – genau dort drückt der Wind die Futterfisch-Schwärme zusammen.',
          svg: `
  <rect x="0" y="42" width="680" height="178" fill="#0b2433"/>
  <line x1="0" y1="42" x2="680" y2="42" stroke="#56cfe1" stroke-width="2" stroke-dasharray="6 4"/>
  <!-- Seegrund mit steiler Kante & Barschberg -->
  <path d="M0 84 Q110 92 195 108 L295 186 L430 186 L495 128 L555 186 L680 194 L680 220 L0 220 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
  <!-- Wind- & Zirkulationspfeile -->
  <path d="M56 26 L160 26 M150 21 L160 26 L150 31" fill="none" stroke="#56cfe1" stroke-width="2"/>
  <path d="M350 76 A32 24 0 1 1 348 124" fill="none" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4 3"/>
  <!-- 2 Hotspots: Kante & Unterwasserberg -->
  <ellipse cx="242" cy="144" rx="54" ry="22" fill="none" stroke="#e09f3e" stroke-width="2.2" stroke-dasharray="5 3"/>
  <ellipse cx="495" cy="120" rx="52" ry="20" fill="none" stroke="#e09f3e" stroke-width="2.2" stroke-dasharray="5 3"/>
  <g font-size="11" font-weight="700">
    <text x="172" y="30" fill="#56cfe1">Herbstwind mischt See komplett durch (Vollzirkulation!)</text>
    <text x="242" y="148" text-anchor="middle" fill="#fcd34d" font-size="10">1. Abbruchkante</text>
    <text x="495" y="124" text-anchor="middle" fill="#fcd34d" font-size="10">2. Barschberg</text>
    <text x="340" y="64" text-anchor="middle" fill="#6ee7b7">Überall einheitliche Temperatur (8–14 °C) &amp; viel Sauerstoff</text>
    <text x="340" y="212" text-anchor="middle" fill="#a9bad0" font-size="10.5">Große Fressphase: Weißfische sammeln sich an Kanten &amp; Bergen → dicke Räuber ziehen direkt hinterher!</text>
  </g>`
        },
        {
          tab: '❄️ Winter (1–6 °C)',
          title: 'Winter: 4-°C-Löcher, Häfen & Zeitlupe',
          where: 'Wasser ist bei <strong>4 °C am schwersten</strong> und sinkt an den tiefsten Grund. Fische schalten auf Sparflamme und sammeln sich eng in <strong>tiefen Mulden, Häfen, Wendebecken, ruhigen Buhnenkesseln und an Warmwassereinläufen</strong>.',
          tactic: '<strong>Zeitlupe ist Pflicht!</strong> Köder extrem langsam und grundnah führen (Dropshot auf der Stelle, Ned Rig mit 5–10 Sek. Pausen, langsames Faulenzen oder ruhiger Deadbait-Ansitz).',
          tip: 'Nicht zu früh aufstehen: Im Winter sind <strong>11 bis 15 Uhr</strong> oft die produktivsten Stunden! Und: Aus Tiefen über 12–15 m nicht gezielt auf untermaßige Zander/Barsche fischen (Barotrauma-Schutz).',
          svg: `
  <rect x="0" y="42" width="680" height="36" fill="#17384d"/>
  <rect x="0" y="78" width="680" height="142" fill="#091b28"/>
  <line x1="0" y1="42" x2="680" y2="42" stroke="#cbd5e1" stroke-width="2.4" stroke-dasharray="8 3"/>
  <!-- Seegrund mit tiefem Winterloch rechts -->
  <path d="M0 78 Q120 90 220 108 Q330 164 430 196 L620 196 L680 154 L680 220 L0 220 Z" fill="#13222d" stroke="#475569" stroke-width="2"/>
  <!-- Warmes 4-Grad-Loch unten -->
  <ellipse cx="520" cy="176" rx="92" ry="22" fill="#e09f3e" fill-opacity="0.22" stroke="#e09f3e" stroke-width="2.2" stroke-dasharray="5 3"/>
  <g font-size="11" font-weight="700">
    <text x="18" y="34" fill="#cbd5e1">Oberfläche eiskalt (0–2 °C) · Flachwasser fast fischleer</text>
    <text x="520" y="173" text-anchor="middle" fill="#fcd34d">HOTSPOT: Tiefstes Loch / Hafen</text>
    <text x="520" y="188" text-anchor="middle" fill="#6ee7b7" font-size="10">ca. 4 °C („wärmstes“ Wasser dank Dichteanomalie!)</text>
    <text x="180" y="138" text-anchor="middle" fill="#94a3b8" font-size="10">Stoffwechsel im Sparmodus →</text>
    <text x="180" y="153" text-anchor="middle" fill="#94a3b8" font-size="10">Köder in Zeitlupe direkt vor dem Maul!</text>
    <text x="340" y="212" text-anchor="middle" fill="#a9bad0" font-size="10.5">Tipp: Im Winter zwischen 11 und 15 Uhr angeln (wärmste Stunden) – und in tiefen Löchern, Häfen &amp; Warmwassereinläufen suchen!</text>
  </g>`
        }
      ];
})();
