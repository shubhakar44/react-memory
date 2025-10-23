import { Link } from 'react-router-dom'

function Navigation() {
  return (
    <nav style={{
      padding: '1rem',
      borderBottom: '1px solid #ccc',
      marginBottom: '2rem'
    }}>
      <div style={{
        display: 'flex',
        gap: '2rem',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <Link 
          to="/" 
          style={{
            textDecoration: 'none',
            color: '#646cff',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          Home
        </Link>
        <Link 
          to="/events" 
          style={{
            textDecoration: 'none',
            color: '#646cff',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          Event Listeners
        </Link>
        <Link 
          to="/dom-retained" 
          style={{
            textDecoration: 'none',
            color: '#646cff',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          DOM Retained
        </Link>
         <Link 
          to="/global-cache" 
          style={{
            textDecoration: 'none',
            color: '#646cff',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          Global Cache
        </Link>
      </div>
    </nav>
  )
}

export default Navigation