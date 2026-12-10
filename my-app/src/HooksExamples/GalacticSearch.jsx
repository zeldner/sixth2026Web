// Ilya Zeldner
import React, { useState, useTransition } from 'react';

// --- EXPLANATION ---
// useTransition marks state updates as non-urgent ("transitions"),
// allowing urgent updates like typing in an input to remain responsive
// while heavy UI filtering or rendering happens in the background.
// -------------------
// USAGE SCENARIOS:
// 1. Filtering or sorting large client-side datasets on user input.
// 2. Switching tabs or views where rendering the next view is CPU-intensive.
// -------------------
// BEST PRACTICES:
// 1. Keep the controlled input state urgent (outside startTransition) and
//    wrap only the heavy derived view state inside startTransition.
// 2. Use the isPending boolean to give immediate visual feedback.

// ADVANTAGES:
// 1. Prevents input keystroke lag during heavy client-side rendering.
// 2. Provides a built-in isPending flag without manual loading timers.

// DISADVANTAGES:
// 1. Cannot wrap controlled text input state directly.
// 2. Designed for CPU-bound rendering transitions (use useActionState for async actions).

const database = Array.from({ length: 5000 }, (_, i) => `Planet Sector ${i}`);

function GalacticSearch() {
  const [query, setQuery] = useState('');
  const [list, setList] = useState(database);
  const [isPending, startTransition] = useTransition();

  const handleChange = (e) => {
    const value = e.target.value;

    // 1. High Priority: Update input immediately
    setQuery(value);

    // 2. Low Priority: Filter the large dataset without blocking typing
    startTransition(() => {
      const filtered = database.filter(item =>
        item.toLowerCase().includes(value.toLowerCase())
      );
      setList(filtered);
    });
  };

  return (
    <div className="w-full max-w-md rounded-lg border border-emerald-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-4 text-xl font-bold text-emerald-400">Galactic Database</h2>

      <div className="mb-3 flex items-center gap-3">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search 5,000 sectors..."
          className="w-full rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
        />
        {isPending && (
          <span className="shrink-0 text-xs font-semibold text-amber-400">
            Scanning...
          </span>
        )}
      </div>

      <p className="mb-2 text-xs text-slate-400">
        Showing top {Math.min(10, list.length)} of {list.length} matches
      </p>

      <ul className="space-y-1 rounded border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-200">
        {list.slice(0, 10).map(item => (
          <li key={item} className="border-b border-slate-800/70 py-1 last:border-none">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GalacticSearch;
