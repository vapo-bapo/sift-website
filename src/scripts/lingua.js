// La lingua si sceglie da sola: quella del browser. Italiano alla radice, inglese sotto /en/. ?lingua=it o ?lingua=en serve per le prove.
(function () {
  var R = '__RADICE__', L = location, n = navigator, p = L.pathname;
  if (p.indexOf(R) || /bot|crawl|spider|slurp|lighthouse|inspectiontool|facebookexternalhit|whatsapp|telegram|embedly|preview/i.test(n.userAgent)) return;
  var r = p.slice(R.length), en = /^en(\/|$)/.test(r);
  var l = (L.search.match(/[?&]lingua=(it|en)\b/) || [])[1] || (n.languages && n.languages[0]) || n.language || 'it';
  if (/^it/i.test(l) !== en) return;
  r = r.replace(/^en(\/|$)/, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '/');
  document.documentElement.style.visibility = 'hidden';
  L.replace(R + (en ? '' : 'en/') + r + L.search + L.hash);
})();
