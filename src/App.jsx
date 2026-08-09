import { Outlet } from 'react-router-dom'

// App: root component rendered by the router, simply forwards to the
// matched route's element (nested pages render via <Outlet />).
function App() {
  return <Outlet />
}

export default App