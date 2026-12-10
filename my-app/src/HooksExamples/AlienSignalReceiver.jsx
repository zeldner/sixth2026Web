// Ilya Zeldner
import React, { useState, useEffect } from 'react';

// --- EXPLANATION ---
// useEffect synchronizes a component with an external system
// (timers, network subscriptions, browser APIs, DOM events).
// In this example, we simulate receiving alien signals over time.
// The effect sets up a timer to append random signal packets every 2 seconds
// and cleans up the interval automatically on unmount or dependency change.
// -------------------
// USAGE SCENARIOS:
// 1. Subscribing to intervals, WebSockets, or browser event listeners.
// 2. Synchronizing component state with external data sources.
// -------------------
// BEST PRACTICES:
// 1. Always return a cleanup function to prevent memory leaks.
// 2. Keep state updater functions (prev => next) strictly pure without
//    side effects like clearInterval inside them (React StrictMode runs them twice).
// 3. Derive boolean flags (such as isBufferFull) during render instead of
//    duplicating them in separate state variables.

// ADVANTAGES:
// 1. Declarative lifecycle management tied to reactive dependencies.
// 2. Automatic cleanup before re-running the effect or unmounting.

// DISADVANTAGES:
// 1. Overused for data transformations that should simply be calculated during render.
// 2. Missing or incorrect dependencies can cause stale closures or infinite loops.

function AlienSignalReceiver() {
  const [signalData, setSignalData] = useState('');
  const [maxLength, setMaxLength] = useState(50);

  // Derived state computed directly during render
  const isBufferFull = signalData.length >= maxLength;

  useEffect(() => {
    if (isBufferFull) {
      return;
    }

    console.log(`Establishing connection (Limit: ${maxLength} chars)...`);

    const intervalId = setInterval(() => {
      const newData = Math.random().toString(36).substring(7);

      // Pure state updater: calculates the next string without side effects
      setSignalData(prevData => {
        if (prevData.length >= maxLength) {
          return prevData;
        }
        return prevData + newData + ' ';
      });
    }, 2000);

    return () => {
      console.log('Disconnecting signal...');
      clearInterval(intervalId);
    };
  }, [maxLength, isBufferFull]);

  return (
    <div className="w-full max-w-xl rounded-lg border border-purple-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-4 text-xl font-bold text-purple-400">Alien Signal Receiver</h2>

      {/* CONTROL PANEL */}
      <div className="mb-5 rounded-md border border-slate-700 bg-slate-800/80 p-4">
        <div className="mb-2 flex items-center justify-between">
          <label className="font-semibold text-slate-200">
            Buffer Size Limit: <span className="text-purple-400">{maxLength}</span> chars
          </label>
          <button
            onClick={() => setSignalData('')}
            className="rounded bg-slate-700 px-3 py-1 text-xs font-semibold text-slate-200 transition hover:bg-slate-600"
          >
            Clear Buffer
          </button>
        </div>

        <input
          type="range"
          min="20"
          max="200"
          step="10"
          value={maxLength}
          onChange={(e) => {
            setMaxLength(Number(e.target.value));
            setSignalData('');
          }}
          className="w-full cursor-pointer accent-purple-500"
        />
        <p className="mt-2 text-xs text-slate-400">
          Changing maxLength restarts useEffect cleanly after running its cleanup function.
        </p>
      </div>

      {/* DATA DISPLAY */}
      <p className="min-h-20 break-all rounded bg-black p-3 font-mono text-sm text-emerald-400">
        {signalData || 'Waiting for signal...'}
      </p>

      {isBufferFull && (
        <p className="mt-3 text-sm font-bold text-amber-400">
          Buffer Full ({signalData.length}/{maxLength}). Connection Halted.
        </p>
      )}
    </div>
  );
}

export default AlienSignalReceiver;
