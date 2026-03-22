import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [screen, setScreen] = useState('landing')
  const [user, setUser] = useState(null)

  const login = (userData) => {
    setUser(userData)
    setScreen(userData.profileComplete ? 'app' : 'setup')
  }

  const completeSetup = (profileData) => {
    setUser(prev => ({ ...prev, ...profileData, profileComplete: true }))
    setScreen('app')
  }

  const logout = () => {
    // Clear ALL scroll locks before switching screen
    document.documentElement.style.cssText = ''
    document.body.style.cssText = ''
    window.scrollTo(0, 0)
    setUser(null)
    setScreen('landing')
  }

  return (
    <AppContext.Provider value={{ screen, setScreen, user, login, completeSetup, logout }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
