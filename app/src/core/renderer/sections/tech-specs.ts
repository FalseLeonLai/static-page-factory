import type { SectionRenderer } from '../render-section'

export const renderTechSpecs: SectionRenderer = (section) => {
  const p = section.props as Record<string, unknown>
  const title = (p.title as string) || '技术规格'
  const items = (p.items as Array<{ key: string; value: string }>) || []

  if (items.length === 0) return ''

  return `
<section class="section" style="text-align:center;">
  <h2 style="font-size:1.5rem;font-weight:700;margin-bottom:2rem;">${escape(title)}</h2>
  <div style="max-width:672px;margin:0 auto;display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #F3F4F6;">
    ${items
      .map(
        (item) => `
    <div style="padding:0.75rem 1rem;border-bottom:1px solid #F3F4F6;display:flex;justify-content:space-between;">
      <span style="color:#6B7280;font-size:0.875rem;">${escape(item.key)}</span>
      <span style="font-weight:500;font-size:0.875rem;">${escape(item.value)}</span>
    </div>`,
      )
      .join('')}
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
