// Ilya Zeldner
import React, { createContext, use, useState } from 'react';

// --- EXPLANATION ---
// Context allows sharing state (themes, auth user, alert levels) across a
// component tree without manual prop drilling at every intermediate level.
// In React 19:
// 1. Render <AlertLevelContext value={...}> directly (no .Provider needed).
// 2. Read context via use(AlertLevelContext) or useContext(AlertLevelContext).
//    Unlike useContext, React 19's use() can also be called conditionally.
// -------------------
// USAGE SCENARIOS:
// 1. Global application state such as authenticated user, theme, or locale.
// 2. Avoiding prop drilling across deeply nested component trees.
// -------------------
// BEST PRACTICES:
// 1. Wrap context consumption in a dedicated custom hook (useAlertLevel)
//    to encapsulate the context object and validate provider presence.
// 2. Keep context values focused so unrelated updates do not re-render consumers.

// ADVANTAGES:
// 1. Eliminates prop drilling cleanly across multiple component layers.
// 2. Custom hook wrapper provides clear error boundaries and clean imports.

// DISADVANTAGES:
// 1. Every consumer re-renders whenever the context value reference changes.
// 2. Not a replacement for high-frequency state stores.

// use : React 19's use() hook to consume context
const AlertLevelContext = createContext(null);

function AlertLevelProvider({ children }) {
  const [alertLevel, setAlertLevel] = useState('LOW');

  return (
    <AlertLevelContext value={{ alertLevel, setAlertLevel }}>
      {children}
    </AlertLevelContext>
  );
}

// Custom Hook encapsulating context consumption
function useAlertLevel() {
  const context = use(AlertLevelContext);
  if (!context) {
    throw new Error('useAlertLevel must be used within an AlertLevelProvider');
  }
  return context;
}

// Child Component 1
function Starship({ name }) {
  const { alertLevel } = useAlertLevel();
  const isHigh = alertLevel === 'HIGH';

  return (
    <div className="my-3 rounded border border-slate-700 bg-slate-800/70 p-4">
      <h4 className="font-semibold text-slate-200">{name}</h4>
      <p className="mt-1 text-sm text-slate-300">
        Alert Status:{' '}
        <strong className={isHigh ? 'text-red-400' : 'text-emerald-400'}>
          {alertLevel}
        </strong>
      </p>
    </div>
  );
}

// Child Component 2
function EmergencyControl() {
  const { setAlertLevel } = useAlertLevel();

  return (
    <div className="mb-4 flex flex-wrap gap-3">
      <button
        onClick={() => setAlertLevel('HIGH')}
        className="rounded bg-red-600 px-4 py-2 font-semibold text-white transition hover:bg-red-500"
      >
        RED ALERT
      </button>
      <button
        onClick={() => setAlertLevel('LOW')}
        className="rounded bg-emerald-600 px-4 py-2 font-semibold text-white transition hover:bg-emerald-500"
      >
        STAND DOWN
      </button>
    </div>
  );
}

function GalaxyEmergencySystem() {
  return (
    <AlertLevelProvider>
      <div className="w-full max-w-lg rounded-lg border-2 border-amber-400/70 bg-slate-900/70 p-6 text-slate-100">
        <h2 className="mb-4 text-xl font-bold text-amber-400">Galactic Command Center</h2>
        <EmergencyControl />
        <Starship name="Starship Vanguard" />
        <Starship name="Starship Horizon" />
      </div>
    </AlertLevelProvider>
  );
}

export default GalaxyEmergencySystem;
