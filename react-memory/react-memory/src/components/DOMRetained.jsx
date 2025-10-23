import React, { useRef, useEffect } from 'react';

// ⚠️ GLOBAL store that will hold the reference ⚠️
// This simulates a global FocusManager, Redux state, or analytics store.
const globalDomStore = {
  retainedElement: null,
};

// Function to simulate an action that stores a DOM reference
function setGlobalRef(element) {
  // If we store the DOM element itself, it prevents GC
  globalDomStore.retainedElement = element;
  console.log('DOM Element stored globally. 😈');
}

// Function to simulate a proper cleanup (we will forget to call this!)
function clearGlobalRef() {
  if (globalDomStore.retainedElement) {
    console.log('DOM Element reference cleared. 😇');
    globalDomStore.retainedElement = null;
  }
}

function LeakyComponent() {
  const domRef = useRef(null);

  useEffect(() => {
    // 1. On Mount: Call the function that sets the global reference
    if (domRef.current) {
      setGlobalRef(domRef.current);
    }

    // 2. On Unmount (Cleanup): WE INTENTIONALLY OMIT THE CLEANUP!
    // The component is gone, but the globalDomStore still holds its DOM node.
    //
    // ❌ Correct cleanup would be:
    /*
    return () => {
        clearGlobalRef();
    };
    */
  }, []);

  return (
    <div 
      ref={domRef} 
      className="leaky-box" 
      style={{ padding: '10px', border: '1px solid red', margin: '10px 0' }}
    >
      I am the DOM node that will leak when I am removed!
    </div>
  );
}

// --- Wrapper Component to Demonstrate the Leak ---
export default function DomLeakDemo() {
  const [showComponent, setShowComponent] = React.useState(true);

  return (
    <div style={{ padding: '20px' }}>
      <h1>DOM Detached Leak Demo</h1>
      
      <button 
        onClick={() => setShowComponent(!showComponent)}
        style={{ padding: '10px 20px', backgroundColor: showComponent ? '#f44336' : '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}
      >
        {showComponent ? 'Unmount Leaky Component (Causes Leak)' : 'Mount Component'}
      </button>
      
      {showComponent && <LeakyComponent />}
      
      <div style={{ marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
        <strong>Global Store Status:</strong>
        <pre>Reference Held: {!!globalDomStore.retainedElement ? 'YES (Leak)' : 'NO (Clean)'}</pre>
        <button onClick={clearGlobalRef} disabled={!globalDomStore.retainedElement}>
            Manually Clear Leak
        </button>
      </div>
    </div>
  );
}