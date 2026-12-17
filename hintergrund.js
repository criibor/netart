/* Glitch-Hintergrund fuer die Unterseiten (werk1, info, impressum).
   Bei jedem Laden entstehen neue Farbflaechen aus versetzten Streifen, wie auf der Startseite.
   Dunkle Farben liegen nur rechts, damit der Text links gut lesbar bleibt. */
(function () {
  // ---- Einstellungen ----
  const ANZAHL      = 7;      // Anzahl Glitch-Flaechen (weniger = ruhiger)
  const BALKEN      = 3;      // duenne schwarze Balken
  const GRUND       = '#e6e4dc';   // Grundfarbe (Creme)
  const HELL   = ['#6ff3ff', '#f2502b', '#9fd3ea', '#ff8a3d', '#a9cdf5'];   // auch hinter Text moeglich (kein Pink/Gruen: das sind Link-Farben)
  const DUNKEL = ['#5D00FF', '#2455b8', '#1C1C1C'];                                    // nur rechts

  const r  = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(r(a, b + 1));
  const wahl = l => l[ri(0, l.length - 1)];
  const snap = (v, s) => Math.round(v / s) * s;

  // Grundfarbe: html cremefarben, body durchsichtig, damit die Ebene (z-index -1) sichtbar ist
  const st = document.createElement('style');
  st.textContent = 'html{background:' + GRUND + ' !important} body{background:transparent !important} ' +
                   '#glitch-hg{position:absolute;left:0;top:0;width:100%;z-index:-1;pointer-events:none;overflow:hidden}';
  document.head.append(st);

  const ebene = document.createElement('div');
  ebene.id = 'glitch-hg';
  document.body.prepend(ebene);

  function bauen() {
    const W = document.documentElement.clientWidth;
    const H = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    ebene.style.height = H + 'px';
    const schmal = W < 700;
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);
    svg.setAttribute('shape-rendering', 'crispEdges');

    // Glitch-Flaeche = uebereinanderliegende, seitlich versetzte Streifen
    function flaeche(cx, cy, bw, bh, farbe) {
      const n = ri(4, 9);
      const sh = bh / n;
      for (let i = 0; i < n; i++) {
        const w = snap(bw * r(0.55, 1), 4);
        const versatz = snap(r(-0.18, 0.18) * bw, 4);
        const rect = document.createElementNS(NS, 'rect');
        rect.setAttribute('x', Math.round(cx - w / 2 + versatz));
        rect.setAttribute('y', Math.round(cy - bh / 2 + i * sh));
        rect.setAttribute('width', w);
        rect.setAttribute('height', Math.ceil(sh) + 0.5);
        rect.setAttribute('fill', farbe);
        svg.append(rect);
      }
    }

    for (let i = 0; i < ANZAHL; i++) {
      const bw = r(0.16, 0.38) * W;
      const bh = r(0.07, 0.2) * W;
      const dunkel = !schmal && Math.random() < 0.35;
      // dunkle Flaechen nur im rechten Teil, helle ueberall
      const cx = dunkel ? r(0.68, 0.92) * W : r(0.05, 0.95) * W;
      const cy = r(0.04, 0.96) * H;
      flaeche(cx, cy, bw, bh, dunkel ? wahl(DUNKEL) : wahl(HELL));
    }

    // duenne Balken und Glitch-Striche
    for (let i = 0; i < BALKEN; i++) {
      const rect = document.createElementNS(NS, 'rect');
      const w = snap(r(0.12, 0.3) * W, 4);
      rect.setAttribute('x', snap(r(0.55 * W, W - w), 4));   // nur rechts, nie durch den Text
      rect.setAttribute('y', snap(r(0.05, 0.95) * H, 4));
      rect.setAttribute('width', w);
      rect.setAttribute('height', ri(4, 9));
      rect.setAttribute('fill', '#1C1C1C');
      svg.append(rect);
    }

    ebene.textContent = '';
    ebene.append(svg);
  }

  bauen();
  window.addEventListener('load', bauen);
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(bauen, 200); });
})();
