'use client'

import { Character, InventoryItem } from './types'

const STORAGE_KEY = 'rpg-characters'

export function getCharacters(): Character[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

export function getCharacter(id: string): Character | null {
  const characters = getCharacters()
  return characters.find((c) => c.id === id) || null
}

export function saveCharacter(character: Omit<Character, 'id' | 'createdAt' | 'updatedAt'>): Character {
  const characters = getCharacters()
  const now = Date.now()
  const newCharacter: Character = {
    ...character,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }
  characters.push(newCharacter)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(characters))
  return newCharacter
}

export function updateCharacter(id: string, updates: Partial<Character>): Character | null {
  const characters = getCharacters()
  const index = characters.findIndex((c) => c.id === id)
  if (index === -1) return null

  characters[index] = {
    ...characters[index],
    ...updates,
    updatedAt: Date.now(),
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(characters))
  return characters[index]
}

export function deleteCharacter(id: string): boolean {
  const characters = getCharacters()
  const filtered = characters.filter((c) => c.id !== id)
  if (filtered.length === characters.length) return false
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
  return true
}

export function addInventoryItem(characterId: string, item: Omit<InventoryItem, 'id'>): InventoryItem | null {
  const character = getCharacter(characterId)
  if (!character) return null

  const newItem: InventoryItem = {
    ...item,
    id: crypto.randomUUID(),
  }
  character.inventory.push(newItem)
  updateCharacter(characterId, { inventory: character.inventory })
  return newItem
}

export function updateInventoryItem(
  characterId: string,
  itemId: string,
  updates: Partial<InventoryItem>
): InventoryItem | null {
  const character = getCharacter(characterId)
  if (!character) return null

  const index = character.inventory.findIndex((i) => i.id === itemId)
  if (index === -1) return null

  character.inventory[index] = {
    ...character.inventory[index],
    ...updates,
  }
  updateCharacter(characterId, { inventory: character.inventory })
  return character.inventory[index]
}

export function deleteInventoryItem(characterId: string, itemId: string): boolean {
  const character = getCharacter(characterId)
  if (!character) return false

  const filtered = character.inventory.filter((i) => i.id !== itemId)
  if (filtered.length === character.inventory.length) return false

  updateCharacter(characterId, { inventory: filtered })
  return true
}
