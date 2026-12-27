let ctx: AudioContext | null = null;

function obterCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
}

function beep(freq: number, duracao: number, tipo: OscillatorType = 'sine', volume = 0.5) {
    const c = obterCtx();
    if (!c) return;

    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = tipo;
    osc.frequency.value = freq;

    const agora = c.currentTime;
    gain.gain.setValueAtTime(volume, agora);
    gain.gain.exponentialRampToValueAtTime(0.0001, agora + duracao);

    osc.connect(gain).connect(c.destination);
    osc.start(agora);
    osc.stop(agora + duracao);
}

// erro simples (validação): um beep curto, grave
export function somErro() {
    beep(330, 0.12, 'sine');
}

// erro crítico (servidor fora): dois beeps mais graves
export function somCritico() {
    beep(220, 0.15, 'sawtooth', 0.5);
    window.setTimeout(() => beep(180, 0.2, 'sawtooth', 0.5), 160);
}