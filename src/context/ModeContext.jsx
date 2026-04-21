import { createContext, useContext, useState } from 'react'

const ModeContext = createContext()

export function ModeProvider({ children }) {
  const [isChaos, setIsChaos] = useState(false)

  const toggle = () => setIsChaos(prev => !prev)

  return (
    <ModeContext.Provider value={{ isChaos, toggle }}>
      {children}
    </ModeContext.Provider>
  )
}

export const useMode = () => useContext(ModeContext)
