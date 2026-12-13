import { useEffect, useRef, useState } from 'react'

// Original synthesized loop (Web Audio API), no audio file needed.
// D phrygian dominant at 98 BPM: kick, clap, hats, bass, lead, pad, with reverb and echo.
const STEP = 60 / 98 / 4 // one 16th note
const midi = (n) => 440 * 2 ** ((n - 69) / 12)
// [step in the 32-step loop, midi note, length in steps]
const LEAD = [[0,81,1],[1,82,1],[2,81,2],[4,78,2],[6,75,1],[7,74,1],[8,74,4],[14,75,1],[15,74,1],[16,74,2],[18,75,1],[19,78,1],[20,79,2],[22,78,1],[23,75,1],[24,74,3],[28,72,1],[29,74,2]]
const BASS = [[0,38],[3,38],[6,39],[8,38],[11,38],[14,36],[16,38],[19,38],[22,39],[24,38],[26,45],[28,43],[30,39]]

// Build the audio graph once: voices -> fx bus (reverb + echo) -> master -> compressor -> speakers
function createEngine() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)()
  const comp = ctx.createDynamicsCompressor()
  comp.threshold.value = -16
  comp.ratio.value = 5
  comp.connect(ctx.destination)

  const master = ctx.createGain()
  master.gain.value = 0
  master.connect(comp)

  const len = Math.floor(ctx.sampleRate * 1.6)
  const impulse = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch)
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
  }
  const reverb = ctx.createConvolver()
  reverb.buffer = impulse
  const wet = ctx.createGain()
  wet.gain.value = 0.3
  reverb.connect(wet)
  wet.connect(master)
  const dry = ctx.createGain()
  dry.gain.value = 0.8
  dry.connect(master)

  const fx = ctx.createGain()
  fx.connect(dry)
  fx.connect(reverb)

  const delay = ctx.createDelay(1)
  delay.delayTime.value = STEP * 3
  const feedback = ctx.createGain()
  feedback.gain.value = 0.3
  delay.connect(feedback)
  feedback.connect(delay)
  delay.connect(fx)

  const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const nd = noise.getChannelData(0)
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1

  return { ctx, master, fx, delay, noise }
}

// Filtered noise burst, the base of claps and hats
function noiseHit({ ctx, master, noise }, t, type, freq, dur, vol, dest) {
  const src = ctx.createBufferSource()
  src.buffer = noise
  const filter = ctx.createBiquadFilter()
  filter.type = type
  filter.frequency.value = freq
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(vol, t)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  src.connect(filter)
  filter.connect(gain)
  gain.connect(dest || master)
  src.start(t)
  src.stop(t + dur + 0.02)
}

function kick({ ctx, master }, t) {
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(160, t)
  osc.frequency.exponentialRampToValueAtTime(42, t + 0.13)
  gain.gain.setValueAtTime(0.95, t)
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4)
  osc.connect(gain)
  gain.connect(master)
  osc.start(t)
  osc.stop(t + 0.45)
}

function clap(a, t) {
  ;[0, 0.012, 0.026].forEach((d) => noiseHit(a, t + d, 'bandpass', 1500, 0.12, 0.32, a.fx))
  noiseHit(a, t + 0.03, 'bandpass', 1500, 0.2, 0.2, a.fx)
}

function hat(a, t, open, vol) {
  noiseHit(a, t, 'highpass', 7500, open ? 0.22 : 0.045, vol)
}

function bass({ ctx, master }, note, t, dur) {
  const saw = ctx.createOscillator()
  const sine = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  saw.type = 'sawtooth'
  sine.type = 'sine'
  saw.frequency.value = midi(note)
  sine.frequency.value = midi(note)
  filter.type = 'lowpass'
  filter.frequency.value = 260
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(0.34, t + 0.01)
  gain.gain.setTargetAtTime(0, t + dur * 0.7, 0.05)
  saw.connect(filter)
  sine.connect(filter)
  filter.connect(gain)
  gain.connect(master)
  ;[saw, sine].forEach((o) => { o.start(t); o.stop(t + dur + 0.3) })
}

function lead({ ctx, fx, delay }, note, t, dur) {
  const osc = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(midi(note - 1), t) // slide up into the note
  osc.frequency.linearRampToValueAtTime(midi(note), t + 0.05)
  filter.type = 'lowpass'
  filter.frequency.value = 2400
  filter.Q.value = 4
  gain.gain.setValueAtTime(0, t)
  gain.gain.linearRampToValueAtTime(0.075, t + 0.015)
  gain.gain.setTargetAtTime(0, t + dur * 0.8, 0.06)
  osc.connect(filter)
  filter.connect(gain)
  gain.connect(fx)
  gain.connect(delay)
  osc.start(t)
  osc.stop(t + dur + 0.4)
}

function pad({ ctx, fx }, t, dur) {
  ;[50, 57, 62].forEach((note) => {
    const osc = ctx.createOscillator()
    const filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.value = midi(note)
    filter.type = 'lowpass'
    filter.frequency.value = 900
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(0.018, t + 1.2)
    gain.gain.linearRampToValueAtTime(0, t + dur)
    osc.connect(filter)
    filter.connect(gain)
    gain.connect(fx)
    osc.start(t)
    osc.stop(t + dur + 0.1)
  })
}

export default function useMusic() {
  const [playing, setPlaying] = useState(false)
  const playingRef = useRef(false)
  const audio = useRef(null)
  const timer = useRef(null)
  const nextTime = useRef(0)
  const stepNo = useRef(0)

  const setBoth = (value) => {
    playingRef.current = value
    setPlaying(value)
  }

  // Looks a little ahead and queues every note that falls inside that window
  const schedule = () => {
    const a = audio.current
    if (!a) return
    while (nextTime.current < a.ctx.currentTime + 0.6) {
      const t = nextTime.current
      const s = stepNo.current % 32
      const beat = s % 16
      if (s === 0) pad(a, t, STEP * 32)
      if ([0, 6, 10].includes(beat) || s === 30) kick(a, t)
      if (beat === 4 || beat === 12 || s === 31) clap(a, t)
      hat(a, t, false, beat % 2 === 0 ? 0.14 : 0.07)
      if (beat === 14) hat(a, t, true, 0.1)
      LEAD.forEach(([at, note, len]) => at === s && lead(a, note, t, len * STEP))
      BASS.forEach(([at, note]) => at === s && bass(a, note, t, STEP * 2.5))
      stepNo.current++
      nextTime.current += STEP
    }
  }

  const start = async () => {
    try {
      if (!audio.current) audio.current = createEngine()
      const { ctx, master } = audio.current
      await ctx.resume()
      nextTime.current = ctx.currentTime + 0.1
      stepNo.current = 0
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setTargetAtTime(0.6, ctx.currentTime, 0.4)
      clearInterval(timer.current)
      timer.current = setInterval(schedule, 100)
      schedule()
      setBoth(true)
    } catch {
      setBoth(false)
    }
  }

  const stop = () => {
    const a = audio.current
    setBoth(false)
    if (!a) return
    a.master.gain.setTargetAtTime(0, a.ctx.currentTime, 0.25)
    setTimeout(() => {
      if (!playingRef.current) {
        clearInterval(timer.current)
        a.ctx.suspend()
      }
    }, 1200)
  }

  const toggle = () => (playingRef.current ? stop() : start())

  useEffect(() => {
    // pause the music while the tab is hidden
    const onVisibility = () => {
      const a = audio.current
      if (!a) return
      if (document.hidden) a.ctx.suspend()
      else if (playingRef.current) a.ctx.resume()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      clearInterval(timer.current)
      audio.current?.ctx.close()
      audio.current = null
    }
  }, [])

  return { playing, toggle, start }
}
