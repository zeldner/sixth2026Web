// Ilya Zeldner
import React, { useState, useEffect, useDebugValue } from 'react';

// --- EXPLANATION ---
// Custom Hooks extract reusable stateful logic into plain functions
// starting with "use" (e.g., useAstronautVitals).
// useDebugValue displays a custom label for the hook inside React DevTools.
// -------------------
// USAGE SCENARIOS:
// 1. Sharing stateful logic (subscriptions, timers, data fetching) across components.
// 2. Inspecting custom hook state quickly inside React DevTools.
// -------------------
// BEST PRACTICES:
// 1. Include all reactive parameters (such as astronautID) in useEffect dependencies.
// 2. Compute derived values (such as isStable) directly during render instead of
//    storing redundant state variables.

// ADVANTAGES:
// 1. Keeps UI components clean, declarative, and focused on presentation.
// 2. Reusable across multiple components with isolated state per call.

// DISADVANTAGES:
// 1. Over-abstraction of trivial logic can make simple components harder to trace.

// --- CUSTOM HOOK ---
function useAstronautVitals(astronautID) {
  const [heartRate, setHeartRate] = useState(80);

  useEffect(() => {
    const interval = setInterval(() => {
      const rate = 80 + Math.floor(Math.random() * 45);
      setHeartRate(rate);
    }, 1000);

    return () => clearInterval(interval);
  }, [astronautID]);

  // Derived state: computed directly from heartRate without extra useState
  const isStable = heartRate < 110;

  // Displays a readable status label inside React DevTools
  useDebugValue(`${astronautID}: ${isStable ? 'Stable' : 'CRITICAL'}`);

  return { heartRate, isStable };
}

// THE COMPONENT
function SpaceWalkMission() {
  const [astronautID, setAstronautID] = useState('Commander Shepard');
  const { heartRate, isStable } = useAstronautVitals(astronautID);

  return (
    <div className="w-full max-w-md rounded-lg border-2 border-slate-400/70 bg-slate-900 p-6 text-slate-100">
      <h2 className="mb-3 text-xl font-bold text-slate-100">EVA Mission Monitor</h2>

      <div className="mb-4 flex gap-2">
        {['Commander Shepard', 'Major Kira'].map(name => (
          <button
            key={name}
            onClick={() => setAstronautID(name)}
            className={`rounded px-3 py-1 text-xs font-semibold transition ${
              astronautID === name
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <h3 className="mb-2 text-base font-semibold text-indigo-300">
        Astronaut: {astronautID}
      </h3>
      <p className="mb-1 text-lg">
        Heart Rate: <strong className="font-mono">{heartRate} BPM</strong>
      </p>
      <p className="mb-4 text-sm">
        Status:{' '}
        <strong className={isStable ? 'text-emerald-400' : 'text-red-400'}>
          {isStable ? 'NORMAL' : 'TACHYCARDIA WARNING'}
        </strong>
      </p>
      <small className="block text-xs text-slate-400">
        Open React DevTools to inspect the useDebugValue label for {astronautID}.
      </small>
    </div>
  );
}

export default SpaceWalkMission;
