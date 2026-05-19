import type { SectionConfig, FieldMapping } from '@/types'
import type { SectionRenderer } from '../render-section'

export const renderHero: SectionRenderer = (section) => {
  const p = section.props as Record<string, string>
  const title = p.title || '产品落地页'
  const subtitle = p.subtitle || ''
  const ctaText = p.ctaText || '立即咨询'
  const ctaLink = p.ctaLink || '#'
  const bgImage = p.backgroundImage || ''
  const alignment = p.alignment === 'left' ? 'flex-start' : 'center'
  const textAlign = p.alignment === 'left' ? 'left' : 'center'

  const bgStyle = bgImage
    ? `background:linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)),url(${bgImage}) center/cover`
    : 'background:linear-gradient(135deg,#4F46E5,#818CF8)'

  return `
<section class="section" style="${bgStyle};min-height:480px;display:flex;align-items:${alignment};justify-content:center;text-align:${textAlign};color:#fff;padding-top:6rem;padding-bottom:6rem;">
  <div style="max-width:800px;width:100%;">
    <h1 style="font-size:clamp(2.25rem,5vw,3.75rem);font-weight:800;line-height:1.2;margin-bottom:1.5rem;">${escape(title)}</h1>
    ${subtitle ? `<p style="font-size:1.125rem;opacity:0.9;margin-bottom:2rem;max-width:600px;margin-left:auto;margin-right:auto;">${escape(subtitle)}</p>` : ''}
    <a href="${ctaLink}" style="display:inline-block;padding:1rem 2.5rem;background:#fff;color:#4F46E5;font-weight:600;border-radius:0.5rem;font-size:1.125rem;text-decoration:none;transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">${escape(ctaText)}</a>
  </div>
</section>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
