'use client'

import { Character } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { User, FileText, Pencil, Trash2, Heart, Brain } from 'lucide-react'
import Link from 'next/link'

interface CharacterCardProps {
  character: Character
  onDelete: (id: string) => void
}

export function CharacterCard({ character, onDelete }: CharacterCardProps) {
  const healthPercent = (character.currentHealth / character.maxHealth) * 100
  const sanityPercent = (character.currentSanity / character.maxSanity) * 100

  return (
    <Card className="bg-dossier border-dossier-border hover:border-primary/50 transition-all duration-300 overflow-hidden group">
      <CardContent className="p-0">
        {/* Photo Section */}
        <div className="relative h-48 bg-secondary/50 flex items-center justify-center overflow-hidden">
          {character.photo ? (
            <img
              src={character.photo}
              alt={character.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <User className="w-20 h-20 text-muted-foreground/50" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dossier to-transparent" />
        </div>

        {/* Info Section */}
        <div className="p-4 space-y-4">
          {/* Name & Occupation */}
          <div>
            <h3 className="text-lg font-bold text-foreground truncate tracking-wide">
              {character.name || 'Sem Nome'}
            </h3>
            <p className="text-sm text-muted-foreground truncate">
              {character.occupation || 'Sem Ocupacao'}
            </p>
          </div>

          {/* Status Bars */}
          <div className="space-y-2">
            {/* Health */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-health">
                  <Heart className="w-3 h-3" />
                  Vida
                </span>
                <span className="text-health">
                  {character.currentHealth} / {character.maxHealth}
                </span>
              </div>
              <div className="h-2 bg-health-bg rounded-full overflow-hidden">
                <div
                  className="h-full bg-health transition-all duration-300 rounded-full"
                  style={{ width: `${healthPercent}%` }}
                />
              </div>
            </div>

            {/* Sanity */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-sanity">
                  <Brain className="w-3 h-3" />
                  Sanidade
                </span>
                <span className="text-sanity">
                  {character.currentSanity} / {character.maxSanity}
                </span>
              </div>
              <div className="h-2 bg-sanity-bg rounded-full overflow-hidden">
                <div
                  className="h-full bg-sanity transition-all duration-300 rounded-full"
                  style={{ width: `${sanityPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button asChild className="flex-1 bg-primary hover:bg-primary/80 text-primary-foreground">
              <Link href={`/ficha/${character.id}`}>
                <FileText className="w-4 h-4 mr-1" />
                Abrir
              </Link>
            </Button>
            <Button asChild variant="outline" size="icon" className="border-border hover:bg-secondary">
              <Link href={`/editar/${character.id}`}>
                <Pencil className="w-4 h-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="border-destructive/50 hover:bg-destructive hover:text-destructive-foreground"
              onClick={() => onDelete(character.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
