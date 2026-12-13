'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkBreaks from 'remark-breaks'
import { editorImageSize } from '@/lib/editor-config'
import { Tic80Header } from '@/components/tic80-header'

type Hotspot = {
  x: number
  y: number
  w: number
  h: number
  titulo: string
  descr: string
  link?: string
}

type ScreenConfig = {
  pantalla: string
  descr: string
  imagen: string
  interactivos: Hotspot[]
}

const basePath = '/tic80'

function resolveHotspotLink(link?: string) {
  if (!link) return '#informacion'

  const slug = link.replace(/^\//, '').replace(/\.html$/, '')
  if (['editor-consola', 'editor-codigo', 'editor-graficos', 'editor-mapas', 'editor-sonidos', 'editor-musica'].includes(slug)) {
    return `${basePath}/${slug}/`
  }

  return '#informacion'
}

export function Tic80Guide({ screen }: { screen: ScreenConfig }) {
  const [selected, setSelected] = useState<Hotspot | null>(null)
  const [descriptionExpanded, setDescriptionExpanded] = useState(false)
  const isMapEditor = screen.pantalla === 'Editor de mapas'

  return (
    <main className="guide-shell">
      <Tic80Header />

      <section className="workspace" aria-label={`Guía interactiva: ${screen.pantalla}`}>
        <div className="editor-stage">
          <div className="stage-label"><span className="status-dot" /> TIC-80 <span>/</span> {isMapEditor ? 'MAP EDITOR' : 'SPRITE EDITOR'}</div>
          <h1 className="screen-title">{screen.pantalla}</h1>
          <div className="image-frame" style={{ aspectRatio: `${editorImageSize.width} / ${editorImageSize.height}` }}>
            <img className="editor-image" src={screen.imagen} alt={isMapEditor ? 'Editor de mapas de TIC-80: grilla de tiles verde con una zona de agua y una casa de ladrillo.' : 'Interfaz del editor de gráficos de TIC-80 con herramientas, área de dibujo y paleta de colores.'} />
            {screen.interactivos.map((hotspot, index) => (
              <a
                key={`${hotspot.titulo}-${index}`}
                className={`hotspot${selected === hotspot ? ' is-selected' : ''}`}
                href={resolveHotspotLink(hotspot.link)}
                aria-label={`${hotspot.titulo}: ${hotspot.descr}`}
                aria-current={selected === hotspot ? 'location' : undefined}
                style={{
                  left: `${(hotspot.x / editorImageSize.width) * 100}%`,
                  top: `${(hotspot.y / editorImageSize.height) * 100}%`,
                  width: `${(hotspot.w / editorImageSize.width) * 100}%`,
                  height: `${(hotspot.h / editorImageSize.height) * 100}%`,
                }}
                onMouseEnter={() => setSelected(hotspot)}
                onFocus={() => setSelected(hotspot)}
                onClick={() => setSelected(hotspot)}
              />
            ))}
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
            <span className="panel-eyebrow">{selected ? 'ÁREA SELECCIONADA' : 'ÁREA INTERACTIVA'}</span>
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
