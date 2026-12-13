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
      <a className="brand" href={`${basePath}/`} aria-label="TIC-80, inicio">TIC-80</a>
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
        <a className={`nav-section-link${isDocumentation ? ' is-active' : ''}`} href={`${basePath}/learn/`} aria-current={isDocumentation ? 'page' : undefined}>Documentación</a>
      </nav>
      <a className="official-link" href={isDocumentation ? 'https://tic80.com/learn' : 'https://www.tic80.com'} target="_blank" rel="noreferrer">
        tic80.com <span aria-hidden="true">↗</span>
      </a>
    </header>
  )
}
