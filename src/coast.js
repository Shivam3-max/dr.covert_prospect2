// One system of lines. Every picture (voice, sea, dunes, lighthouse, smile) is the same lines bent into a new shape.
export const REVIEWS = 2907;
const TAU = Math.PI * 2, {sin, cos, abs, pow, min, max, PI} = Math;
const cl = (x, a = 0, b = 1) => min(b, max(a, x)), mix = (a, b, t) => a + (b - a) * t;
const ss = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const hash = (n) => { const s = sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const C = {white: hex('#ffffff'), night: hex('#06283d'), dusk: hex('#5fa9bf'), inkline: hex('#0a6f8c'), glow: hex('#8be0ea'), gold: hex('#f2a65a'), lamp: hex('#ffd9a0')};
const m3 = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

export function createCoast({N = 84, M = 170} = {}) {
  const T0 = (N * 0.24) | 0, T1 = (N * 0.74) | 0, mid = N >> 1;
  const seeds = Array.from({length: N}, (_, i) => ({a: hash(i), b: hash(i + 50), c: hash(i + 99)}));
  const dots = Array.from({length: REVIEWS}, (_, i) => ({x: hash(i * 1.7 + 3), d: pow(hash(i * 2.3 + 9), 0.8), p: hash(i + 7) * TAU, j: hash(i * 3.1) - 0.5}));

  // s: 0 voice, 1 sea, 2 dunes, 3 lighthouse, 4 smile
  return function draw(g, o) {
    const {W, H, t = 0, s = 0, level = 0.2, count = N, dark = 0, warm = 0, pier = 0, lamp = 0, beam = -1, wake = 0, smileW = 0.5, smileY = 0.5, smileA = 0.1, voiceY = 0.62, spread = 1, hor = 0.46, towerX = W > H ? 0.7 : 0.62, width = 1, clear = true, tight = 1, towerTop = 0.1, towerH = 0.5, joy = 0} = o;
    const u0 = min(W, H * 1.4), hy = H * hor, bg = dark < 0.5 ? m3(C.white, C.dusk, dark * 2) : m3(C.dusk, C.night, dark * 2 - 1), base = dark < 0.5 ? m3(C.inkline, C.night, dark * 2) : m3(C.night, C.glow, ss((dark - 0.5) * 2));
    const persp = (d) => ({y: hy + (H * 1.06 - hy) * pow(d, 1.75), k: 0.07 + 0.93 * pow(d, 1.55)});
    const grid = (d, u, calm, dune) => {
      const q = persp(d), wx = ((u - 0.5) * W) / (q.k * u0), wz = 1 / (q.k + 0.12), k = q.k * H, fade = cl(q.k * 5 - 0.2);
      let h = 0;
      if (dune < 1) h += (1 - dune) * calm * (0.05 * sin(wx * 5.2 + wz * 2.1 - t * 1.25) + 0.028 * sin(wx * 9.4 - wz * 3.2 + t * 1.0) + 0.018 * sin(wx * 2.1 + wz * 5 - t * 0.8)) * fade;
      if (dune > 0) { const r = cl((d - 0.38) / 0.25), n = sin(wx * 2.3 + wz * 1.7 + 0.6) + 0.55 * sin(wx * 4.1 - wz * 1.1 + 2); h += dune * (r * 0.085 * (1 - abs(n) * 0.75 + 0.35 * sin(wx * 1.3 - 1)) + (1 - r) * 0.016 * sin(wx * 6 + wz * 2 - t * 0.7) * fade); }
      return [u * W * 1.04 - W * 0.02, q.y - h * k];
    };
    const tx = W * towerX, tb = hy + (H * 1.06 - hy) * 0.23, tH = min(H * towerH, tb - H * towerTop), rB = tH * 0.14, rT = tH * 0.075;
    const shape = (n, i, u) => {
      if (n === 0) { const e = seeds[i], off = i - mid, env = pow(sin(PI * u), 1.3), f = 5 + e.a * 22, sp = 1.4 + e.b * 5, own = 0.25 + e.c * 0.9;
        const y = H * voiceY + off * spread * (H * 0.0085), a = level * H * 0.12 * own * env * (1 / (1 + abs(off) * 0.02));
        return [u * W, y + a * (sin(u * f * PI + t * sp * 3.1) * 0.62 + sin(u * f * 2.3 * PI - t * sp * 4.4 + e.b * 9) * 0.28 + sin(u * 61 + t * 17 + e.c * 9) * 0.1)]; }
      if (n === 1) return grid(i / (N - 1), u, 1, 0);
      if (n === 2) return grid(i / (N - 1), u, 1, 1);
      if (n === 3) {
        if (i >= T0 && i < T1) { const k = (i - T0) / (T1 - 1 - T0), r = mix(rB, rT, pow(k, 0.8)), th = PI * (1 - u) ; return [tx + cos(th) * r, tb - k * tH * 0.8 + sin(th) * r * 0.3]; }
        return grid(i < T0 ? (i / T0) * 0.4 : 0.42 + (0.58 * (i - T1)) / (N - 1 - T1), u, 1, 1);
      }
      const v = 2 * u - 1, w = min(W * smileW, H * 0.9); return [W / 2 + v * w / 2, H * smileY + H * smileA * (1 - v * v) + joy * H * 0.012 * sin(u * 16 - t * 26) * (1 - v * v) + (i - mid) * H * 0.0011 * tight * (1 - v * v)];
    };
    if (clear) { g.fillStyle = rgba(bg); g.fillRect(0, 0, W, H); } else g.clearRect(0, 0, W, H);
    const n0 = Math.floor(cl(s, 0, 3.9999)), fr = cl(s - n0), inTower = cl(s - 2) * (1 - cl(s - 3));
    const towerSolid = s > 2 && s < 4 ? ss((s - 2) * 2.2 - 1) * (1 - ss((s - 3) * 3)) : 0;
    if (dark > 0.4 && warm > 0) { const r = g.createRadialGradient(tx, tb - tH, 0, tx, tb - tH, H * 0.62); r.addColorStop(0, rgba(C.gold, 0.3 * warm)); r.addColorStop(1, rgba(C.gold, 0)); g.fillStyle = r; g.fillRect(0, 0, W, H); }
    g.lineJoin = 'round'; g.lineCap = 'round';
    const X = new Float32Array(M), Y = new Float32Array(M);
    for (let i = 0; i < N; i++) {
      const isT = i >= T0 && i < T1, rank = abs(i - mid) * 2, a0 = n0 === 0 ? mix(cl(count - rank), 1, fr) : 1; if (a0 <= 0.002) continue;
      if (i === T0 && towerSolid > 0) { g.fillStyle = rgba(bg, towerSolid); g.beginPath(); g.moveTo(tx - rB, tb); g.lineTo(tx - rT, tb - tH * 0.8); g.lineTo(tx + rT, tb - tH * 0.8); g.lineTo(tx + rB, tb); g.ellipse(tx, tb, rB, rB * 0.3, 0, 0, PI); g.fill(); }
      for (let j = 0; j < M; j++) { const u = j / (M - 1), lag = n0 === 1 ? u : n0 === 2 ? (isT ? (i - T0) / (T1 - T0) : 0.1) : n0 === 3 ? i / N : abs(i - mid) / mid, b = ss(fr * 1.6 - lag * 0.6);
        if (b <= 0) { const p = shape(n0, i, u); X[j] = p[0]; Y[j] = p[1]; } else if (b >= 1) { const p = shape(n0 + 1, i, u); X[j] = p[0]; Y[j] = p[1]; } else { const p = shape(n0, i, u), q = shape(n0 + 1, i, u); X[j] = mix(p[0], q[0], b); Y[j] = mix(p[1], q[1], b); } }
      const solid = n0 === 0 ? ss(fr * 2 - 1) : n0 === 3 ? 1 - ss(fr * 3) : 1, fill = solid * (isT ? 1 - ss(n0 === 2 ? fr * 4 : n0 > 2 ? 1 : 0) : 1);
      g.beginPath(); g.moveTo(X[0], Y[0]); for (let j = 1; j < M; j++) g.lineTo(X[j], Y[j]);
      if (fill > 0.01) { const P = new Path2D(); P.moveTo(X[0], Y[0]); for (let j = 1; j < M; j++) P.lineTo(X[j], Y[j]); P.lineTo(W * 1.05, H * 1.1); P.lineTo(-W * 0.05, H * 1.1); P.closePath(); g.fillStyle = rgba(bg, fill); g.fill(P); }
      const d = i / (N - 1), band = isT ? (Math.floor(((i - T0) / (T1 - T0)) * 5) % 2 ? 1 : 0.35) : 1, near = 0.3 + 0.7 * d;
      const smile = n0 === 3 ? fr : 0, grd = cl(s) * (1 - smile);
      const al = a0 * mix(0.9 - min(0.55, rank * 0.008), isT ? mix(near, band, inTower) : near, grd);
      const col = m3(base, C.gold, isT ? warm * 0.85 * inTower + smile * 0.9 * dark : warm * 0.28 * (1 - abs(d - 0.4)) + smile * 0.6 * dark);
      g.strokeStyle = rgba(col, al * mix(1, 0.55, smile)); g.lineWidth = width * mix(isT ? 1.9 : 1 + d * 1.7, 2.4, smile) * (n0 === 0 && rank < 1 ? mix(2.6, 1, fr) : 1); g.stroke();
    }
    if (pier > 0 && s < 3.6) drawPier(g, {W, H, hy, u0, persp, bg, col: m3(base, C.gold, warm * 0.5), p: pier, a: 1 - ss((s - 3) * 3), width});
    if (lamp > 0 && s > 2 && s < 3.9) { const a = lamp * (1 - ss((s - 3) * 3)), ly = tb - tH * 0.8, w = rT, col = rgba(m3(base, C.gold, warm), a), L = (x1, y1, x2, y2) => { g.moveTo(tx + x1 * w, ly + y1 * w); g.lineTo(tx + x2 * w, ly + y2 * w); };
      g.fillStyle = rgba(bg, a); g.beginPath(); g.moveTo(tx - 1.5 * w, ly); g.lineTo(tx - 0.85 * w, ly - 0.2 * w); g.lineTo(tx - 0.85 * w, ly - 2 * w); g.quadraticCurveTo(tx, ly - 3.4 * w, tx + 0.85 * w, ly - 2 * w); g.lineTo(tx + 0.85 * w, ly - 0.2 * w); g.lineTo(tx + 1.5 * w, ly); g.closePath(); g.fill();
      if (warm > 0) { const r = g.createRadialGradient(tx, ly - 1.1 * w, 0, tx, ly - 1.1 * w, w * 5); r.addColorStop(0, rgba(C.lamp, 0.95 * warm * a)); r.addColorStop(0.16, rgba(C.gold, 0.6 * warm * a)); r.addColorStop(1, rgba(C.gold, 0)); g.fillStyle = r; g.fillRect(tx - 5 * w, ly - 6.1 * w, 10 * w, 10 * w); }
      g.strokeStyle = col; g.lineWidth = 2.2 * width; g.beginPath(); L(-1.5, 0, 1.5, 0); L(-1.5, -0.42, 1.5, -0.42); for (const x of [-1.5, -0.9, -0.3, 0.3, 0.9, 1.5]) L(x, 0, x, -0.42); L(-0.85, -0.42, -0.85, -2); L(0.85, -0.42, 0.85, -2); L(-0.28, -0.42, -0.28, -2); L(0.28, -0.42, 0.28, -2); L(-1.05, -2, 1.05, -2); g.moveTo(tx - 0.95 * w, ly - 2 * w); g.quadraticCurveTo(tx, ly - 3.7 * w, tx + 0.95 * w, ly - 2 * w); L(0, -2.85, 0, -3.5); g.stroke();
      if (beam > -1) { const bx = mix(-W * 0.15, W * 1.15, beam), by = H * 0.96, cx = tx, cy = ly - 1.1 * w, sp = u0 * 0.17; g.save(); g.globalCompositeOperation = dark > 0.5 ? 'lighter' : 'source-over'; const gr = g.createLinearGradient(cx, cy, bx, by); gr.addColorStop(0, rgba(C.lamp, 0.5 * warm * a)); gr.addColorStop(1, rgba(C.gold, 0.03)); g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy - w * 0.25); g.lineTo(bx - sp, by); g.lineTo(bx + sp, by); g.lineTo(cx, cy + w * 0.25); g.closePath(); g.fill(); g.restore(); }
    }
    let lit = 0;
    if (wake > 0) { const fa = 1 - ss((s - 3.05) * 2.4), sz = max(0.9, u0 * 0.0017) * width;
      for (const q of dots) { const on = wake * 1.06 - q.x - q.j * 0.05 + 0.0; if (on <= 0.005 && wake < 1) continue; lit++; if (fa <= 0.01) continue; const p = persp(0.02 + q.d * 0.96), y = p.y - H * 0.004 + sin(t * 1.1 + q.p) * p.k * H * 0.006, tw = 0.62 + 0.38 * sin(t * 2.2 + q.p), pop = 1 + 1.1 * cl(1 - on * 16), r = sz * (0.65 + p.k * 1.9) * pop; g.globalAlpha = fa * cl(tw) * 0.95; g.fillStyle = rgba(q.j > 0.2 ? C.lamp : C.gold); g.beginPath(); g.arc(q.x * W, y, r, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    return lit;
  };
}

function drawPier(g, {W, hy, H, u0, persp, bg, col, p, a, width}) {
  const K = 26, pt = (d, x, up) => { const q = persp(d); return [W / 2 + x * q.k * u0, q.y - up * q.k * H]; };
  const D = (k) => 0.97 - 0.86 * pow(k / K, 0.62), xl = -0.66, xr = -0.44, up = 0.12, n = p * K; g.lineWidth = 2 * width; g.lineJoin = 'round';
  for (let k = Math.floor(min(K - 1, n)); k >= 0; k--) { const f = cl(n - k), drop = (1 - ss(f)) * 0.07, d0 = D(k), d1 = D(k + 0.86), al = a * f; if (al <= 0) continue;
    if (k % 3 === 0) { g.strokeStyle = rgba(col, al * 0.75); g.beginPath(); for (const x of [xl + 0.02, xr - 0.02]) { const A = pt(d0, x, up), B = pt(d0, x, -0.03); g.moveTo(...A); g.lineTo(A[0], mix(A[1], B[1], f)); } g.stroke(); }
    const q = [pt(d0, xl, up + drop), pt(d0, xr, up + drop), pt(d1, xr, up + drop), pt(d1, xl, up + drop)]; g.fillStyle = rgba(bg, al); g.strokeStyle = rgba(col, al); g.beginPath(); q.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...v)); g.closePath(); g.fill(); g.stroke();
    if (k % 3 === 0) { g.beginPath(); for (const x of [xl, xr]) { const A = pt(d0, x, up), B = pt(d0, x, up + 0.085 * f), C2 = pt(D(min(k + 3, n)), x, up + 0.085 * f); g.moveTo(...A); g.lineTo(...B); g.lineTo(...C2); } g.stroke(); } }
}
