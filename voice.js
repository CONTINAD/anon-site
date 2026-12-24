// Changes a voice as it is spoken. Two reading heads chase the microphone through a short loop; where one jumps, the other is loud.
class Voice extends AudioWorkletProcessor {
  static get parameterDescriptors() { return [{ name: 'ratio', defaultValue: 1, minValue: 0.4, maxValue: 2.2 }, { name: 'ring', defaultValue: 0, minValue: 0, maxValue: 1 }, { name: 'hz', defaultValue: 52, minValue: 20, maxValue: 400 }] }
  constructor() { super(); this.n = Math.round(sampleRate * 0.12); this.b = new Float32Array(this.n); this.w = 0; this.p = 0; this.t = 0; this.win = Math.round(sampleRate * 0.055) }
  at(d) { let i = this.w - d; while (i < 0) i += this.n; const a = Math.floor(i), f = i - a; return this.b[a % this.n] * (1 - f) + this.b[(a + 1) % this.n] * f }
  process(ins, outs, par) {
    const x = ins[0][0], y = outs[0][0]
    if (!y) return true
    const r = par.ratio[0], g = par.ring[0], W = this.win
    for (let i = 0; i < y.length; i++) {
      this.b[this.w] = x ? x[i] : 0
      let v
      if (Math.abs(r - 1) < 0.004) v = this.b[this.w]
      else {
        this.p += 1 - r; if (this.p >= W) this.p -= W; if (this.p < 0) this.p += W
        const q = (this.p + W / 2) % W, a = 0.5 - 0.5 * Math.cos((this.p / W) * 6.283185)
        v = this.at(this.p + 32) * a + this.at(q + 32) * (1 - a)
      }
      if (g > 0) { this.t += par.hz[0] / sampleRate; v = v * (1 - g) + v * Math.sin(this.t * 6.283185) * g * 1.6 }
      y[i] = v
      this.w = (this.w + 1) % this.n
    }
    for (let c = 1; c < outs[0].length; c++) outs[0][c].set(y)
    return true
  }
}
registerProcessor('voice', Voice)
