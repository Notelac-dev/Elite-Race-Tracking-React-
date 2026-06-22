import { Routes, Route, useLocation } from 'react-router-dom'
import { NavigationProvider, useNav } from './context/NavigationContext'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Overview from './pages/Overview'
import Splits from './pages/Splits'

function AppContent() {
  const { isFadingOut, direction, didNavigate } = useNav()
  const location = useLocation()

  const activePage = location.pathname === '/splits' ? 'splits' : 'overview'

  let animClass = 'page-fade-in'
  if (didNavigate) {
    if (isFadingOut) {
      animClass = direction === 'right' ? 'exit-left' : 'exit-right'
    } else {
      animClass = direction === 'right' ? 'enter-right' : 'enter-left'
    }
  }

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      <Header activePage={activePage} />
      <Sidebar activePage={activePage} />
      <div key={location.pathname} className={animClass}>
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/splits" element={<Splits />} />
        </Routes>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  )
}
