// Ilya Zeldner
import React, { useRef, useState, useLayoutEffect } from 'react';

// --- EXPLANATION ---
// useLayoutEffect runs synchronously AFTER all DOM mutations
// and BEFORE the browser paints the screen.
// This lets you measure layout dimensions (width, height, scroll position)
// and apply visual adjustments before the user sees an intermediate frame.
// -------------------
// USAGE SCENARIOS:
// 1. Measuring DOM element dimensions to position tooltips, popovers, or overlays.
// 2. Preventing a 1-frame visual flicker when styles depend on layout geometry.
// -------------------
// BEST PRACTICES:
// 1. Prefer useEffect by default (99% of cases) because useLayoutEffect blocks painting.
// 2. Keep logic inside useLayoutEffect fast and lightweight.

// ADVANTAGES:
// 1. Eliminates layout jump and visual flicker during DOM measurements.
// 2. Guarantees DOM measurements reflect the latest committed render.

// DISADVANTAGES:
// 1. Synchronous execution blocks browser painting until finished.

function CloakedShip() {
  const shipRef = useRef(null);
  const [isCloaked, setIsCloaked] = useState(true);
  const [distortion, setDistortion] = useState({});

  useLayoutEffect(() => {
    // Measure the element dimensions synchronously before browser paint
    if (shipRef.current) {
      const width = shipRef.current.offsetWidth;
      if (isCloaked) {
        setDistortion({ filter: `blur(${width / 25}px)`, opacity: 0.5 });
      } else {
        setDistortion({ filter: 'none', opacity: 1 });
      }
    }
  }, [isCloaked]);

  return (
    <div className="w-full max-w-md rounded-lg border border-dashed border-slate-500 bg-slate-900/70 p-6 text-slate-100">
      <h3 className="mb-3 text-xl font-bold text-slate-200">Stealth Ship</h3>
      <button
        onClick={() => setIsCloaked(prev => !prev)}
        className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        {isCloaked ? 'De-Cloak' : 'Cloak'}
      </button>

      <div
        ref={shipRef}
        style={distortion}
        className="mt-5 flex h-24 w-52 items-center justify-center rounded bg-slate-300 font-bold text-slate-900 transition-all duration-500"
      >
        SS Phantom
      </div>
    </div>
  );
}

export default CloakedShip;
