import type { SectionRenderer } from '../render-section'

export const renderMetrics: SectionRenderer = (section) => {
  const p = section.props as Record<string, unknown>
  const items = (p.items as Array<{ label: string; value: string }>) || []
  const columns = Number(p.columns) || 4

  if (items.length === 0) return ''

  return `
<section class="section" style="background:#EEF2FF;text-align:center;">
  <div style="max-width:1200px;margin:0 auto;display:grid;grid-template-columns:repeat(${columns},1fr);gap:2rem;">
    ${items
      .map(
        (item) => `
    <div style="background:#fff;border-radius:0.75rem;padding:1.5rem;box-shadow:0 1px 3px rgba(0,0,0,0.08);">
      <div style="font-size:clamp(1.875rem,4vw,2.25rem);font-weight:800;color:#4F46E5;margin-bottom:0.5rem;">${escape(item.value)}</div>
      <div style="font-size:0.875rem;color:#6B7280;">${escape(item.label)}</div>
    </div>`,
      )
      .join('')}
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
