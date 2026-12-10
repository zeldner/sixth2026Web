// Ilya Zeldner
import React, { useState, useImperativeHandle, useRef } from 'react';

// --- EXPLANATION ---
// useImperativeHandle customizes the instance handle exposed to parent
// components when using refs, restricting access to an explicit API.
// In React 19:
// - Function components accept `ref` directly as a standard prop.
// - Wrapping components in forwardRef is no longer needed.
// -------------------
// USAGE SCENARIOS:
// 1. Exposing controlled imperative actions (focus, reset, scroll, trigger)
//    without leaking the entire underlying DOM node.
// 2. Integrating React components with imperative third-party libraries.
// -------------------
// BEST PRACTICES:
// 1. Keep declarative data flow (props and state) as your primary pattern.
// 2. Use optional chaining (ref.current?.method()) when invoking exposed methods.

// ADVANTAGES:
// 1. Encapsulates internal child state while exposing a clean command API.
// 2. Simplifies component signatures in React 19 without forwardRef boilerplate.

// DISADVANTAGES:
// 1. Breaks standard declarative top-down data flow if overused.

function ShieldGenerator({ ref }) {
  const [integrity, setIntegrity] = useState(100);

  useImperativeHandle(ref, () => ({
    // Only these methods are exposed to the parent component
    emergencyBoost: () => setIntegrity(150),
    shutdown: () => setIntegrity(0),
  }));

  return (
    <div className="mt-4 rounded border border-cyan-500/60 bg-slate-800/70 p-4">
      <h4 className="font-semibold text-cyan-300">Shield Generator</h4>
      <p className="mt-1 text-lg font-bold text-slate-100">Integrity: {integrity}%</p>
    </div>
  );
}

function SecuritySystem() {
  const shieldRef = useRef(null);

  return (
    <div className="w-full max-w-md rounded-lg border-2 border-blue-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-4 text-xl font-bold text-blue-400">Defense Control</h2>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => shieldRef.current?.emergencyBoost()}
          className="rounded bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
        >
          Boost Shields
        </button>
        <button
          onClick={() => shieldRef.current?.shutdown()}
          className="rounded bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
        >
          Shutdown
        </button>
      </div>

      <ShieldGenerator ref={shieldRef} />
    </div>
  );
}

export default SecuritySystem;
