import { Content } from 'v0-cms/react'
import { Tic80Documentation } from '@/components/tic80-documentation'
import { cms } from '@/lib/cms'

export default async function DocumentationPage() {
  const entries = await cms.getEntries('docs')
  const published = entries
    .filter((entry) => entry.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
  const items = published.map((entry) => ({
    id: `doc-${entry.slug}`,
    title: entry.title,
  }))

  return (
    <Tic80Documentation items={items}>
      {published.map((entry) => (
        <section className="docs-section" id={`doc-${entry.slug}`} key={entry.slug}>
          <h2>{entry.title}</h2>
          <Content markdown={entry.body} className="docs-markdown" />
        </section>
      ))}
    </Tic80Documentation>
  )
}
