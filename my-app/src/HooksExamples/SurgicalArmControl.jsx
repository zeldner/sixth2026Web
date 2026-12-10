// Ilya Zeldner
import React, { useReducer } from 'react';

// --- EXPLANATION ---
// useReducer is an alternative to useState for structured state logic.
// It uses a pure reducer function: (state, action) => newState.
// In this example, we control a surgical robotic arm with multiple
// coordinated parameters: position (x, y, z), rotation, and grip strength.
// -------------------
// USAGE SCENARIOS:
// 1. State objects with multiple interdependent sub-values.
// 2. Complex state transitions driven by explicit action types.
// -------------------
// BEST PRACTICES:
// 1. Keep the reducer function pure (never mutate state directly; return a new object).
// 2. Centralize action names in a constant object to prevent typos.

// ADVANTAGES:
// 1. Predictable state transitions centralized in one pure function.
// 2. Easy to unit-test independently of the UI component.

// DISADVANTAGES:
// 1. More boilerplate code (action types, switch statements).
// 2. Overkill for simple independent toggles or counters.

const ACTIONS = {
  MOVE: 'move',
  ROTATE: 'rotate',
  GRIP: 'grip',
  RESET: 'reset',
};

const initialState = { x: 0, y: 0, z: 0, rotation: 0, gripStrength: 0 };

function roboticArmReducer(state, action) {
  switch (action.type) {
    case ACTIONS.MOVE:
      return {
        ...state,
        x: state.x + action.payload.x,
        y: state.y + action.payload.y,
        z: state.z + action.payload.z,
      };
    case ACTIONS.ROTATE:
      return {
        ...state,
        rotation: (state.rotation + action.payload.angle) % 360,
      };
    case ACTIONS.GRIP:
      return {
        ...state,
        gripStrength: action.payload.strength,
      };
    case ACTIONS.RESET:
      return initialState;
    default:
      return state;
  }
}

function SurgicalArmControl() {
  const [state, dispatch] = useReducer(roboticArmReducer, initialState);

  return (
    <div className="w-full max-w-lg rounded-lg border border-purple-500/60 bg-slate-900/70 p-6 text-slate-100">
      <h2 className="mb-4 text-xl font-bold text-purple-400">Surgical Robotic Arm</h2>

      <div className="mb-5 grid grid-cols-3 gap-3 rounded border border-slate-700 bg-slate-800/70 p-4 text-sm">
        <div>
          <span className="block text-xs text-slate-400">Position</span>
          <strong className="font-mono text-slate-100">
            X:{state.x} Y:{state.y} Z:{state.z}
          </strong>
        </div>
        <div>
          <span className="block text-xs text-slate-400">Rotation</span>
          <strong className="font-mono text-slate-100">{state.rotation} deg</strong>
        </div>
        <div>
          <span className="block text-xs text-slate-400">Grip Strength</span>
          <strong className="font-mono text-slate-100">{state.gripStrength}%</strong>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() =>
            dispatch({ type: ACTIONS.MOVE, payload: { x: 10, y: 10, z: 10 } })
          }
          className="rounded bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Move to Target
        </button>
        <button
          onClick={() =>
            dispatch({ type: ACTIONS.ROTATE, payload: { angle: 90 } })
          }
          className="rounded bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Rotate +90 deg
        </button>
        <button
          onClick={() =>
            dispatch({ type: ACTIONS.GRIP, payload: { strength: 80 } })
          }
          className="rounded bg-indigo-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          Grip Tissue
        </button>
        <button
          onClick={() => dispatch({ type: ACTIONS.RESET })}
          className="rounded bg-red-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
        >
          EMERGENCY RESET
        </button>
      </div>
    </div>
  );
}

export default SurgicalArmControl;
