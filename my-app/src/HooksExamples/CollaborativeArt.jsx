// Ilya Zeldner
import React, { useState, useDeferredValue, useMemo } from 'react';

// --- EXPLANATION ---
// useDeferredValue accepts a value and returns a deferred copy that lags
// behind urgent updates when the CPU is busy, keeping user input responsive.
// -------------------
// USAGE SCENARIOS:
// 1. Debouncing expensive child renders driven by rapidly changing props or state.
// 2. Keeping text inputs smooth while a heavy visualization or list updates.
// -------------------
// BEST PRACTICES:
// 1. Pair with React.memo or useMemo on the heavy consumer so React can skip
//    re-rendering it while urgent input updates are processed.
// 2. Compare value !== deferredValue to visually indicate stale content.

// ADVANTAGES:
// 1. Works directly on received props or values without needing access to setState.
// 2. Adapts automatically to the user's device CPU speed (unlike fixed setTimeout).

// DISADVANTAGES:
// 1. Displays slightly stale content briefly while background rendering catches up.

function CollaborativeArt() {
  const [text, setText] = useState('');

  // deferredText lags behind text when rendering SlowArtComponent is heavy
  const deferredText = useDeferredValue(text);
  const isStale = text !== deferredText;

  return (
    <div className="w-full max-w-xl rounded-lg border-2 border-dashed border-pink-400/70 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-3 text-xl font-bold text-pink-400">Digital Canvas</h2>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type to paint..."
        className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-pink-400 focus:outline-none"
      />

      <div className="mt-4 space-y-3">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Realtime Preview (Urgent)
          </h4>
          <p className="min-h-6 font-medium text-white">{text || '...'}</p>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Complex Render (Deferred)
            </h4>
            {isStale && (
              <span className="text-xs text-amber-400">Updating canvas...</span>
            )}
          </div>
          <div className={`mt-2 transition-opacity ${isStale ? 'opacity-40' : 'opacity-100'}`}>
            <SlowArtComponent text={deferredText} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SlowArtComponent({ text }) {
  const items = useMemo(() => {
    const data = [];
    for (let i = 0; i < 2000; i++) {
      const hex = (Math.abs(Math.sin(i + 1) * 16777215) >>> 0)
        .toString(16)
        .padStart(6, '0');
      data.push(
        <span key={i} style={{ color: '#' + hex }}>
          {text}{' '}
        </span>
      );
    }
    return data;
  }, [text]);

  return (
    <div className="max-h-40 overflow-hidden rounded border border-slate-800 bg-black/60 p-2 text-xs">
      {items}
    </div>
  );
}

export default CollaborativeArt;
