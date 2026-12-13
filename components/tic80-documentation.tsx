'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { Tic80Header } from '@/components/tic80-header'

type DocumentationItem = {
  id: string
  title: string
}

export function Tic80Documentation({
  items,
  children,
}: {
  items: DocumentationItem[]
  children: ReactNode
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (visible[0]) setActiveId(visible[0].target.id)
      },
      { rootMargin: '-16% 0px -72% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  function handleSectionChange(nextId: string) {
    setActiveId(nextId)
    document.getElementById(nextId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="docs-shell">
      <Tic80Header isDocumentation />

      <div className="docs-toolbar">
        <label htmlFor="documentation-section">Referencia</label>
        <select
          id="documentation-section"
          value={activeId}
          onChange={(event) => handleSectionChange(event.target.value)}
        >
          {items.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
      </div>

      <div className="docs-content">
        <div className="docs-intro">
          <p className="docs-kicker">TIC-80 · REFERENCIA OFICIAL</p>
          <h1>TIC-80 tiny computer</h1>
          <p className="docs-version">1.4.1 (b3dbd59) https://tic80.com (C) 2017-2026</p>
        </div>

        <nav className="docs-toc" aria-label="Table of Contents">
          <h2>Table of Contents</h2>
          <ol>
            {items.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setActiveId(item.id)}>{item.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="docs-sections">{children}</div>
      </div>
    </main>
  )
}
