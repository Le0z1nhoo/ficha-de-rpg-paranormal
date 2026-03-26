'use client'

import { Attributes, ATTRIBUTE_NAMES } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Minus, Plus } from 'lucide-react'

interface AttributeDisplayProps {
  attributes: Attributes
  onChange: (attr: keyof Attributes, value: number) => void
}

export function AttributeDisplay({ attributes, onChange }: AttributeDisplayProps) {
  const handleChange = (attr: keyof Attributes, delta: number) => {
    const newValue = Math.max(0, Math.min(10, attributes[attr] + delta))
    onChange(attr, newValue)
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
      {(Object.keys(attributes) as Array<keyof Attributes>).map((attr) => (
        <div
          key={attr}
          className="bg-secondary/30 rounded-lg p-3 text-center border border-border hover:border-primary/30 transition-colors"
        >
          <div className="text-xs text-muted-foreground mb-1 truncate">
            {ATTRIBUTE_NAMES[attr]}
          </div>
          <div className="text-lg font-bold text-primary mb-2">{attr}</div>
          <div className="flex items-center justify-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-secondary"
              onClick={() => handleChange(attr, -1)}
              disabled={attributes[attr] <= 0}
            >
              <Minus className="w-3 h-3" />
            </Button>
            <span className="w-8 text-center text-xl font-bold text-foreground">
              {attributes[attr]}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 hover:bg-secondary"
              onClick={() => handleChange(attr, 1)}
              disabled={attributes[attr] >= 10}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
