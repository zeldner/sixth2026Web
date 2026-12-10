// Ilya Zeldner
import React, { useState } from 'react';

// --- EXPLANATION ---
// In Vite + React, environment variables defined in a root `.env` file
// are exposed to client-side code through `import.meta.env`.
// Only variables prefixed with `VITE_` are embedded into the bundle.
// -------------------
// USAGE SCENARIOS:
// 1. Centralizing storage keys (VITE_DB_KEY) and backend base URLs (VITE_API_URL)
//    without hardcoding strings across multiple components.
// 2. Separating environment-specific configuration (dev vs. production) from code.
// -------------------
// BEST PRACTICES:
// 1. Always provide a fallback value (|| 'default_key') in case `.env` is missing locally.
// 2. Add `.env` to `.gitignore` so local configuration is not pushed to GitHub.
// 3. Never store real production secrets in frontend `.env` files, as Vite embeds
//    them into the browser JavaScript bundle.

// ADVANTAGES:
// 1. Single source of truth for configuration values across the entire application.
// 2. Clean separation between configuration and business logic.

// DISADVANTAGES:
// 1. Client-side environment variables are visible to anyone inspecting browser DevTools.
// 2. Editing `.env` may require restarting the Vite dev server.

// Reading variables from .env with safe fallbacks
const DB_STORAGE_KEY = import.meta.env.VITE_DB_KEY || 'fallback_users_v1';
const FACULTY_ADMIN_PASS = import.meta.env.VITE_FACULTY_PASS || '';

function EnvConfigDemo() {
  const [passwordInput, setPasswordInput] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authStatus, setAuthStatus] = useState(null);

  const handleVerifyFaculty = (e) => {
    e.preventDefault();
    if (!FACULTY_ADMIN_PASS) {
      setAuthStatus({ ok: false, message: 'VITE_FACULTY_PASS is not defined in .env' });
      return;
    }

    if (passwordInput === FACULTY_ADMIN_PASS) {
      const adminSession = { username: 'Lecturer', role: 'admin' };
      sessionStorage.setItem(DB_STORAGE_KEY, JSON.stringify([adminSession]));
      setAuthStatus({
        ok: true,
        message: `Admin verified. Saved session under key "${DB_STORAGE_KEY}".`,
      });
    } else {
      setAuthStatus({ ok: false, message: 'Invalid faculty password.' });
    }
  };

  return (
    <div className="w-full max-w-lg rounded-lg border border-cyan-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-1 text-xl font-bold text-cyan-400">
        Environment Variables (.env)
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Reading configuration values via import.meta.env in Vite.
      </p>

      {/* LIVE ENV VALUES DISPLAY */}
      <div className="mb-5 space-y-2 rounded border border-slate-700 bg-slate-950/70 p-4 font-mono text-xs">
        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">import.meta.env.VITE_DB_KEY:</span>
          <span className="font-semibold text-emerald-400">{DB_STORAGE_KEY}</span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-slate-400">import.meta.env.VITE_FACULTY_PASS:</span>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-amber-400">
              {!FACULTY_ADMIN_PASS
                ? 'Undefined'
                : showPass
                  ? FACULTY_ADMIN_PASS
                  : 'Loaded (Hidden)'}
            </span>
            {FACULTY_ADMIN_PASS && (
              <button
                type="button"
                onClick={() => setShowPass(prev => !prev)}
                className="rounded border border-slate-600 bg-slate-800 px-2 py-0.5 font-sans text-[11px] font-semibold text-slate-200 transition hover:bg-slate-700"
              >
                {showPass ? 'Hide' : 'Show'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* INTERACTIVE TEST */}
      <form onSubmit={handleVerifyFaculty} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="password"
          value={passwordInput}
          onChange={(e) => setPasswordInput(e.target.value)}
          placeholder="Enter VITE_FACULTY_PASS..."
          className="flex-1 rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-500"
        >
          Test Env Auth
        </button>
      </form>

      {authStatus && (
        <p
          className={`mt-3 rounded border px-3 py-2 text-xs ${
            authStatus.ok
              ? 'border-emerald-500/50 bg-emerald-950/50 text-emerald-300'
              : 'border-red-500/50 bg-red-950/50 text-red-300'
          }`}
        >
          {authStatus.message}
        </p>
      )}
    </div>
  );
}

export default EnvConfigDemo;
