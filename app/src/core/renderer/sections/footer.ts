import type { SectionRenderer } from '../render-section'

export const renderFooter: SectionRenderer = (section) => {
  const p = section.props as Record<string, string>
  const companyName = p.companyName || ''
  const phone = p.phone || ''
  const email = p.email || ''
  const copyright = p.copyright || `© ${new Date().getFullYear()} ${companyName}`

  return `
<footer style="background:#111827;color:#9CA3AF;padding:4rem 1.5rem;font-size:0.875rem;">
  <div style="max-width:1200px;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:space-between;gap:2rem;">
    <div>
      <h3 style="color:#fff;font-size:1rem;margin-bottom:0.75rem;">${escape(companyName)}</h3>
      ${phone ? `<p style="margin-bottom:0.25rem;">📞 ${escape(phone)}</p>` : ''}
      ${email ? `<p>✉️ ${escape(email)}</p>` : ''}
    </div>
    <div style="text-align:right;">
      <p>${escape(copyright)}</p>
    </div>
  </div>
</footer>`.trim()
}

function escape(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}
