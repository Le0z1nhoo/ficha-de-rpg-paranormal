'use client'

import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

interface HistorySectionProps {
  origin: string
  currentObjective: string
  significantEvents: string
  terrorRelation: string
  onChange: (field: string, value: string) => void
}

export function HistorySection({
  origin,
  currentObjective,
  significantEvents,
  terrorRelation,
  onChange,
}: HistorySectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label className="text-muted-foreground text-sm">Origem</Label>
        <Textarea
          value={origin}
          onChange={(e) => onChange('origin', e.target.value)}
          placeholder="De onde vem o personagem?"
          className="bg-input border-border text-foreground min-h-32 resize-none"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-muted-foreground text-sm">Objetivo Atual</Label>
        <Textarea
          value={currentObjective}
          onChange={(e) => onChange('currentObjective', e.target.value)}
          placeholder="Qual o objetivo atual?"
          className="bg-input border-border text-foreground min-h-32 resize-none"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-muted-foreground text-sm">Eventos Marcantes</Label>
        <Textarea
          value={significantEvents}
          onChange={(e) => onChange('significantEvents', e.target.value)}
          placeholder="Eventos que marcaram a vida"
          className="bg-input border-border text-foreground min-h-32 resize-none"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-muted-foreground text-sm">Relacao com o Terror</Label>
        <Textarea
          value={terrorRelation}
          onChange={(e) => onChange('terrorRelation', e.target.value)}
          placeholder="Como se relaciona com o paranormal?"
          className="bg-input border-border text-foreground min-h-32 resize-none"
        />
      </div>
    </div>
  )
}
