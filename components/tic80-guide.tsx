'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'
import { editorImageSize } from '@/lib/editor-config'
import { Tic80Header } from '@/components/tic80-header'
import type { EditorScreen, InteractiveArea } from '@/components/tic80-interactive-data'

const basePath = '/tic80'
const editorSlugs = ['editor-consola', 'editor-codigo', 'editor-graficos', 'editor-mapas', 'editor-sonidos', 'editor-musica']

function resolveHotspotLink(link?: string) {
  if (!link) return undefined

  const slug = link.replace(/^\//, '').replace(/\.html$/, '')
  return editorSlugs.includes(slug) ? `${basePath}/${slug}/` : undefined
}

export function Tic80Guide({ screen }: { screen: EditorScreen }) {
  const [selected, setSelected] = useState<InteractiveArea | null>(null)
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)

  return (
    <main className="guide-shell">
      <Tic80Header />

      <section className="workspace" aria-label={`Guía interactiva: ${screen.pantalla}`}>
        <div className="editor-stage">
          <h1 className="screen-title">{screen.pantalla}</h1>
          <div className="image-frame" style={{ aspectRatio: `${editorImageSize.width} / ${editorImageSize.height}` }}>
            <img className="editor-image" src={screen.imagen} alt={screen.imagenAlt} />
            {screen.interactivos.map((hotspot, index) => {
              const href = resolveHotspotLink(hotspot.link)
              const className = `hotspot ${href ? 'hotspot-link' : 'hotspot-info'}${selected === hotspot ? ' is-selected' : ''}`
              const style = {
                left: `${(hotspot.x / editorImageSize.width) * 100}%`,
                top: `${(hotspot.y / editorImageSize.height) * 100}%`,
                width: `${(hotspot.w / editorImageSize.width) * 100}%`,
                height: `${(hotspot.h / editorImageSize.height) * 100}%`,
              }
              const accessibleName = `${hotspot.titulo}: ${hotspot.descr}`

              return href ? (
                <a
                  key={`${hotspot.titulo}-${index}`}
                  className={className}
                  href={href}
                  aria-label={accessibleName}
                  aria-current={selected === hotspot ? 'location' : undefined}
                  style={style}
                  onMouseEnter={() => setSelected(hotspot)}
                  onFocus={() => setSelected(hotspot)}
                />
              ) : (
                <button
                  key={`${hotspot.titulo}-${index}`}
                  className={className}
                  type="button"
                  aria-label={accessibleName}
                  aria-pressed={selected === hotspot}
                  style={style}
                  onMouseEnter={() => setSelected(hotspot)}
                  onFocus={() => setSelected(hotspot)}
                  onClick={() => setSelected(hotspot)}
                />
              )
            })}
          </div>
          <section className={`screen-description${descriptionExpanded ? ' is-expanded' : ''}`} aria-label="Descripción de la pantalla">
            <button
              className="screen-description-toggle"
              type="button"
              aria-expanded={descriptionExpanded}
              aria-controls="screen-description-copy"
              onClick={() => setDescriptionExpanded((expanded) => !expanded)}
            >
              <span>Descripción de la pantalla</span>
              <span className="description-toggle-mark" aria-hidden="true">{descriptionExpanded ? '−' : '+'}</span>
            </button>
            <div className="screen-description-copy markdown-content" id="screen-description-copy">
              <ReactMarkdown remarkPlugins={[remarkBreaks]}>{screen.descr}</ReactMarkdown>
            </div>
          </section>
        </div>

        <aside className="info-panel" id="informacion" aria-live="polite">
          <div className="selection-heading">
            {selected && <span className="panel-eyebrow">ÁREA SELECCIONADA</span>}
            <span className="selection-mark" aria-hidden="true">{selected ? '↗' : '＋'}</span>
          </div>
          {selected && <h2 className="selection-title">{selected.titulo}</h2>}
          <div className={`selection-description markdown-content${selected ? ' has-selection' : ''}`}>
            <ReactMarkdown remarkPlugins={[remarkBreaks]}>
              {selected?.descr ?? 'Elegí un área seleccionable de la imagen para ver su descripción'}
            </ReactMarkdown>
          </div>
        </aside>
      </section>
    </main>
  )
}
