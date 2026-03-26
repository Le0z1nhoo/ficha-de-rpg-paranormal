import { CharacterSheet } from '@/components/character-sheet'

interface CharacterSheetPageProps {
  params: Promise<{ id: string }>
}

export default async function CharacterSheetPage({ params }: CharacterSheetPageProps) {
  const { id } = await params
  return <CharacterSheet characterId={id} />
}
