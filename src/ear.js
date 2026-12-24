// Rozpoznávání Ř: šum (jako u Ž) a kmitání jazyka (jako u R) ve stejném okamžiku.
const DEF = { hiss: -9, trill: 2 };
class Biquad {
  constructor(type, f, sr) {
    const w = 2 * Math.PI * Math.min(f, sr * .45) / sr, c = Math.cos(w), a = Math.sin(w) / 1.4142, n = 1 + a, k = type === 'hp' ? 1 + c : 1 - c;
    this.b0 = k / 2 / n; this.b1 = (type === 'hp' ? -k : k) / n; this.b2 = this.b0; this.a1 = -2 * c / n; this.a2 = (1 - a) / n;
    this.x1 = this.x2 = this.y1 = this.y2 = 0;
  }
  run(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y; return y;
  }
}
const dB = x => 10 * Math.log10(x + 1e-12);
class Ear {
  // cal = { hiss, trill }: hranice změřené na hlase konkrétního člověka
  constructor(sr, cal) {
    this.cal = { ...DEF, ...cal }; this.hop = Math.round(sr / 400); this.i = 0; this.n = 0;
    this.lo = [new Biquad('hp', 100, sr), new Biquad('lp', 1200, sr), new Biquad('lp', 1200, sr)];
    this.hi = [new Biquad('hp', 2500, sr), new Biquad('hp', 2500, sr), new Biquad('lp', 8000, sr)];
    this.top = [new Biquad('hp', 5800, sr), new Biquad('hp', 5800, sr)];
    this.s = [0, 0, 0]; this.env = []; this.floor = null; this.steps = [];
  }
  push(buf) {
    const out = [];
    for (const x of buf) {
      let l = x, h = x; for (const f of this.lo) l = f.run(l); for (const f of this.hi) h = f.run(h);
      let t = h; for (const f of this.top) t = f.run(t);
      this.s[0] += l * l; this.s[1] += h * h; this.s[2] += t * t;
      if (++this.i === this.hop) {
        this.env.push(this.s.map(v => v / this.hop)); this.s = [0, 0, 0]; this.i = 0; this.n++;
        if (this.env.length > 112) this.env.shift();
        if (this.env.length === 112 && this.n % 8 === 0) { const r = this.look(); this.steps.push(r); out.push(r); }
      }
    }
    return out;
  }
  look() {
    const e = this.env, sum = (k, a, b) => { let s = 0; for (let i = a; i < b; i++) s += e[i][k]; return s / (b - a); };
    const level = dB(sum(0, 40, 72) + sum(1, 40, 72)), quietest = Math.min(...[0, 28, 56, 84].map(a => dB(sum(0, a, a + 28) + sum(1, a, a + 28))));
    this.floor = this.floor === null ? Math.min(quietest, -45) : Math.min(quietest, this.floor + .02);
    const active = level > Math.max(this.floor + 12, -66);
    const ratio = (a, b) => dB(sum(1, a, b)) - dB(sum(0, a, b)), h1 = ratio(16, 56), h2 = ratio(56, 96), hiss = Math.min(h1, h2);
    const sharp = sum(2, 40, 72) / (sum(1, 40, 72) + 1e-12);
    const trill = Math.max(this.mod(v => v[0] + v[1]), this.mod(v => v[1]));
    const T = trill >= this.cal.trill, H = hiss >= this.cal.hiss;
    let kind = 'ticho';
    if (active) kind = T && H ? 'ok' : T ? 'r' : !H ? 'jine' : sharp > .4 ? 's' : 'z';
    return { active, level, hiss, trill, sharp, kind };
  }
  // hloubka pravidelného kolísání hlasitosti 16 až 40krát za sekundu, v dB
  mod(pick) {
    const N = 104, x = new Float64Array(N), v = this.env.map(pick), W = [1, 2, 3, 2, 1];
    for (let i = 0; i < N; i++) { let s = 0; for (let k = 0; k < 5; k++) s += W[k] * v[i + k + 1]; x[i] = Math.max(dB(s / 9), -90); }
    let sx = 0, sy = 0, sxy = 0, sxx = 0;
    for (let i = 0; i < N; i++) { const t = i - (N - 1) / 2; sy += x[i]; sxy += t * x[i]; sxx += t * t; }
    let vr = 0, sw = 0; const w = new Float64Array(N);
    for (let i = 0; i < N; i++) { x[i] -= sy / N + sxy / sxx * (i - (N - 1) / 2); w[i] = .5 - .5 * Math.cos(2 * Math.PI * (i + .5) / N); sw += w[i]; }
    let m = 0; for (let i = 0; i < N; i++) m += w[i] * x[i] / sw;
    for (let i = 0; i < N; i++) { x[i] -= m; vr += w[i] * x[i] * x[i] / sw; }
    let best = 0;
    for (let f = 16; f <= 40; f += 2) { let re = 0, im = 0; for (let i = 0; i < N; i++) { const p = 2 * Math.PI * f * i / 400; re += w[i] * x[i] * Math.cos(p); im += w[i] * x[i] * Math.sin(p); } best = Math.max(best, 2 * Math.hypot(re, im) / sw); }
    return best * best / 2 / (vr + 1e-9) > .28 ? best : 0;
  }
}
const runs = steps => { const o = []; steps.forEach((s, i) => { const l = o[o.length - 1]; if (l && l.k === s.kind) l.n++; else o.push({ k: s.kind, n: 1, at: i }); }); return o; };
// kolikrát zaznělo Ř (krátké výpadky do 60 ms se spojí)
function count(steps) { let n = 0, len = 0, gap = 9; for (const s of steps) { if (s.kind === 'ok') { if (gap > 3) len = 0; len++; gap = 0; if (len === 3) n++; } else gap++; } return n; }
function verdict(steps) {
  if (steps.filter(s => s.active).length < 6) return 'nic';
  if (count(steps)) return 'ok';
  const r = runs(steps), R = r.filter(x => x.k === 'r' && x.n >= 3), Z = r.filter(x => x.k === 'z' && x.n >= 4);
  if (R.some(a => Z.some(b => b.at >= a.at + a.n && b.at - a.at - a.n < 16))) return 'rz';
  if (Z.some(z => z.n >= 7)) return 'z';
  return R.length ? 'r' : 'kratke';
}
