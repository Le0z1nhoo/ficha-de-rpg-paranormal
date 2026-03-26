export interface Character {
  id: string
  name: string
  occupation: string
  age: number
  height: string
  photo: string | null
  maxHealth: number
  currentHealth: number
  maxSanity: number
  currentSanity: number
  attributes: Attributes
  origin: string
  currentObjective: string
  significantEvents: string
  terrorRelation: string
  inventory: InventoryItem[]
  notes: string
  createdAt: number
  updatedAt: number
}

export interface Attributes {
  FOR: number // Força
  AGI: number // Agilidade
  CON: number // Constituição
  INT: number // Inteligência
  CAR: number // Carisma
  PER: number // Percepção
  TEC: number // Tecnologia
}

export type ItemType = 'Arma' | 'Ferramenta' | 'Documento' | 'Item paranormal' | 'Consumível' | 'Equipamento'

export interface InventoryItem {
  id: string
  name: string
  description: string
  quantity: number
  type: ItemType
}

export const ATTRIBUTE_NAMES: Record<keyof Attributes, string> = {
  FOR: 'Força',
  AGI: 'Agilidade',
  CON: 'Constituição',
  INT: 'Inteligência',
  CAR: 'Carisma',
  PER: 'Percepção',
  TEC: 'Tecnologia',
}

export const ITEM_TYPES: ItemType[] = [
  'Arma',
  'Ferramenta',
  'Documento',
  'Item paranormal',
  'Consumível',
  'Equipamento',
]

export function createEmptyCharacter(): Omit<Character, 'id' | 'createdAt' | 'updatedAt'> {
  return {
    name: '',
    occupation: '',
    age: 25,
    height: '1.70m',
    photo: null,
    maxHealth: 32,
    currentHealth: 32,
    maxSanity: 70,
    currentSanity: 70,
    attributes: {
      FOR: 1,
      AGI: 1,
      CON: 1,
      INT: 1,
      CAR: 1,
      PER: 1,
      TEC: 1,
    },
    origin: '',
    currentObjective: '',
    significantEvents: '',
    terrorRelation: '',
    inventory: [],
    notes: '',
  }
}
