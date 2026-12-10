// Ilya Zeldner
import React, { useState, useMemo } from 'react';

// --- EXPLANATION ---
// useMemo caches the result of an expensive calculation between re-renders
// and only recomputes it when one of its dependencies changes.
// Note on React 19 & React Compiler:
// Modern React introduces the React Compiler, which automatically memoizes
// computations in new codebases. However, understanding useMemo and dependency
// arrays remains essential for legacy codebases, custom hooks, and heavy
// synchronous calculations where explicit control is required.
// -------------------
// USAGE SCENARIOS:
// 1. Expensive synchronous computations (filtering large arrays, physics/math).
// 2. Preserving referential equality (===) for objects/arrays passed to memoized children.
// -------------------
// BEST PRACTICES:
// 1. Measure performance before adding useMemo; simple operations do not need it.
// 2. Include every reactive value read inside the callback in the dependency array.

// ADVANTAGES:
// 1. Prevents unrelated state updates (like theme toggles) from re-running heavy math.
// 2. Stabilizes object references across renders.

// DISADVANTAGES:
// 1. Adds memory overhead to store cached values and compare dependencies.

// --- HELPER: Simulated Heavy Physics Function ---
const calculateTrajectory = (velocity, distance, label) => {
  console.log(`[${label}] Starting expensive calculation...`);
  const start = performance.now();
  while (performance.now() - start < 300) {
    // Artificial 300ms CPU block to demonstrate render lag
  }
  console.log(`[${label}] Finished calculation.`);

  const time = distance / velocity;
  const angle = Math.atan(velocity / 9.81) * (180 / Math.PI);
  return `Time: ${time.toFixed(2)}s, Angle: ${angle.toFixed(2)} deg`;
};

// WITHOUT useMemo
function SlowInterceptor() {
  const [velocity, setVelocity] = useState(100);
  const [darkTheme, setDarkTheme] = useState(true);
  const distance = 5000;

  // Runs on EVERY render, even when only toggling the theme
  const result = calculateTrajectory(velocity, distance, 'BAD/SLOW');

  return (
    <div
      className={`rounded-lg border-2 border-red-500 p-4 transition-colors duration-200 ${
        darkTheme ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <h3 className="mb-2 text-lg font-bold text-red-500">WITHOUT useMemo (Slow)</h3>
      <p className="mb-4 font-mono text-sm">Result: {result}</p>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => setVelocity(v => v + 10)}
          className="rounded bg-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
        >
          1. Change Velocity (Lag expected)
        </button>
        <button
          onClick={() => setDarkTheme(prev => !prev)}
          className="rounded bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
        >
          2. Toggle Theme (Lag is unnecessary)
        </button>
      </div>
      <small className="mt-3 block text-xs opacity-80">
        Toggling theme freezes the UI because trajectory math runs again.
      </small>
    </div>
  );
}

// WITH useMemo
function FastInterceptor() {
  const [velocity, setVelocity] = useState(100);
  const [darkTheme, setDarkTheme] = useState(true);
  const distance = 5000;

  // Recomputes ONLY when velocity or distance changes; ignores darkTheme
  const result = useMemo(() => {
    return calculateTrajectory(velocity, distance, 'GOOD/FAST');
  }, [velocity, distance]);

  return (
    <div
      className={`rounded-lg border-2 border-emerald-500 p-4 transition-colors duration-200 ${
        darkTheme ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <h3 className="mb-2 text-lg font-bold text-emerald-500">WITH useMemo (Fast)</h3>
      <p className="mb-4 font-mono text-sm">Result: {result}</p>

      <div className="flex flex-col gap-2">
        <button
          onClick={() => setVelocity(v => v + 10)}
          className="rounded bg-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
        >
          1. Change Velocity (Lag expected)
        </button>
        <button
          onClick={() => setDarkTheme(prev => !prev)}
          className="rounded bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-500"
        >
          2. Toggle Theme (Instant)
        </button>
      </div>
      <small className="mt-3 block text-xs opacity-80">
        Toggling theme is instant because the cached trajectory is reused.
      </small>
    </div>
  );
}

function MissileInterceptor() {
  return (
    <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
      <SlowInterceptor />
      <FastInterceptor />
    </div>
  );
}

export default MissileInterceptor;
