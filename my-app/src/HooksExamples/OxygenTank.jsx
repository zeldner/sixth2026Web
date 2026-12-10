// Ilya Zeldner
import React, { useState } from 'react';

// --- EXPLANATION ---
// useState adds local state to function components.
// It returns a pair: the current state value and a function to update it.
// HOW IT WORKS:
// 1. Call useState(initialValue) to create a state variable.
// 2. It returns [state, setState].
// 3. Call setState(newValue) or setState(prev => next) to trigger a re-render.
// WHEN TO USE:
// - For simple local state values (numbers, strings, booleans).
// - When the UI needs to react immediately to user interactions.
// -------------------
// BEST PRACTICES:
// 1. Always use functional updates (prev => prev - 10) when the next state
//    depends on the previous state to avoid stale closures.
// 2. Keep state minimal; compute derived values during render.

// ADVANTAGES:
// 1. Simple and declarative for independent local state values.
// 2. Automatically schedules a component re-render when state changes.

// DISADVANTAGES:
// 1. Not ideal for complex multi-field state transitions (prefer useReducer).
// 2. State updates are asynchronous and scheduled for the next render.

function OxygenTank() {
  const [oxygenLevel, setOxygenLevel] = useState(100);

  const depleteOxygen = () => {
    // Functional update ensures we always read the latest state value
    setOxygenLevel(prev => Math.max(0, prev - 10));
  };

  const refillOxygen = () => {
    setOxygenLevel(100);
  };

  const isLow = oxygenLevel < 20;

  return (
    <div className="w-full max-w-md rounded-lg border border-blue-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-3 text-xl font-bold text-blue-400">Oxygen Tank System</h2>
      <p className={`mb-4 text-2xl font-semibold ${isLow ? 'text-red-400' : 'text-emerald-400'}`}>
        Level: {oxygenLevel}%
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={depleteOxygen}
          className="rounded bg-amber-600 px-4 py-2 font-semibold text-white transition hover:bg-amber-500"
        >
          Use Oxygen (-10%)
        </button>
        <button
          onClick={refillOxygen}
          className="rounded bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500"
        >
          Refill Tank
        </button>
      </div>
    </div>
  );
}

export default OxygenTank;
