// Passes what the microphone hears back to the page, a little at a time.
registerProcessor('ear', class extends AudioWorkletProcessor {
  constructor() { super(); this.all = new Float32Array(2048); this.n = 0; }
  process([input]) {
    const x = input?.[0]; if (!x) return true;
    for (const v of x) { this.all[this.n++] = v; if (this.n === 2048) { this.port.postMessage(this.all.slice()); this.n = 0; } } return true;
  }
});
