import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Home from './components/Home'
import EventListenerExample from './components/EventListenerExample'
import DOMRetained from './components/DOMRetained'
import GlobalCache from './components/GlobalCache'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<EventListenerExample />} />
          <Route path="/dom-retained" element={<DOMRetained />} />
          <Route path="/global-cache" element={<GlobalCache />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
