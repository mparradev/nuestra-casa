import { useGame } from '../../stores/gameStore';

type Effect = 'jump' | 'step' | 'door' | 'discover' | 'save' | 'complete';
const melody = [392, 494, 587, 494, 440, 523, 659, 523, 392, 494, 587, 784, 659, 523, 494, 0];
const finale = [523, 659, 784, 1047, 988, 784, 659, 784, 880, 784, 659, 523, 587, 659, 784, 0];

class AudioSystem {
 private context: AudioContext | null = null;
 private master: GainNode | null = null;
 private timer: ReturnType<typeof setInterval> | null = null;
 private step = 0;
 private ending = false;
 private unlocked = false;

 // Called only from a real user gesture, as required by mobile browsers.
 async unlock() {
  if (!this.context) {
   try {
    this.context = new AudioContext();
    this.master = this.context.createGain();
    this.master.gain.value = useGame.getState().sound ? 0.35 : 0;
    this.master.connect(this.context.destination);
   } catch { return; }
  }
  this.unlocked = true;
  if (this.context.state === 'suspended') await this.context.resume().catch(() => undefined);
  this.sync();
 }
 setEnding(ending: boolean) { if (this.ending !== ending) { this.ending = ending; this.step = 0; } }
 sync() {
  const state = useGame.getState();
  if (this.master && this.context) this.master.gain.setTargetAtTime(state.sound ? 0.35 : 0, this.context.currentTime, 0.025);
  const shouldPlay = this.unlocked && state.started && state.sound && !document.hidden;
  if (shouldPlay && !this.timer) this.timer = setInterval(() => this.musicStep(), 330);
  if (!shouldPlay && this.timer) { clearInterval(this.timer); this.timer = null; }
 }
 private tone(frequency: number, duration: number, volume: number, type: OscillatorType = 'triangle', delay = 0) {
  if (!this.context || !this.master || !useGame.getState().sound || document.hidden) return;
  const now = this.context.currentTime + delay;
  const oscillator = this.context.createOscillator();
  const gain = this.context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(gain); gain.connect(this.master);
  oscillator.onended = () => { oscillator.disconnect(); gain.disconnect(); };
  oscillator.start(now); oscillator.stop(now + duration + 0.01);
 }
 private musicStep() {
  const notes = this.ending ? finale : melody;
  const frequency = notes[this.step % notes.length];
  if (frequency) this.tone(frequency, 0.25, 0.045, 'triangle');
  if (this.step % 4 === 0) this.tone((this.ending ? 131 : 98) * (this.step % 8 === 0 ? 1 : 1.25), 0.24, 0.028, 'sine');
  this.step++;
 }
 play(effect: Effect) {
  if (!this.unlocked) return;
  switch (effect) {
   case 'jump': this.tone(440, 0.09, 0.075, 'square'); this.tone(660, 0.12, 0.055, 'triangle', 0.07); break;
   case 'step': this.tone(130, 0.045, 0.025, 'triangle'); break;
   case 'door': this.tone(196, 0.12, 0.06); this.tone(294, 0.18, 0.045, 'triangle', 0.1); break;
   case 'discover': this.tone(659, 0.1, 0.055); this.tone(880, 0.16, 0.05, 'triangle', 0.09); break;
   case 'save': this.tone(523, 0.12, 0.06); this.tone(659, 0.12, 0.06, 'triangle', 0.1); this.tone(784, 0.2, 0.05, 'triangle', 0.2); break;
   case 'complete': [523, 659, 784, 1047].forEach((n,i) => this.tone(n, 0.22, 0.06, 'triangle', i * 0.12)); break;
  }
 }
}
export const audio = new AudioSystem();
