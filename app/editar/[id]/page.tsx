import { CharacterForm } from '@/components/character-form'

interface EditCharacterPageProps {
  params: Promise<{ id: string }>
}

export default async function EditCharacterPage({ params }: EditCharacterPageProps) {
  const { id } = await params
  return <CharacterForm characterId={id} />
}
