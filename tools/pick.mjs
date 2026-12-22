// Turns an id selector into a test function. '' = all, '35-0' = prefix, '35-01..35-12' = range, 'k2-05,pk-01' = list.
export const pick = (sel = '') => (id) => !sel || sel.split(',').some((s) => { const [a, b] = s.split('..'); return b ? id.slice(0, a.length) >= a && id.slice(0, b.length) <= b && id.slice(0, 2) === a.slice(0, 2) : id.startsWith(a); });
