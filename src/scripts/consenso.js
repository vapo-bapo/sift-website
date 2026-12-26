// Statistiche: Google Analytics si carica solo dopo "Accetta". La scelta resta 6 mesi nella memoria del browser (stessa chiave di prima).
const ID = 'G-ZYRPEVKW8F', KEY = 'sift-consent', MESI6 = 1000 * 60 * 60 * 24 * 182;
const leggi = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v?.t && Date.now() - v.t < MESI6) return v.c; } catch {} return null; };
let attivo = false;
function carica() {
  if (attivo || !/(^|\.)sifttechnology\.com$/.test(location.hostname)) return; attivo = true;
  window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
  window.gtag('js', new Date()); window.gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`; document.head.append(s);
}
const pulisci = () => document.cookie.split(';').forEach((c) => { const n = c.split('=')[0].trim(); if (/^_ga/.test(n)) ['', location.hostname, `.${location.hostname.replace(/^www\./, '')}`].forEach((d) => { document.cookie = `${n}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`; }); });

export function consenso(dlg) {
  const box = document.querySelector('.consenso'), stato = dlg?.querySelector('[data-stato]'), root = document.documentElement;
  // Nel Dive in la striscia non c'è: toglierebbe spazio alla demo. Senza scelta le statistiche restano spente.
  const mostra = () => { const c = leggi() || (document.querySelector('.dive') && 'demo'); if (box) box.hidden = !!c; root.style.setProperty('--ck', box && !c ? `${box.offsetHeight}px` : '0px'); if (stato) stato.textContent = c === 'granted' ? stato.dataset.si : stato.dataset.no; };
  const scegli = (c) => { try { localStorage.setItem(KEY, JSON.stringify({ c, t: Date.now() })); } catch {} if (c === 'granted') carica(); else { pulisci(); if (attivo) { location.reload(); return; } } mostra(); if (box) box.hidden = true; root.style.setProperty('--ck', '0px'); };
  box?.querySelectorAll('[data-ck]').forEach((b) => b.addEventListener('click', () => scegli(b.dataset.ck)));
  document.querySelectorAll('[data-cookie]').forEach((b) => b.addEventListener('click', () => { if (!dlg) return; dlg.returnValue = ''; dlg.showModal(); }));
  dlg?.addEventListener('close', () => { if (dlg.returnValue === 'granted' || dlg.returnValue === 'denied') scegli(dlg.returnValue); });
  if (leggi() === 'granted') carica();
  mostra();
}
