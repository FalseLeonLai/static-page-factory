import type { SectionRenderer } from '../render-section'

export const renderScreenshots: SectionRenderer = (section) => {
  const p = section.props as Record<string, unknown>
  const items = (p.items as Array<{ imageUrl: string; caption: string }>) || []
  const columns = Number(p.columns) || 2

  if (items.length === 0) return ''

  return `
<section class="section" style="background:#F9FAFB;text-align:center;">
  <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(${columns},1fr);gap:1rem;">
    ${items
      .map(
        (item) => `
    <div>
      ${item.imageUrl ? `<img src="${escape(item.imageUrl)}" alt="${escape(item.caption)}" style="width:100%;border-radius:0.5rem;box-shadow:0 4px 6px rgba(0,0,0,0.07);border:1px solid #E5E7EB;">` : '<div style="width:100%;aspect-ratio:16/9;background:#E5E7EB;border-radius:0.5rem;"></div>'}
      <p style="font-size:0.875rem;color:#6B7280;margin-top:0.5rem;">${escape(item.caption)}</p>
    </div>`,
      )
      .join('')}
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
