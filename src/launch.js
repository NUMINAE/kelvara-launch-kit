// The launch date never goes stale: once the 15th passes, it moves to the 15th
// of the first month of the next quarter (15 Jan, 15 Apr, 15 Jul, 15 Oct), and
// every date written on the page moves with it by the same number of months.
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const at = (k) => Date.UTC(2027, k, 15, 12, 0, 0);
let k = 0;
while (at(k) <= Date.now()) k += 3;
export const SHIFT = k; // months after the first launch date, 15 Jan 2027
export const LAUNCH = at(k);
export function sh(s) {
  if (!SHIFT) return s;
  return s
    .replace(/\b(\d{1,2} )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (20\d\d)\b/g, (m, d, mo, y) => {
      const i = MON.indexOf(mo) + Number(y) * 12 + SHIFT;
      return (d || '') + MON[i % 12] + ' ' + Math.floor(i / 12);
    })
    .replace(/\bQ([1-4]) (20\d\d)\b/g, (m, q, y) => {
      const i = Number(q) - 1 + Number(y) * 4 + SHIFT / 3;
      return 'Q' + ((i % 4) + 1) + ' ' + Math.floor(i / 4);
    });
}
export function shiftDom(root) {
  if (!SHIFT) return;
  const w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach((n) => { const v = sh(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
}
