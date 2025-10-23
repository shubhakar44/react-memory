import React, { useState, useEffect } from 'react';

// ⚠️ GLOBAL store that acts as a cache (a GC Root) ⚠️
const globalCache = {};
let nextCacheKey = 1;

// Function to simulate fetching and caching data
function fetchAndCacheData(componentId) {
  // Create a large, unique data object for this "fetch"
  const bigDataObject = {
    id: nextCacheKey,
    source: componentId,
    timestamp: new Date().toISOString(),
    // Simulate a large payload (e.g., 5MB array)
    largePayload: new Array(500000).fill(Math.random()), 
  };
  
  // ⚠️ LEAK: Storing the large object globally without a cleanup mechanism ⚠️
  globalCache[nextCacheKey] = bigDataObject;
  nextCacheKey++;

  console.log(`Cached large object #${bigDataObject.id} globally.`);
  return bigDataObject;
}

// Function to clear the entire cache (the necessary cleanup)
function clearGlobalCache() {
  // Clear all references in the global object
  for (const key in globalCache) {
    delete globalCache[key];
  }
  nextCacheKey = 1;
  console.log("Global cache cleared. 😇");
}

function ComponentWithData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Component fetches data and it gets stored in the global cache
    setData(fetchAndCacheData('Component-A'));

    // ❌ Missing Cleanup: We don't remove our entry from the cache on unmount.
    // In a real scenario, you'd need a way to track and delete only this component's entry.

    // return () => { 
    //   // If we had a mechanism to identify and remove, we'd do it here:
    //   // delete globalCache[data.id]; 
    // };
  }, []);

  return (
    <div style={{ padding: '10px', border: '1px solid #0056b3', margin: '10px 0' }}>
      Data ID: {data?.id}, Payload Size: {data?.largePayload.length} elements.
      <br/>
      *This component's data is now stuck in the global cache.*
    </div>
  );
}

// --- Wrapper Component to Demonstrate the Leak ---
export default function GlobalCacheDemo() {
  const [componentCount, setComponentCount] = useState(0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Global Cache Leak Demo (Data Growth)</h2>
      
      <button 
        onClick={() => setComponentCount(componentCount + 1)}
        style={{ backgroundColor: '#28a745', color: 'white', marginRight: '10px' }}
      >
        Mount Component & Cache Data
      </button>

      <button 
        onClick={() => setComponentCount(0)}
        style={{ backgroundColor: '#f44336', color: 'white', marginRight: '10px' }}
      >
        Unmount All Components
      </button>

      <button 
        onClick={clearGlobalCache}
        style={{ backgroundColor: '#ffc107', color: '#333' }}
      >
        Manually Clear Global Cache
      </button>

      <div style={{ marginTop: '15px' }}>
        Total Components: {componentCount}. Total Leaked Items in Cache: {nextCacheKey - 1}
      </div>
      
      {Array.from({ length: componentCount }).map((_, index) => (
        <ComponentWithData key={index} />
      ))}
    </div>
  );
}