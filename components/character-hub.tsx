'use client'

import { useState, useEffect } from 'react'
import { Character } from '@/lib/types'
import { getCharacters, deleteCharacter } from '@/lib/store'
import { CharacterCard } from './character-card'
import { Button } from '@/components/ui/button'
import { Plus, Skull, FileWarning } from 'lucide-react'
import Link from 'next/link'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export function CharacterHub() {
  const [characters, setCharacters] = useState<Character[]>([])
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setCharacters(getCharacters())
  }, [])

  const handleDelete = (id: string) => {
    setDeleteId(id)
  }

  const confirmDelete = () => {
    if (deleteId) {
      deleteCharacter(deleteId)
      setCharacters(getCharacters())
      setDeleteId(null)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Skull className="w-10 h-10 text-primary" />
              <div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-wider text-foreground">
                  NOITE SEM FIM
                </h1>
                <p className="text-sm text-muted-foreground tracking-wide">
                  Sistema de Fichas Paranormais
                </p>
              </div>
            </div>
            <Button asChild className="bg-primary hover:bg-primary/80 text-primary-foreground">
              <Link href="/criar">
                <Plus className="w-5 h-5 mr-2" />
                Criar Novo Personagem
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {characters.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <FileWarning className="w-20 h-20 text-muted-foreground/30 mb-6" />
            <h2 className="text-xl font-bold text-foreground mb-2">
              Nenhum Agente Registrado
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md">
              O dossie esta vazio. Crie seu primeiro personagem para comecar a investigacao.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/80 text-primary-foreground">
              <Link href="/criar">
                <Plus className="w-5 h-5 mr-2" />
                Criar Primeiro Personagem
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-lg font-bold text-foreground tracking-wide">
                AGENTES REGISTRADOS
              </h2>
              <p className="text-sm text-muted-foreground">
                {characters.length} {characters.length === 1 ? 'personagem' : 'personagens'} no dossie
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {characters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="bg-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-foreground">Confirmar Exclusao</AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Esta acao nao pode ser desfeita. O personagem sera permanentemente removido do dossie.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-border hover:bg-secondary">
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/80 text-destructive-foreground"
            >
              Excluir Personagem
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
