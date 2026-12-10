// Ilya Zeldner
import React, { useRef, useState, useEffect } from 'react';

// --- EXPLANATION ---
// useRef creates a mutable reference object ({ current: initialValue })
// that persists across the entire lifetime of the component.
// Mutating ref.current does NOT trigger a re-render.
// -------------------
// USAGE SCENARIOS:
// 1. Direct DOM access: focusing inputs, controlling <video>/<audio>, or Canvas.
// 2. Storing mutable instance values (such as interval/timeout IDs or previous values)
//    that must survive re-renders without causing visual updates themselves.
// -------------------
// BEST PRACTICES:
// 1. Never read or write ref.current during rendering (except lazy initialization);
//    use event handlers or useEffect instead.
// 2. Always clear interval IDs stored in refs inside a useEffect cleanup.

// ADVANTAGES:
// 1. Essential escape hatch for imperative browser and media APIs.
// 2. Avoids unnecessary re-renders when tracking timer IDs or internal counters.

// DISADVANTAGES:
// 1. Mutating a ref will not update the screen; use useState for UI data.

function HolographicTargeting() {
  // Use Case 1: Direct DOM element reference
  const videoRef = useRef(null);

  // Use Case 2: Mutable timer ID reference persisting across renders
  const timerRef = useRef(null);
  const [lockSeconds, setLockSeconds] = useState(0);

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setLockSeconds(prev => prev + 1);
      }, 1000);
    }
  };

  const handlePause = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleReset = () => {
    handlePause();
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
    setLockSeconds(0);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full max-w-md rounded-lg border-2 border-cyan-400/70 bg-slate-900/70 p-6 text-slate-100">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-bold text-cyan-400">Holographic Interface</h2>
        <span className="rounded bg-slate-800 px-3 py-1 font-mono text-xs text-cyan-300">
          Target Lock: {lockSeconds}s
        </span>
      </div>

      <video
        ref={videoRef}
        className="w-full rounded border border-slate-700 bg-black"
        src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={handlePlay}
          className="rounded bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
        >
          Engage (Play)
        </button>
        <button
          onClick={handlePause}
          className="rounded bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
        >
          Freeze (Pause)
        </button>
        <button
          onClick={handleReset}
          className="rounded bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-300 transition hover:bg-slate-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default HolographicTargeting;
