/** A short synthesized paper rustle, so no audio file is needed. */
let context: AudioContext | null = null;

export function paperSound() {
  context ??= new AudioContext();
  void context.resume();
  const length = Math.floor(context.sampleRate * 0.45);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const t = i / length;
    data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) ** 2 * (0.6 + 0.4 * Math.sin(t * 70));
  }
  const source = context.createBufferSource();
  source.buffer = buffer;
  const filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2400;
  filter.Q.value = 0.6;
  const gain = context.createGain();
  gain.gain.value = 0.12;
  source.connect(filter).connect(gain).connect(context.destination);
  source.start();
}
