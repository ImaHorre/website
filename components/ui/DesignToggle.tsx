"use client";

import { useDesign } from '@/lib/design-context'
import { Palette, Eye } from 'lucide-react'

export function DesignToggle() {
  const { version, setVersion, isV2, isV21 } = useDesign()

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-3">
      <div className="flex items-center gap-2 mb-2">
        <Palette className="w-4 h-4 text-gray-600" />
        <span className="text-sm font-medium text-gray-700">Design Version</span>
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setVersion('current')}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
            version === 'current'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Current
        </button>
        <button
          onClick={() => setVersion('v2')}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
            isV2
              ? 'bg-purple-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          V2
        </button>
        <button
          onClick={() => setVersion('v21')}
          className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
            isV21
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          V2.1
        </button>
      </div>

      <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
        <Eye className="w-3 h-3" />
        <span>Compare designs</span>
      </div>
    </div>
  )
}