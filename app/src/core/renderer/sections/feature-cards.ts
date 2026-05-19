import type { SectionRenderer } from '../render-section'

export const renderFeatureCards: SectionRenderer = (section) => {
  const p = section.props as Record<string, unknown>
  const items = (p.items as Array<{ icon: string; title: string; description: string }>) || []
  const columns = Number(p.columns) || 3

  if (items.length === 0) return ''

  return `
<section class="section" style="text-align:center;">
  <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(${columns},1fr);gap:1.5rem;">
    ${items
      .map(
        (item) => `
    <div style="background:#fff;border-radius:0.75rem;padding:1.5rem;box-shadow:0 1px 3px rgba(0,0,0,0.06);border:1px solid #E5E7EB;transition:box-shadow 0.3s;">
      <div style="font-size:2rem;margin-bottom:1rem;">${escape(item.icon)}</div>
      <h3 style="font-size:1.125rem;font-weight:600;margin-bottom:0.5rem;">${escape(item.title)}</h3>
      <p style="font-size:0.875rem;color:#6B7280;line-height:1.6;">${escape(item.description)}</p>
    </div>`,
      )
      .join('')}
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
