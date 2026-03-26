'use client'

import { useState, useEffect, useRef } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { StickyNote, Check } from 'lucide-react'

interface NotesSectionProps {
  notes: string
  onChange: (notes: string) => void
}

export function NotesSection({ notes, onChange }: NotesSectionProps) {
  const [localNotes, setLocalNotes] = useState(notes)
  const [saved, setSaved] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    setLocalNotes(notes)
  }, [notes])

  const handleChange = (value: string) => {
    setLocalNotes(value)
    setSaved(false)

    // Debounced auto-save
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      onChange(value)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 500)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Registre pistas, acontecimentos da campanha, ideias e estrategias.
        </p>
        {saved && (
          <span className="text-xs text-chart-3 flex items-center gap-1">
            <Check className="w-3 h-3" />
            Salvo
          </span>
        )}
      </div>
      
      <div className="relative">
        <Textarea
          value={localNotes}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Escreva suas anotacoes aqui...

Exemplos de uso:
- Pistas encontradas durante a investigacao
- NPCs importantes e suas informacoes
- Acontecimentos relevantes da campanha
- Teorias e estrategias para o grupo
- Itens ou locais a serem explorados"
          className="bg-input border-border text-foreground min-h-64 resize-y"
        />
        <div className="absolute bottom-3 right-3 text-muted-foreground/30">
          <StickyNote className="w-6 h-6" />
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        {localNotes.length} caracteres | Salvamento automatico ativado
      </p>
    </div>
  )
}
