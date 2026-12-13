'use client'

import { usePathname } from 'next/navigation'
import { editorScreens } from '@/lib/editor-config'

const basePath = '/tic80'

export function Tic80Header({ isDocumentation = false }: { isDocumentation?: boolean }) {
  const pathname = usePathname()
  const currentEditor = pathname.split('/').filter(Boolean).at(-1) ?? ''

  function handleEditorChange(event: React.ChangeEvent<HTMLSelectElement>) {
    if (event.target.value) window.location.assign(`${basePath}/${event.target.value}/`)
  }

  return (
    <header className={`topbar${isDocumentation ? ' docs-topbar' : ''}`}>
      <span className="brand">TIC-80</span>
      <nav className="topbar-nav" aria-label="Secciones de la guía">
        {isDocumentation ? (
          <a className="nav-section-link" href={`${basePath}/editor-codigo/`}>Editores</a>
        ) : (
          <div className="nav-editor-group is-active">
            <label className="editor-nav-label" htmlFor="editor-navigation">Editores:</label>
            <select id="editor-navigation" className="editor-nav-select" value={currentEditor} onChange={handleEditorChange}>
              {editorScreens.map((screen) => (
                <option key={screen.slug} value={screen.slug}>{screen.label}</option>
              ))}
            </select>
          </div>
        )}
        {isDocumentation ? (
          <span className="nav-section-current" aria-current="page">Documentación</span>
        ) : (
          <a className="nav-section-link" href={`${basePath}/learn/`}>Documentación</a>
        )}
      </nav>
    </header>
  )
}
