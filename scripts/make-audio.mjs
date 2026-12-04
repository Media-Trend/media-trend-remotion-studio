// Generates an original 15s ambient soundtrack (no external audio, no copyright). Output: public/music.wav
import fs from 'node:fs';
const SR = 44100, DUR = 15, N = SR * DUR;
const buf = new Float32Array(N);
const chords = [[110, 164.81, 220], [87.31, 130.81, 174.61], [98, 146.83, 196], [110, 164.81, 220]]; // Am F G Am
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const ch = chords[Math.min(3, Math.floor(t / 3.75))];
  let v = 0;
  for (const f of ch) v += Math.sin(2 * Math.PI * f * t) * 0.12 + Math.sin(2 * Math.PI * f * 2.003 * t) * 0.04;
  v *= 0.7 + 0.3 * Math.sin(2 * Math.PI * 0.25 * t);
  // soft pulse
  const bt = t % 0.5;
  v += Math.sin(2 * Math.PI * 55 * t) * Math.exp(-bt * 12) * 0.25;
  // whoosh at scene changes
  for (const s of [3, 6, 11]) {
    const d = t - (s - 0.6);
    if (d > 0 && d < 0.9) v += (Math.random() * 2 - 1) * Math.sin((Math.PI * d) / 0.9) * 0.06;
  }
  // arp sparkle
  const st = t % 0.75;
  v += Math.sin(2 * Math.PI * ch[2] * 4 * (1 + Math.floor((t / 0.75) % 3) * 0.25) * t) * Math.exp(-st * 6) * 0.04;
  const env = Math.min(1, t / 1.5, (DUR - t) / 1.5);
  buf[i] = v * env;
}
const out = Buffer.alloc(44 + N * 2);
out.write('RIFF', 0); out.writeUInt32LE(36 + N * 2, 4); out.write('WAVEfmt ', 8);
out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(1, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 2, 28); out.writeUInt16LE(2, 32); out.writeUInt16LE(16, 34);
out.write('data', 36); out.writeUInt32LE(N * 2, 40);
for (let i = 0; i < N; i++) out.writeInt16LE(Math.max(-1, Math.min(1, buf[i])) * 32000, 44 + i * 2);
fs.mkdirSync('public', {recursive: true});
fs.writeFileSync('public/music.wav', out);
console.log('wrote public/music.wav');
