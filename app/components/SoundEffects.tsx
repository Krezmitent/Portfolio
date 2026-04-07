"use client";

import { useCallback, useRef, useEffect } from "react";

/* ═══════════════════════════════════════════════
 * Web Audio API sound synthesizer
 * — No external files needed, pure procedural audio
 * ═══════════════════════════════════════════════ */

let audioCtx: AudioContext | null = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
}

// 200 IQ Tweak: Proactively forcefully unlock AudioContext on first valid user gesture
function unlockAudioContext() {
  const ctx = getAudioCtx();
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => {});
  }
  ["touchstart", "touchend", "mousedown", "keydown"].forEach((evt) =>
    document.removeEventListener(evt, unlockAudioContext)
  );
}

/* ─── Hover sound: soft high-pitched tick ─── */
export function playHoverSound() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Randomize pitch and duration slightly for varying sounds
    const baseFreq = 2200 + Math.random() * 1200; // 2200 to 3400Hz
    const duration = 0.04 + Math.random() * 0.04; // 40ms to 80ms

    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.6, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.02 + Math.random() * 0.02, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    /* Silently fail if AudioContext is unavailable */
  }
}

/* ─── Click sound: satisfying pop/thud ─── */
export function playClickSound() {
  try {
    const ctx = getAudioCtx();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});

    // Vary the characteristics organically
    const thudFreq = 120 + Math.random() * 60; // 120 to 180Hz
    const clickFreq = 2600 + Math.random() * 1200; // 2600 to 3800Hz

    /* Low thud */
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(thudFreq, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(thudFreq * 0.4, ctx.currentTime + 0.12);
    gain1.gain.setValueAtTime(0.05 + Math.random() * 0.02, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(ctx.currentTime);
    osc1.stop(ctx.currentTime + 0.12);

    /* High click transient */
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(clickFreq, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(clickFreq * 0.25, ctx.currentTime + 0.04);
    gain2.gain.setValueAtTime(0.03 + Math.random() * 0.02, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(ctx.currentTime);
    osc2.stop(ctx.currentTime + 0.04);
  } catch {
    /* Silently fail */
  }
}

/* ═══════════════════════════════════════════════
 * Global Sound Manager — attaches hover and click
 * sounds to all interactive elements on the page
 * ═══════════════════════════════════════════════ */
export function SoundManager() {
  const attachedRef = useRef(new WeakSet<Element>());

  const attachSounds = useCallback(() => {
    const interactives = document.querySelectorAll(
      "a, button, [role='button'], .magnetic-btn, .cursor-pointer"
    );
    interactives.forEach((el) => {
      if (attachedRef.current.has(el)) return;
      attachedRef.current.add(el);

      el.addEventListener("mouseenter", playHoverSound, { passive: true });
      el.addEventListener("click", playClickSound, { passive: true });
    });
  }, []);

  useEffect(() => {
    /* Initial pass */
    const t = setTimeout(attachSounds, 300);

    /* 200 IQ Tweak: Globals click listener wrapper to force audio unlock */
    ["touchstart", "touchend", "mousedown", "keydown"].forEach((evt) =>
      document.addEventListener(evt, unlockAudioContext, { passive: true, once: true })
    );

    /* Watch for DOM changes to catch dynamically rendered elements
       200 IQ Performance: Debounce heavy DOM querying during hydrations */
    let timeoutId: ReturnType<typeof setTimeout>;
    const observer = new MutationObserver(() => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(attachSounds, 150); /* Debounced DOM scan */
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(t);
      clearTimeout(timeoutId);
      observer.disconnect();
      ["touchstart", "touchend", "mousedown", "keydown"].forEach((evt) =>
        document.removeEventListener(evt, unlockAudioContext)
      );
    };
  }, [attachSounds]);

  return null; /* Render nothing — purely side-effect component */
}
