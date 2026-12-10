// Ilya Zeldner
import React, { useState } from 'react';

// --- THE ESSENTIALS ---
import OxygenTank from './OxygenTank';                       // useState
import AlienSignalReceiver from './AlienSignalReceiver';     // useEffect
import GalaxyEmergencySystem from './GalaxyEmergencySystem'; // useContext / use()

// --- REFS & DOM ---
import HolographicTargeting from './HolographicTargeting';   // useRef
import CloakedShip from './CloakedShip';                     // useLayoutEffect
import SecuritySystem from './SecuritySystem';               // useImperativeHandle

// --- PERFORMANCE ---
import MissileInterceptor from './MissileInterceptor';       // useMemo
import BombDefusalControl from './BombDefusalControl';       // useCallback

// --- CONCURRENCY ---
import GalacticSearch from './GalacticSearch';               // useTransition
import CollaborativeArt from './CollaborativeArt';           // useDeferredValue

// --- ADVANCED LOGIC & CUSTOM HOOKS ---
import SurgicalArmControl from './SurgicalArmControl';     // useReducer
import SpaceWalkMission from './SpaceWalkMission';           // useDebugValue + Custom Hook

// --- REACT 19 ACTIONS & ENV ---
import CrewRegistration from './CrewRegistration';           // useActionState + useFormStatus + useOptimistic
import EnvConfigDemo from './EnvConfigDemo';                 // import.meta.env (.env)

// --- REAL PROJECT ---
import AcademicPortal from '../ex6/AcademicPortal';          // The Full Login/Auth System

// Store component references rather than pre-instantiated JSX elements
// so only the currently active module is mounted and rendered.
const COMPONENTS_MAP = {
  // Basics
  '1. OxygenTank (useState)': OxygenTank,
  '2. AlienSignalReceiver (useEffect)': AlienSignalReceiver,
  '3. GalaxyEmergencySystem (useContext)': GalaxyEmergencySystem,

  // Logic & Refs
  '4. SurgicalArmControl (useReducer)': SurgicalArmControl,
  '5. HolographicTargeting (useRef)': HolographicTargeting,
  '6. CloakedShip (useLayoutEffect)': CloakedShip,
  '7. SecuritySystem (useImperativeHandle)': SecuritySystem,

  // Performance
  '8. MissileInterceptor (useMemo)': MissileInterceptor,
  '9. BombDefusalControl (useCallback)': BombDefusalControl,

  // Concurrency
  '10. GalacticSearch (useTransition)': GalacticSearch,
  '11. CollaborativeArt (useDeferredValue)': CollaborativeArt,

  // Custom & Advanced
  '12. SpaceWalkMission (Custom Hook)': SpaceWalkMission,

  // React 19 Actions & Config
  '13. CrewRegistration (React 19 Actions)': CrewRegistration,
  '14. EnvConfigDemo (.env Config)': EnvConfigDemo,

  // Final Project
  '15. AcademicPortal (Full Project)': AcademicPortal,
};

function ComponentSwitcher() {
  const [activeComponent, setActiveComponent] = useState('');

  const ActiveComponent = COMPONENTS_MAP[activeComponent];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">
        React Hooks Master Class
      </h1>

      {/* Navigation Buttons */}
      <div className="nav-container">
        {Object.keys(COMPONENTS_MAP).map(key => (
          <button
            key={key}
            onClick={() => setActiveComponent(key)}
            className={`nav-button ${activeComponent === key ? 'active' : ''}`}
          >
            {key}
          </button>
        ))}
      </div>

      {/* Active Component Display Area */}
      <div className="simulation-window">
        {ActiveComponent ? (
          <ActiveComponent />
        ) : (
          <div className="placeholder-content">
            <h3>System Ready</h3>
            <p>Select a module from the control panel above.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ComponentSwitcher;
