'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { Character, Attributes } from '@/lib/types'
import { getCharacter, updateCharacter } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBar } from './status-bar'
import { AttributeDisplay } from './attribute-display'
import { HistorySection } from './history-section'
import { InventorySection } from './inventory-section'
import { NotesSection } from './notes-section'
import { ArrowLeft, User, Heart, Brain, Pencil, Skull } from 'lucide-react'
import Link from 'next/link'

interface CharacterSheetProps {
  characterId: string
}

export function CharacterSheet({ characterId }: CharacterSheetProps) {
  const router = useRouter()
  const [character, setCharacter] = useState<Character | null>(null)
  const [mounted, setMounted] = useState(false)
  const [lastSaved, setLastSaved] = useState<Date | null>(null)

  useEffect(() => {
    setMounted(true)
    const char = getCharacter(characterId)
    if (!char) {
      router.push('/')
      return
    }
    setCharacter(char)
  }, [characterId, router])

  const saveCharacter = useCallback((updates: Partial<Character>) => {
    if (!character) return
    const updated = updateCharacter(characterId, updates)
    if (updated) {
      setCharacter(updated)
      setLastSaved(new Date())
    }
  }, [character, characterId])

  const handleHealthChange = (value: number) => {
    saveCharacter({ currentHealth: value })
  }

  const handleSanityChange = (value: number) => {
    saveCharacter({ currentSanity: value })
  }

  const handleAttributeChange = (attr: keyof Attributes, value: number) => {
    if (!character) return
    saveCharacter({
      attributes: {
        ...character.attributes,
        [attr]: value,
      },
    })
  }

  const handleHistoryChange = (field: string, value: string) => {
    saveCharacter({ [field]: value })
  }

  const handleNotesChange = (notes: string) => {
    saveCharacter({ notes })
  }

  if (!mounted || !character) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Carregando ficha...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="icon" className="hover:bg-secondary">
                <Link href="/">
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <Skull className="w-8 h-8 text-primary" />
                <div>
                  <h1 className="text-xl md:text-2xl font-bold tracking-wider text-foreground">
                    NOITE SEM FIM
                  </h1>
                  <p className="text-xs text-muted-foreground tracking-wide">
                    Ficha de Agente
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {lastSaved && (
                <span className="text-xs text-muted-foreground hidden sm:block">
                  Salvo as {lastSaved.toLocaleTimeString('pt-BR')}
                </span>
              )}
              <Button asChild variant="outline" size="sm" className="border-border hover:bg-secondary">
                <Link href={`/editar/${characterId}`}>
                  <Pencil className="w-4 h-4 mr-2" />
                  Editar
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Character Header */}
          <Card className="bg-dossier border-dossier-border overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Photo */}
              <div className="md:w-48 h-48 md:h-auto bg-secondary/50 flex-shrink-0">
                {character.photo ? (
                  <img
                    src={character.photo}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="w-20 h-20 text-muted-foreground/50" />
                  </div>
                )}
              </div>

              {/* Info */}
              <CardContent className="flex-1 p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="col-span-2">
                    <div className="text-xs text-muted-foreground mb-1">Nome</div>
                    <div className="text-xl font-bold text-foreground tracking-wide">
                      {character.name || 'Sem Nome'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Profissao</div>
                    <div className="text-foreground">
                      {character.occupation || '-'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Idade</div>
                    <div className="text-foreground">{character.age} anos</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Altura</div>
                    <div className="text-foreground">{character.height || '-'}</div>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>

          {/* Status Bars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatusBar
              label="VIDA"
              current={character.currentHealth}
              max={character.maxHealth}
              color="health"
              icon={<Heart className="w-5 h-5" />}
              onChange={handleHealthChange}
            />
            <StatusBar
              label="SANIDADE"
              current={character.currentSanity}
              max={character.maxSanity}
              color="sanity"
              icon={<Brain className="w-5 h-5" />}
              onChange={handleSanityChange}
            />
          </div>

          {/* Attributes */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                ATRIBUTOS PRINCIPAIS
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AttributeDisplay
                attributes={character.attributes}
                onChange={handleAttributeChange}
              />
            </CardContent>
          </Card>

          {/* History */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                HISTORIA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <HistorySection
                origin={character.origin}
                currentObjective={character.currentObjective}
                significantEvents={character.significantEvents}
                terrorRelation={character.terrorRelation}
                onChange={handleHistoryChange}
              />
            </CardContent>
          </Card>

          {/* Inventory */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                INVENTARIO
              </CardTitle>
            </CardHeader>
            <CardContent>
              <InventorySection
                characterId={characterId}
                inventory={character.inventory}
                onUpdate={() => {
                  const updated = getCharacter(characterId)
                  if (updated) setCharacter(updated)
                }}
              />
            </CardContent>
          </Card>

          {/* Notes */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                ANOTACOES
              </CardTitle>
            </CardHeader>
            <CardContent>
              <NotesSection
                notes={character.notes}
                onChange={handleNotesChange}
              />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
