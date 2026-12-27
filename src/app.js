let rows = [];
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>]/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m]));
const fill = (el, head, body) => el.innerHTML = [head, ...body].map((r, i) =>
  "<tr>" + r.map(v => i ? `<td>${esc(v)}</td>` : `<th>${v}</th>`).join("") + "</tr>").join("");

$("file").onchange = async e => {
  rows = parseCSV(await e.target.files[0].text());
  $("status").textContent = `${rows.length} game dimuat`;
  $("run").disabled = $("bench").disabled = false;
};
$("run").onclick = () => {
  const data = makeData(rows, +$("n").value, "acak");
  const s = STRATEGIES[$("algo").value], t = performance.now();
  const c = s.sort(data);
  $("status").textContent = `${s.name}: ${(performance.now() - t).toFixed(3)} ms, ${c.toLocaleString("id")} perbandingan (100 baris pertama ditampilkan)`;
  fill($("games"), ["Platform", "Nama", "Genre", "Publisher"], data.slice(0, 100).map(r => [r.Platform, r.Name, r.Genre, r.Publisher]));
};
$("bench").onclick = async () => {
  $("bench").disabled = true; $("charts").innerHTML = ""; const out = [];
  for (const sc of SCENARIOS) {
    const sets = Object.values(STRATEGIES).map(s => ({ label: s.name, data: [] }));
    for (const n of SIZES) {
      $("status").textContent = `Menguji ${sc}, n = ${n}…`;
      await new Promise(r => setTimeout(r, 20));
      const d = makeData(rows, n, sc);
      Object.entries(STRATEGIES).forEach(([id, s], i) => {
        const m = tooDeep(id, n, sc) ? null : measure(s, d);
        sets[i].data.push(m && m.ms);
        out.push([sc, n, s.name, m ? m.ms.toFixed(3) : "dilewati", m ? m.comps.toLocaleString("id") : "–"]);
      });
    }
    const box = document.createElement("canvas"); $("charts").append(box);
    new Chart(box, { type: "line", data: { labels: SIZES, datasets: sets },
      options: { plugins: { title: { display: true, text: `Data ${sc}: waktu (ms, skala log) vs n` } }, scales: { y: { type: "logarithmic" } } } });
  }
  fill($("results"), ["Skenario", "n", "Algoritma", "ms", "Perbandingan"], out);
  $("status").textContent = "Pengujian selesai"; $("bench").disabled = false;
};
