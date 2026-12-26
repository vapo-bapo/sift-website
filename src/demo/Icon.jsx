const P = {
  plus: 'M12 5v14M5 12h14', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4', doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5', sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4M4 12h16', send: 'M21 3 10 14M21 3l-7 18-4-7-7-4z',
  check: 'm5 12.5 4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18', back: 'm14 6-6 6 6 6', up: 'm6 15 6-6 6 6', down: 'm6 9 6 6 6-6', copy: 'M9 9h11v11H9zM5 15H4V4h11v1', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', minus: 'M5 12h14', focus: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4', link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
};
export const Icon = ({ n, s = 20 }) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={P[n]} /></svg>;
