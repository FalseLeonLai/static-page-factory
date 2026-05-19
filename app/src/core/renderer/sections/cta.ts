import type { SectionRenderer } from '../render-section'

export const renderCta: SectionRenderer = (section) => {
  const p = section.props as Record<string, string>
  const title = p.title || '立即开始使用'
  const description = p.description || ''
  const buttonText = p.buttonText || '立即咨询'
  const buttonLink = p.buttonLink || '#'

  return `
<section class="section" style="background:#4F46E5;text-align:center;border-radius:1rem;margin:2rem 1.5rem;padding:5rem 1.5rem;">
  <div style="max-width:600px;margin:0 auto;">
    <h2 style="font-size:clamp(1.5rem,3vw,1.875rem);font-weight:700;color:#fff;margin-bottom:1rem;">${escape(title)}</h2>
    ${description ? `<p style="font-size:1rem;color:#C7D2FE;margin-bottom:2rem;">${escape(description)}</p>` : ''}
    <a href="${buttonLink}" style="display:inline-block;padding:1rem 2.5rem;background:#fff;color:#4F46E5;font-weight:600;border-radius:0.5rem;font-size:1.125rem;text-decoration:none;">${escape(buttonText)}</a>
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
