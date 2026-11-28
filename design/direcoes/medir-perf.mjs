// Mede o hero e o palco final no Edge headless (DevTools Protocol, CPU 4x).
// Uso: node medir-perf.mjs <caminho absoluto do .html> <rótulo> <largura> <altura> [pasta de prints]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const [file, label, Wi = '1440', He = '900', prints] = process.argv.slice(2);
const W = +Wi, H = +He, mobile = W < 700;
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const port = 9300 + Math.floor(Math.random() * 500);
const prof = join(tmpdir(), 'edgeperf-' + port);
const ed = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, `--window-size=${W},${H}`,
  '--no-first-run', '--disable-extensions', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let tgt;
for (let i = 0; i < 50 && !tgt; i++){ await sleep(200); try { tgt = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === 'page'); } catch {} }
const ws = new WebSocket(tgt.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
let id = 0; const pend = new Map(), handlers = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)){ pend.get(d.id)(d); pend.delete(d.id); } else handlers.forEach(h => h(d)); };
const cdp = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pend.set(i, d => d.error ? rej(new Error(method + ': ' + d.error.message)) : res(d.result)); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = js => cdp('Runtime.evaluate', { expression: js, awaitPromise: true, returnByValue: true }).then(r => r.result.value);

await cdp('Page.enable'); await cdp('Runtime.enable'); await cdp('DOM.enable'); await cdp('LayerTree.enable');
let repinta = 0; handlers.push(d => { if (d.method === 'LayerTree.layerPainted') repinta += d.params.clip.width * d.params.clip.height; });
await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: mobile ? 2 : 1, mobile });
const url = 'file:///' + file.replace(/\\/g, '/');
await cdp('Page.navigate', { url });
await sleep(1500); await ev('document.fonts.ready.then(() => 1)'); await sleep(2500);

// --- prints (sem throttle, posições fixas) ---
if (prints){
  mkdirSync(prints, { recursive: true });
  const shot = async nome => { const r = await cdp('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(prints, nome), Buffer.from(r.data, 'base64')); };
  const dpin = await ev('document.getElementById("heroPalco").offsetHeight - innerHeight');
  for (const f of [0, 15, 30, 45, 60]){ await ev(`scrollTo(0, ${Math.round(dpin * f / 100)}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`); await sleep(150); await shot(`hero-${W}-${String(f).padStart(2, '0')}.png`); }
  const pal = await ev('(() => { const p = document.getElementById("palco"); return [p.getBoundingClientRect().top + scrollY, p.offsetHeight - innerHeight]; })()');
  for (const f of [0, 15, 30, 45, 60, 75, 90]){ await ev(`scrollTo(0, ${Math.round(pal[0] + pal[1] * f / 100)}); new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))`); await sleep(150); await shot(`fim-${W}-${String(f).padStart(2, '0')}.png`); }
  await ev('scrollTo(0,0)'); await sleep(300);
}

await cdp('Emulation.setCPUThrottlingRate', { rate: 4 });

// contador de quadros no próprio documento (intervalos de rAF)
const startRaf = () => ev(`(() => { window.__f = []; let a = performance.now(); const t = n => { window.__f.push(n - a); a = n; window.__raf = requestAnimationFrame(t); }; window.__raf = requestAnimationFrame(t); return 1; })()`);
const stopRaf = () => ev(`(() => { cancelAnimationFrame(window.__raf); return window.__f.slice(1); })()`);

async function trace(nome, acao){
  const evs = [];
  const h = d => { if (d.method === 'Tracing.dataCollected') evs.push(...d.params.value); };
  handlers.push(h);
  const fim = new Promise(r => handlers.push(d => { if (d.method === 'Tracing.tracingComplete') r(); }));
  await cdp('Tracing.start', { transferMode: 'ReportEvents', traceConfig: { includedCategories: ['devtools.timeline', 'disabled-by-default-devtools.timeline', 'disabled-by-default-devtools.timeline.frame', 'toplevel', 'v8.execute', 'blink', 'cc', 'gpu', 'viz', 'benchmark'] } });
  await startRaf(); repinta = 0;
  await acao();
  const rep = repinta;
  const fr = await stopRaf();
  await cdp('Tracing.end'); await fim;
  handlers.splice(handlers.indexOf(h), 1);
  const r = analisa(nome, evs, fr); r.repintado_telas_por_quadro = +(rep / (W * H) / Math.max(1, r.quadros_main)).toFixed(2); return r;
}

function analisa(nome, evs, fr){
  const tn = {}; evs.filter(e => e.ph === 'M' && e.name === 'thread_name').forEach(e => tn[e.pid + ':' + e.tid] = e.args.name);
  const mainKey = Object.entries(tn).filter(([, n]) => n === 'CrRendererMain').map(([k]) => k)
    .sort((a, b) => evs.filter(e => e.pid + ':' + e.tid === b).length - evs.filter(e => e.pid + ':' + e.tid === a).length)[0];
  const main = evs.filter(e => e.pid + ':' + e.tid === mainKey && e.ph === 'X' && e.dur != null).sort((a, b) => a.ts - b.ts || b.dur - a.dur);
  // tempo próprio por categoria
  const cat = n => /^(FunctionCall|EvaluateScript|TimerFire|FireAnimationFrame|EventDispatch|v8\.|V8\.|ScheduledAction|RunMicrotasks|v8\.run)/.test(n) ? 'script'
    : /^(UpdateLayoutTree|RecalculateStyles|ScheduleStyleRecalculation|ParseAuthorStyleSheet)/.test(n) ? 'estilo'
    : /^(Layout|UpdateLayout|LocalFrameView::layout)/.test(n) ? 'layout'
    : /^(Paint|PrePaint|PaintImage|Layerize|UpdateLayer|UpdateLayerTree|CompositeLayers|Commit|PaintArtifactCompositor)/.test(n) ? 'paint' : null;
  const self = { script: 0, estilo: 0, layout: 0, paint: 0 }; const st = [];
  let forcado = 0;
  for (const e of main){
    while (st.length && st[st.length - 1].ts + st[st.length - 1].dur <= e.ts) st.pop();
    const c = cat(e.name);
    if (e.name === 'Layout' && st.some(p => cat(p.name) === 'script')) forcado++;
    if (st.length){ const p = st[st.length - 1]; p.__child = (p.__child || 0) + e.dur; }
    e.__c = c; st.push(e);
  }
  for (const e of main){ if (!e.__c) continue; self[e.__c] += Math.max(0, e.dur - (e.__child || 0)); }
  // tarefas de topo do thread principal
  const top = main.filter(e => e.name === 'ThreadControllerImpl::RunTask' || e.name === 'RunTask');
  const tops = []; let fimT = 0; for (const e of top){ if (e.ts >= fimT){ tops.push(e.dur / 1000); fimT = e.ts + e.dur; } }
  const raster = evs.filter(e => e.ph === 'X' && /RasterTask|RasterizerTask/.test(e.name)).reduce((s, e) => s + e.dur, 0) / 1000;
  const dur = fr.reduce((a, b) => a + b, 0);
  const ord = [...fr].sort((a, b) => a - b), p = q => ord[Math.min(ord.length - 1, Math.floor(q * ord.length))];
  const tarefas = [...tops].sort((a, b) => a - b), pt = q => tarefas[Math.min(tarefas.length - 1, Math.floor(q * tarefas.length))] || 0;
  const bmf = main.filter(e => e.name === 'ProxyMain::BeginMainFrame' || e.name === 'ThreadProxy::BeginMainFrame').map(e => e.dur / 1000).sort((a, b) => a - b);
  const pb = q => bmf.length ? +bmf[Math.min(bmf.length - 1, Math.floor(q * bmf.length))].toFixed(2) : 0;
  const quadArea = q => { if (!q || q.length < 8) return 0; let a = 0; for (let i = 0; i < 4; i++){ const j = (i + 1) % 4; a += q[2*i] * q[2*j+1] - q[2*j] * q[2*i+1]; } return Math.abs(a) / 2; };
  const paints = main.filter(e => e.name === 'Paint' && e.args && e.args.data);
  const areaPx = paints.reduce((s, e) => s + quadArea(e.args.data.clip), 0);
  const nBmf = Math.max(1, bmf.length);
  const porThread = {}; evs.filter(e => e.ph === 'X' && e.dur && /^(ThreadControllerImpl::RunTask|TaskGraphRunner::RunTask|RunTask)$/.test(e.name)).forEach(e => { const n = tn[e.pid + ':' + e.tid] || '?'; porThread[n] = (porThread[n] || 0) + e.dur / 1000; });
  Object.keys(porThread).forEach(k => porThread[k] = Math.round(porThread[k]));
  const r = {
    quadros_main: bmf.length, bmf_p50_ms: pb(.5), bmf_p95_ms: pb(.95), bmf_max_ms: pb(1), bmf_acima_16ms: bmf.filter(x => x > 16.7).length,
    paint_area_por_quadro_pct: +(areaPx / nBmf / (W * H) * 100).toFixed(0), paint_eventos: paints.length,
    ms_por_quadro: { script: +(self.script / 1000 / nBmf).toFixed(2), estilo: +(self.estilo / 1000 / nBmf).toFixed(2), layout: +(self.layout / 1000 / nBmf).toFixed(2), paint: +(self.paint / 1000 / nBmf).toFixed(2) },
    threads_ms: porThread,
    trecho: nome, duracao_ms: Math.round(dur), quadros: fr.length, fps: +(fr.length / dur * 1000).toFixed(1),
    quadro_p50: +p(.5).toFixed(1), quadro_p95: +p(.95).toFixed(1), quadro_max: +ord[ord.length - 1].toFixed(1),
    quadros_acima_20ms: fr.filter(f => f > 20).length, perdidos_pct: +(fr.filter(f => f > 1.5 * p(.5)).length / fr.length * 100).toFixed(1),
    tarefa_max_ms: +(tarefas[tarefas.length - 1] || 0).toFixed(1), tarefa_p95_ms: +pt(.95).toFixed(1), tarefas_acima_16ms: tops.filter(t => t > 16.7).length,
    script_ms: Math.round(self.script / 1000), estilo_ms: Math.round(self.estilo / 1000), layout_ms: Math.round(self.layout / 1000), paint_ms: Math.round(self.paint / 1000),
    raster_ms: Math.round(raster), layouts_forcados: forcado,
  };
  return r;
}

const res = [];
// A) entrada: rever do topo
res.push(await trace('entrada', async () => { await ev('document.getElementById("rever").click(); 1'); await sleep(2300); }));
// B) hero: 0 até 1,5 tela, gesto real de rolagem
const scrollGesto = async (dist, vel) => {
  await cdp('Input.synthesizeScrollGesture', { x: Math.round(W / 2), y: Math.round(H / 2), yDistance: -dist, speed: vel, gestureSourceType: 'mouse', preventFling: true, repeatCount: 1 });
};
await ev('scrollTo(0,0)'); await sleep(600);
res.push(await trace('hero', () => scrollGesto(Math.round(H * 1.5), 900)));
// C) palco final: do topo do palco até o verde
const pal = await ev('(() => { const p = document.getElementById("palco"); return [p.getBoundingClientRect().top + scrollY, p.offsetHeight - innerHeight]; })()');
await ev(`scrollTo(0, ${Math.round(pal[0] - H * .8)})`); await sleep(800);
res.push(await trace('fim', () => scrollGesto(Math.round(pal[1] + H * .8), 1400)));
res.forEach(r => r.alvo = `${label} ${W}x${H}`);
const k = ['trecho','quadros_main','bmf_p50_ms','bmf_p95_ms','bmf_max_ms','bmf_acima_16ms','quadros_acima_20ms','layouts_forcados'];
const out = res.map(r => { const o = {}; k.forEach(x => o[x] = r[x]); o.ms_quadro = r.ms_por_quadro; o.gpu_ms_quadro = +((r.threads_ms.CrGpuMain||0) / Math.max(1,r.quadros_main)).toFixed(2);  o.perdidos_pct = r.perdidos_pct; o.duracao = r.duracao_ms; return o; });
out.forEach(o => console.log(JSON.stringify(o)));
ws.close(); ed.kill(); await sleep(500); try { rmSync(prof, { recursive: true, force: true }); } catch {}
process.exit(0);
