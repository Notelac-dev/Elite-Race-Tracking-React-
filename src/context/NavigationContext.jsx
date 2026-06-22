import { createContext, useContext, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const NavigationContext = createContext(null)

const ROUTES = ['/', '/splits']

export function NavigationProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isFadingOut, setIsFadingOut] = useState(false)
  const [direction, setDirection] = useState('right')
  const [didNavigate, setDidNavigate] = useState(false)

  const navigateTo = (path) => {
    if (path === location.pathname) return
    const currentIndex = ROUTES.indexOf(location.pathname)
    const targetIndex = ROUTES.indexOf(path)
    setDirection(targetIndex > currentIndex ? 'right' : 'left')
    setDidNavigate(true)
    setIsFadingOut(true)
    setTimeout(() => {
      navigate(path)
      setIsFadingOut(false)
    }, 200)
  }

  return (
    <NavigationContext.Provider value={{ navigateTo, isFadingOut, direction, didNavigate }}>
      {children}
    </NavigationContext.Provider>
  )
}

export const useNav = () => useContext(NavigationContext)
