// Ilya Zeldner
import React, { useState, useCallback, memo, useRef, useEffect } from 'react';

// --- EXPLANATION ---
// useCallback caches a function definition between re-renders so that its
// reference remains identical (prevFn === nextFn) unless dependencies change.
// Note on React 19 & React Compiler:
// While the React Compiler can automate handler memoization in enabled projects,
// useCallback + React.memo remains a core pattern in existing codebases and
// custom hooks whenever function identity triggers child re-renders or effects.
// -------------------
// USAGE SCENARIOS:
// 1. Passing callback props to components wrapped in React.memo.
// 2. Passing functions as dependencies inside useEffect or custom hooks.
// -------------------
// BEST PRACTICES:
// 1. Pair useCallback with React.memo on the child component; without memo,
//    caching the function alone does not prevent child re-renders.

// ADVANTAGES:
// 1. Preserves referential equality of event handlers across parent renders.
// 2. Prevents unnecessary re-renders of expensive memoized subtrees.

// DISADVANTAGES:
// 1. Increases code verbosity if used without a memoized consumer.

const BombVisualizer = memo(function BombVisualizer({ label, onCutWire, isCorrect }) {
  const renderCount = useRef(0);
  const spanRef = useRef(null);

  useEffect(() => {
    renderCount.current += 1;
    if (spanRef.current) {
      spanRef.current.innerText = renderCount.current;
      spanRef.current.style.color = '#facc15';

      const timer = setTimeout(() => {
        if (spanRef.current) {
          spanRef.current.style.color = '#ffffff';
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  });

  return (
    <div
      className={`mt-4 rounded-lg border-2 border-dashed bg-slate-950 p-4 text-white ${
        isCorrect ? 'border-emerald-500' : 'border-red-500'
      }`}
    >
      <h4 className="font-semibold">{label}</h4>
      <p className="my-2 text-sm text-slate-300">
        Render Count:
        <strong ref={spanRef} className="ml-2 text-2xl font-bold text-white">
          0
        </strong>
      </p>
      <button
        onClick={onCutWire}
        className="w-full rounded bg-red-600 py-2 font-bold text-white transition hover:bg-red-500"
      >
        CUT WIRE
      </button>
    </div>
  );
});

// WITHOUT useCallback
function BadDefusal() {
  const [lightsOn, setLightsOn] = useState(true);

  // Recreated with a new function reference on every parent render
  const handleCut = () => {
    alert('BOOM! (Unstable reference)');
  };

  return (
    <div
      className={`rounded-lg border border-red-500 p-5 transition-colors duration-300 ${
        lightsOn ? 'bg-slate-800 text-slate-100' : 'bg-slate-950 text-slate-300'
      }`}
    >
      <h3 className="mb-3 text-lg font-bold text-red-400">WITHOUT useCallback</h3>

      <button
        onClick={() => setLightsOn(prev => !prev)}
        className="rounded bg-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
      >
        Toggle Lights (Triggers Re-render)
      </button>

      <BombVisualizer
        label="Unstable Bomb"
        onCutWire={handleCut}
        isCorrect={false}
      />

      <small className="mt-3 block text-xs text-slate-400">
        Toggling lights creates a new handleCut function, forcing BombVisualizer to re-render.
      </small>
    </div>
  );
}

// WITH useCallback
function GoodDefusal() {
  const [lightsOn, setLightsOn] = useState(true);

  // Cached function reference remains stable across renders
  const handleCut = useCallback(() => {
    alert('Defused! (Stable reference)');
  }, []);

  return (
    <div
      className={`rounded-lg border border-emerald-500 p-5 transition-colors duration-300 ${
        lightsOn ? 'bg-slate-800 text-slate-100' : 'bg-slate-950 text-slate-300'
      }`}
    >
      <h3 className="mb-3 text-lg font-bold text-emerald-400">WITH useCallback</h3>

      <button
        onClick={() => setLightsOn(prev => !prev)}
        className="rounded bg-slate-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-600"
      >
        Toggle Lights (Efficient)
      </button>

      <BombVisualizer
        label="Stable Bomb"
        onCutWire={handleCut}
        isCorrect={true}
      />

      <small className="mt-3 block text-xs text-slate-400">
        Toggling lights preserves handleCut reference; Render Count stays at 1.
      </small>
    </div>
  );
}

function BombDefusalControl() {
  return (
    <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2">
      <BadDefusal />
      <GoodDefusal />
    </div>
  );
}

export default BombDefusalControl;
