"use client"

import React, { createContext, useContext, useState, useEffect } from 'react'

type DesignVersion = 'current' | 'v2' | 'v21' | 'v3'

interface DesignContextType {
  version: DesignVersion
  setVersion: (version: DesignVersion) => void
  isV2: boolean
  isV21: boolean
  isV3: boolean
  isCurrent: boolean
}

const DesignContext = createContext<DesignContextType | undefined>(undefined)

export function DesignProvider({ children }: { children: React.ReactNode }) {
  const [version, setVersion] = useState<DesignVersion>('current')  // Default to V1

  return (
    <DesignContext.Provider value={{
      version,
      setVersion,
      isCurrent: version === 'current',
      isV2: version === 'v2',
      isV21: version === 'v21',
      isV3: version === 'v3'
    }}>
      {/* Apply V3-specific CSS class when V3 is active */}
      <div className={version === 'v3' ? 'design-v3' : ''}>
        {children}
      </div>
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

// Helper component for conditional rendering
export function DesignVariant({
  current,
  v2,
  v21,
  v3
}: {
  current: React.ReactNode
  v2?: React.ReactNode
  v21?: React.ReactNode
  v3?: React.ReactNode
}) {
  const { version } = useDesign()

  if (version === 'v3' && v3) return <>{v3}</>
  if (version === 'v21' && v21) return <>{v21}</>
  if (version === 'v2' && v2) return <>{v2}</>
  return <>{current}</>
}

// Version Toggle Component for Testing
export function VersionToggle() {
  const { version, setVersion } = useDesign()

  if (process.env.NODE_ENV !== 'development') return null

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      zIndex: 9999,
      background: 'rgba(0,0,0,0.8)',
      color: 'white',
      padding: '10px',
      borderRadius: '6px',
      fontSize: '14px'
    }}>
      <div style={{ marginBottom: '8px', fontWeight: '600' }}>Design Version:</div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {(['current', 'v2', 'v21', 'v3'] as DesignVersion[]).map((v) => (
          <button
            key={v}
            onClick={() => setVersion(v)}
            style={{
              background: version === v ? '#0066CC' : 'transparent',
              color: 'white',
              border: '1px solid #666',
              padding: '4px 8px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            {v === 'current' ? 'V1' : v === 'v21' ? 'V2.1' : v.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}