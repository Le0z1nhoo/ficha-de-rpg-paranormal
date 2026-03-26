'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Character, createEmptyCharacter, ATTRIBUTE_NAMES, Attributes } from '@/lib/types'
import { saveCharacter, updateCharacter, getCharacter } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Save, Upload, User, Minus, Plus } from 'lucide-react'
import Link from 'next/link'

interface CharacterFormProps {
  characterId?: string
}

export function CharacterForm({ characterId }: CharacterFormProps) {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [mounted, setMounted] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState<Omit<Character, 'id' | 'createdAt' | 'updatedAt'>>(
    createEmptyCharacter()
  )

  useEffect(() => {
    setMounted(true)
    if (characterId) {
      const existing = getCharacter(characterId)
      if (existing) {
        const { id, createdAt, updatedAt, ...rest } = existing
        setFormData(rest)
      }
    }
  }, [characterId])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' || name === 'maxHealth' || name === 'maxSanity' 
        ? parseInt(value) || 0 
        : value,
    }))
  }

  const handleAttributeChange = (attr: keyof Attributes, delta: number) => {
    setFormData((prev) => ({
      ...prev,
      attributes: {
        ...prev.attributes,
        [attr]: Math.max(0, Math.min(10, prev.attributes[attr] + delta)),
      },
    }))
  }

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          photo: reader.result as string,
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    // Sync current values with max if creating new
    const dataToSave = {
      ...formData,
      currentHealth: characterId ? formData.currentHealth : formData.maxHealth,
      currentSanity: characterId ? formData.currentSanity : formData.maxSanity,
    }

    if (characterId) {
      updateCharacter(characterId, dataToSave)
    } else {
      saveCharacter(dataToSave)
    }

    router.push('/')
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
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon" className="hover:bg-secondary">
              <Link href="/">
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <h1 className="text-xl font-bold tracking-wider text-foreground">
              {characterId ? 'EDITAR AGENTE' : 'NOVO AGENTE'}
            </h1>
          </div>
        </div>
      </header>

      {/* Form */}
      <main className="container mx-auto px-4 py-8">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8">
          {/* Photo & Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Photo Upload */}
            <Card className="bg-dossier border-dossier-border">
              <CardHeader>
                <CardTitle className="text-foreground tracking-wide">FOTO</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="relative h-64 bg-secondary/50 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden border-2 border-dashed border-border hover:border-primary/50 transition-colors"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {formData.photo ? (
                    <img
                      src={formData.photo}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center text-muted-foreground">
                      <User className="w-16 h-16 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Clique para upload</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full mt-4 border-border hover:bg-secondary"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Carregar Foto
                </Button>
              </CardContent>
            </Card>

            {/* Basic Info */}
            <Card className="bg-dossier border-dossier-border md:col-span-2">
              <CardHeader>
                <CardTitle className="text-foreground tracking-wide">INFORMACOES BASICAS</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-muted-foreground">Nome</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nome do personagem"
                      className="bg-input border-border text-foreground"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="occupation" className="text-muted-foreground">Profissao/Ocupacao</Label>
                    <Input
                      id="occupation"
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      placeholder="Ocupacao"
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-muted-foreground">Idade</Label>
                    <Input
                      id="age"
                      name="age"
                      type="number"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground"
                      min={0}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-muted-foreground">Altura</Label>
                    <Input
                      id="height"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      placeholder="1.70m"
                      className="bg-input border-border text-foreground"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxHealth" className="text-muted-foreground">Vida Maxima</Label>
                    <Input
                      id="maxHealth"
                      name="maxHealth"
                      type="number"
                      value={formData.maxHealth}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground"
                      min={1}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxSanity" className="text-muted-foreground">Sanidade Maxima</Label>
                    <Input
                      id="maxSanity"
                      name="maxSanity"
                      type="number"
                      value={formData.maxSanity}
                      onChange={handleInputChange}
                      className="bg-input border-border text-foreground"
                      min={1}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Attributes */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide">ATRIBUTOS PRINCIPAIS</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                {(Object.keys(formData.attributes) as Array<keyof Attributes>).map((attr) => (
                  <div
                    key={attr}
                    className="bg-secondary/50 rounded-lg p-4 text-center border border-border"
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {ATTRIBUTE_NAMES[attr]}
                    </div>
                    <div className="text-lg font-bold text-primary mb-2">{attr}</div>
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 border-border hover:bg-secondary"
                        onClick={() => handleAttributeChange(attr, -1)}
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-8 text-center text-xl font-bold text-foreground">
                        {formData.attributes[attr]}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-7 w-7 border-border hover:bg-secondary"
                        onClick={() => handleAttributeChange(attr, 1)}
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* History */}
          <Card className="bg-dossier border-dossier-border">
            <CardHeader>
              <CardTitle className="text-foreground tracking-wide">HISTORIA</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="origin" className="text-muted-foreground">Origem</Label>
                <Textarea
                  id="origin"
                  name="origin"
                  value={formData.origin}
                  onChange={handleInputChange}
                  placeholder="De onde vem o personagem? Qual sua historia de vida?"
                  className="bg-input border-border text-foreground min-h-24"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentObjective" className="text-muted-foreground">Objetivo Atual</Label>
                <Textarea
                  id="currentObjective"
                  name="currentObjective"
                  value={formData.currentObjective}
                  onChange={handleInputChange}
                  placeholder="Qual o objetivo atual do personagem?"
                  className="bg-input border-border text-foreground min-h-24"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="significantEvents" className="text-muted-foreground">Eventos Marcantes</Label>
                <Textarea
                  id="significantEvents"
                  name="significantEvents"
                  value={formData.significantEvents}
                  onChange={handleInputChange}
                  placeholder="Quais eventos marcaram a vida do personagem?"
                  className="bg-input border-border text-foreground min-h-24"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="terrorRelation" className="text-muted-foreground">Relacao com o Terror</Label>
                <Textarea
                  id="terrorRelation"
                  name="terrorRelation"
                  value={formData.terrorRelation}
                  onChange={handleInputChange}
                  placeholder="Como o personagem se relaciona com o paranormal e o terror?"
                  className="bg-input border-border text-foreground min-h-24"
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <div className="flex justify-end gap-4">
            <Button asChild variant="outline" className="border-border hover:bg-secondary">
              <Link href="/">Cancelar</Link>
            </Button>
            <Button
              type="submit"
              className="bg-primary hover:bg-primary/80 text-primary-foreground"
              disabled={saving}
            >
              <Save className="w-4 h-4 mr-2" />
              {saving ? 'Salvando...' : 'Salvar Personagem'}
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
