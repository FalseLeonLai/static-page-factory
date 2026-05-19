import type { SectionRenderer } from '../render-section'

export const renderImageText: SectionRenderer = (section) => {
  const p = section.props as Record<string, string>
  const title = p.title || ''
  const body = p.body || ''
  const imageUrl = p.imageUrl || ''
  const imagePosition = p.imagePosition || 'left'

  const isLeft = imagePosition === 'left'

  return `
<section class="section">
  <div style="max-width:1200px;margin:0 auto;display:flex;flex-direction:${isLeft ? 'row' : 'row-reverse'};align-items:center;gap:3rem;flex-wrap:wrap;">
    <div style="flex:1;min-width:280px;">
      ${imageUrl ? `<img src="${escape(imageUrl)}" alt="${escape(title)}" style="width:100%;border-radius:0.75rem;box-shadow:0 10px 25px rgba(0,0,0,0.1);">` : '<div style="width:100%;aspect-ratio:16/9;background:#E5E7EB;border-radius:0.75rem;display:flex;align-items:center;justify-content:center;color:#9CA3AF;">图片</div>'}
    </div>
    <div style="flex:1;min-width:280px;">
      <h2 style="font-size:clamp(1.5rem,3vw,1.875rem);font-weight:700;margin-bottom:1rem;">${escape(title)}</h2>
      <p style="font-size:1rem;color:#4B5563;line-height:1.8;">${escape(body)}</p>
    </div>
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
