"use client"

import React, { createContext, useContext } from 'react'

interface DesignContextType {
  version: 'v21'
}

const DesignContext = createContext<DesignContextType | undefined>(undefined)

export function DesignProvider({ children }: { children: React.ReactNode }) {
  return (
    <DesignContext.Provider value={{ version: 'v21' }}>
      {children}
    </DesignContext.Provider>
  )
}

export function useDesign() {
  const context = useContext(DesignContext)
  if (!context) {
    throw new Error('useDesign must be used within a DesignProvider')
  }
  return context
}
