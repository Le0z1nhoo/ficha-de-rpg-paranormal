'use client'

import { Button } from '@/components/ui/button'
import { Minus, Plus } from 'lucide-react'

interface StatusBarProps {
  label: string
  current: number
  max: number
  color: 'health' | 'sanity'
  icon: React.ReactNode
  onChange: (newValue: number) => void
}

export function StatusBar({ label, current, max, color, icon, onChange }: StatusBarProps) {
  const percent = max > 0 ? (current / max) * 100 : 0
  
  const colorClasses = {
    health: {
      bar: 'bg-health',
      bg: 'bg-health-bg',
      text: 'text-health',
    },
    sanity: {
      bar: 'bg-sanity',
      bg: 'bg-sanity-bg',
      text: 'text-sanity',
    },
  }

  const handleDecrease = () => {
    onChange(Math.max(0, current - 1))
  }

  const handleIncrease = () => {
    onChange(Math.min(max, current + 1))
  }

  return (
    <div className="bg-secondary/30 rounded-lg p-4 border border-border">
      <div className="flex items-center justify-between mb-3">
        <div className={`flex items-center gap-2 ${colorClasses[color].text}`}>
          {icon}
          <span className="font-bold tracking-wide">{label}</span>
        </div>
        <div className={`font-bold ${colorClasses[color].text}`}>
          {current} / {max}
        </div>
      </div>
      
      <div className={`h-4 ${colorClasses[color].bg} rounded-full overflow-hidden mb-3`}>
        <div
          className={`h-full ${colorClasses[color].bar} transition-all duration-300 rounded-full`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="flex items-center justify-center gap-4">
        <Button
          variant="outline"
          size="sm"
          className="border-border hover:bg-secondary"
          onClick={handleDecrease}
          disabled={current <= 0}
        >
          <Minus className="w-4 h-4 mr-1" />
          Diminuir
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-border hover:bg-secondary"
          onClick={handleIncrease}
          disabled={current >= max}
        >
          <Plus className="w-4 h-4 mr-1" />
          Aumentar
        </Button>
      </div>
    </div>
  )
}
