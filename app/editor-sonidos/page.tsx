import { Tic80Guide } from '@/components/tic80-guide'
import screen from '@/data/editor-graficos.json'

export default function SoundEditorPage() {
  return <Tic80Guide screen={{ ...screen, pantalla: 'Editor de sonidos' }} />
}
