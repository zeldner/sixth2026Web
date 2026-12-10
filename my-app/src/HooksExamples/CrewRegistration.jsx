// Ilya Zeldner
import React, { useActionState, useOptimistic } from 'react';
import { useFormStatus } from 'react-dom';

// --- EXPLANATION ---
// React 19 introduces Actions and dedicated form hooks to replace manual
// isLoading, error, and submit state boilerplate:
// 1. useActionState(actionFn, initialState): manages async form actions,
//    returning [state, formAction, isPending].
// 2. useFormStatus(): lets child components inside a <form> read the parent
//    submission status ({ pending }) without prop drilling.
// 3. useOptimistic(state, updateFn): updates the UI immediately while an
//    async action is still in flight, rolling back automatically on failure.
// -------------------
// USAGE SCENARIOS:
// 1. Login, Registration, and User Management forms with async validation.
// 2. Instant UI feedback when adding items to a list or updating user roles.
// -------------------
// BEST PRACTICES:
// 1. Place useFormStatus inside a child component rendered within <form>.
// 2. Trigger optimistic updates inside the form action before awaiting network/storage.

// ADVANTAGES:
// 1. Eliminates separate useState flags for loading, error, and response data.
// 2. Works seamlessly with native HTML <form action={formAction}> and FormData.

// DISADVANTAGES:
// 1. Requires structuring mutations around async Action functions.

// Simulated async API call (e.g., saving user to server or localStorage)
async function registerCrewMemberApi(name, role) {
  await new Promise(resolve => setTimeout(resolve, 900));
  if (!name || name.trim().length < 2) {
    throw new Error('Crew member name must be at least 2 characters.');
  }
  return { id: Date.now(), name: name.trim(), role };
}

// Child component reading parent <form> status via useFormStatus
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {pending ? 'Registering...' : 'Add Crew Member'}
    </button>
  );
}

function CrewRegistration() {
  const [crew, setCrew] = React.useState([
    { id: 1, name: 'Capt. Reynolds', role: 'admin' },
  ]);

  // Optimistic roster updates immediately while async action runs
  const [optimisticCrew, addOptimisticMember] = useOptimistic(
    crew,
    (currentCrew, newMember) => [...currentCrew, { ...newMember, syncing: true }]
  );

  // useActionState manages form submission state, errors, and pending status
  const [formState, formAction] = useActionState(
    async (prevState, formData) => {
      const name = formData.get('name');
      const role = formData.get('role');

      // Show optimistic entry immediately
      addOptimisticMember({ id: 'temp-' + Date.now(), name: name || 'New Recruit', role });

      try {
        const savedMember = await registerCrewMemberApi(name, role);
        setCrew(prev => [...prev, savedMember]);
        return { error: null, success: `Registered ${savedMember.name} (${savedMember.role})` };
      } catch (err) {
        return { error: err.message, success: null };
      }
    },
    { error: null, success: null }
  );

  return (
    <div className="w-full max-w-lg rounded-lg border border-indigo-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-1 text-xl font-bold text-indigo-400">
        Crew Onboarding (React 19 Actions)
      </h2>
      <p className="mb-4 text-xs text-slate-400">
        Demonstrates useActionState, useFormStatus, and useOptimistic for User Management.
      </p>

      <form action={formAction} className="mb-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          name="name"
          placeholder="Full Name (min 2 chars)"
          className="flex-1 rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-indigo-400 focus:outline-none"
        />
        <select
          name="role"
          defaultValue="user"
          className="rounded border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-indigo-400 focus:outline-none"
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <SubmitButton />
      </form>

      {formState.error && (
        <p className="mb-3 rounded border border-red-500/50 bg-red-950/50 px-3 py-2 text-xs text-red-300">
          {formState.error}
        </p>
      )}
      {formState.success && (
        <p className="mb-3 rounded border border-emerald-500/50 bg-emerald-950/50 px-3 py-2 text-xs text-emerald-300">
          {formState.success}
        </p>
      )}

      <div className="rounded border border-slate-800 bg-slate-950/60 p-3">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
          Active Roster
        </h3>
        <ul className="space-y-2 text-sm">
          {optimisticCrew.map(member => (
            <li
              key={member.id}
              className="flex items-center justify-between rounded bg-slate-800/70 px-3 py-2"
            >
              <span>{member.name}</span>
              <div className="flex items-center gap-2">
                {member.syncing && (
                  <span className="text-xs text-amber-400">Syncing...</span>
                )}
                <span
                  className={`rounded px-2 py-0.5 text-xs font-semibold uppercase ${
                    member.role === 'admin'
                      ? 'bg-purple-500/20 text-purple-300'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {member.role}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CrewRegistration;
