// Semua strategi punya kontrak sama: sort(data) -> jumlah perbandingan (in-place)
const key = r => r.Platform;
const shellSort = { name: "Shell Sort (iteratif)", sort(a) {
  let c = 0, gap = 1;
  while (gap < a.length / 3) gap = 3 * gap + 1;           // gap Knuth
  for (; gap >= 1; gap = (gap - 1) / 3)
    for (let i = gap; i < a.length; i++) {
      const x = a[i]; let j = i;
      while (j >= gap && (c++, key(a[j - gap]) > key(x))) { a[j] = a[j - gap]; j -= gap; }
      a[j] = x;
    }
  return c;
}};
const swap = (a, i, j) => { const t = a[i]; a[i] = a[j]; a[j] = t; };
const quickSort = { name: "Quick Sort (pivot terakhir)", sort(a) {
  let c = 0;
  (function qs(lo, hi) {
    if (lo >= hi) return;
    const p = key(a[hi]); let i = lo;
    for (let j = lo; j < hi; j++) { c++; if (key(a[j]) <= p) swap(a, i++, j); }
    swap(a, i, hi);
    qs(lo, i - 1); qs(i + 1, hi);
  })(0, a.length - 1);
  return c;
}};
const quick3 = { name: "Quick Sort 3-way", sort(a) {
  let c = 0;
  (function qs(lo, hi) {
    if (lo >= hi) return;
    const p = key(a[(lo + hi) >> 1]); let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      const k = key(a[i]); c++;
      if (k < p) swap(a, lt++, i++);
      else if (c++, k > p) swap(a, i, gt--);
      else i++;
    }
    qs(lo, lt - 1); qs(gt + 1, hi);
  })(0, a.length - 1);
  return c;
}};
const STRATEGIES = { shell: shellSort, quick: quickSort, quick3 };
const SIZES = [100, 200, 400, 600, 800, 1000, 5000, 10000, 50000, 100000];
const SCENARIOS = ["acak", "terurut", "terbalik"];

function parseCSV(text) {
  const rows = text.trim().split(/\r?\n/).map(line => {
    const out = [""]; let q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { if (q && line[i + 1] === '"') { out[out.length - 1] += '"'; i++; } else q = !q; }
      else if (ch === "," && !q) out.push("");
      else out[out.length - 1] += ch;
    }
    return out;
  });
  const head = rows.shift();
  return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}
// Acak dengan seed tetap, duplikasi bila n > jumlah data
function makeData(rows, n, scenario) {
  const s = rows.slice(); let seed = 42;
  for (let i = s.length - 1; i > 0; i--) { seed = (seed * 16807) % 2147483647; swap(s, i, seed % (i + 1)); }
  const d = Array.from({ length: n }, (_, i) => s[i % s.length]);
  if (scenario !== "acak") shellSort.sort(d);
  if (scenario === "terbalik") d.reverse();
  return d;
}
// null = dilewati (rekursi terlalu dalam)
function measure(strategy, data) {
  let total = 0, runs = 0, comps = 0;
  try {
    do {
      const a = data.slice(), t = performance.now();
      comps = strategy.sort(a);
      total += performance.now() - t; runs++;
    } while (total < 30 && runs < 200);
  } catch (e) { if (e instanceof RangeError) return null; throw e; }
  return { ms: total / runs, comps };
}
const tooDeep = (id, n, sc) => id === "quick" && sc !== "acak" && n > 5000;
if (typeof module !== "undefined") module.exports = { STRATEGIES, SIZES, SCENARIOS, parseCSV, makeData, measure, tooDeep };
