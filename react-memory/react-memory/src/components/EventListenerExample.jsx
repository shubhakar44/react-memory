import { useState, useEffect, useRef } from 'react'

function EventListenerExample() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })
  const [keyPresses, setKeyPresses] = useState([])
  const [isListening, setIsListening] = useState(true)
  const [leakyListenerCount, setLeakyListenerCount] = useState(0)
  
  // Ref to store the event handler so we can remove it later
  const keyHandlerRef = useRef(null)

  // Example 1: Properly detached event listener with cleanup
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    // Add event listener
    window.addEventListener('resize', handleResize)
    
    // Cleanup function - this is the "detached" part
    // The event listener is properly removed when component unmounts
    return () => {
      window.removeEventListener('resize', handleResize)
      console.log('Resize event listener cleaned up!')
    }
  }, []) // Empty dependency array means this runs once on mount

  // Example 2: Conditional event listener with manual cleanup
  useEffect(() => {
    if (!isListening) return

    const handleKeyPress = (event) => {
      setKeyPresses(prev => [
        ...prev.slice(-9), // Keep only last 10 key presses
        {
          key: event.key,
          timestamp: new Date().toLocaleTimeString(),
          code: event.code
        }
      ])
    }

    // Store the handler in ref so we can remove it later
    keyHandlerRef.current = handleKeyPress
    
    document.addEventListener('keydown', handleKeyPress)
    console.log('Keydown event listener added')

    return () => {
      if (keyHandlerRef.current) {
        document.removeEventListener('keydown', keyHandlerRef.current)
        console.log('Keydown event listener cleaned up!')
      }
    }
  }, [isListening])

  // Example 3: Demonstrating what happens WITHOUT proper cleanup (memory leak)
  const createLeakyListener = () => {
    const leakyHandler = () => {
      console.log(`Leaky listener ${leakyListenerCount + 1} fired!`)
    }
    
    // This creates a memory leak because we never remove this listener
    document.addEventListener('click', leakyHandler)
    setLeakyListenerCount(prev => prev + 1)
    
    console.warn(`Created leaky listener #${leakyListenerCount + 1} - this will NOT be cleaned up!`)
  }

  // Manual cleanup function for the conditional listener
  const toggleKeyListener = () => {
    setIsListening(prev => !prev)
  }

  const clearKeyPresses = () => {
    setKeyPresses([])
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Event Listener Examples</h1>

      <div className="card" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffeaa7' }}>
        <h2 style={{ color: '#856404' }}>⚠️ Example: Memory Leak Demo</h2>
        <p style={{ color: '#856404' }}>
          This demonstrates what happens when you DON'T clean up event listeners.
        </p>
        
        <button 
          onClick={createLeakyListener}
          style={{
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            marginBottom: '1rem'
          }}
        >
          Create Leaky Click Listener ({leakyListenerCount} created)
        </button>
        <p> Search for V8EventListeners in the memory tab' heap snapshoot comparision</p>
    
      </div>
    </div>
  )
}

export default EventListenerExample