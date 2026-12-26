// Le quattro illustrazioni di Argus, dal prodotto.
const dots = [28, 54, 80, 106, 132].flatMap((x) => [24, 48, 72].map((y) => `<circle class="a-dot" cx="${x}" cy="${y}" r="4.5"/>`)).join('');
const wrap = (s) => `<svg class="art" viewBox="0 0 160 96" aria-hidden="true">${s}</svg>`;
export const ART = {
  clienti: wrap(dots + [[54, 24], [132, 48], [106, 72], [28, 72]].map(([x, y]) => `<line class="a-link" x1="80" y1="48" x2="${x}" y2="${y}"/><circle class="a-ink" cx="${x}" cy="${y}" r="6.5" opacity=".6"/>`).join('') + '<circle class="a-paper" cx="80" cy="48" r="14"/><circle class="a-ink" cx="80" cy="48" r="8"/>'),
  fornitori: wrap([[26, 50], [56, 50], [41, 24]].map(([x, y]) => `<rect class="a-paper" x="${x}" y="${y}" width="30" height="26" rx="3"/><path class="a-line" d="M${x + 15} ${y}v9"/>`).join('') + '<path class="a-line" d="M96 63h26m-7-7 7 7-7 7"/><circle class="a-ink" cx="138" cy="63" r="11"/><path class="a-check" d="m133 63 3.5 3.5 6.5-7"/>'),
  concorrenti: wrap('<path class="a-base" d="M24 80h112"/>' + [[32, 26], [52, 40], [72, 30], [112, 20]].map(([x, h]) => `<rect class="a-paper" x="${x}" y="${80 - h}" width="14" height="${h}" rx="2"/>`).join('') + '<rect class="a-ink" x="92" y="26" width="14" height="54" rx="2"/><circle class="a-ink" cx="99" cy="15" r="4"/>'),
  distributori: wrap([[30, 66], [58, 28], [126, 30], [132, 72]].map(([x, y]) => `<line class="a-link" x1="88" y1="52" x2="${x}" y2="${y}"/><circle class="a-paper" cx="${x}" cy="${y}" r="6"/>`).join('') + '<path class="a-ink" d="M88 26a12 12 0 0 1 12 12c0 10-12 22-12 22s-12-12-12-22a12 12 0 0 1 12-12Z"/><circle class="a-hole" cx="88" cy="38" r="4.5"/>'),
};
