import type { Template, FieldMapping } from '@/types'
import { resolveVars, resolveValue } from './resolve-vars'
import { renderHero } from './sections/hero'
import { renderMetrics } from './sections/metrics'
import { renderFeatureCards } from './sections/feature-cards'
import { renderImageText } from './sections/image-text'
import { renderScreenshots } from './sections/screenshots'
import { renderTechSpecs } from './sections/tech-specs'
import { renderCta } from './sections/cta'
import { renderFooter } from './sections/footer'
import type { SectionRenderer } from './render-section'

const renderers: Record<string, SectionRenderer> = {
  hero: renderHero,
  metrics: renderMetrics,
  'feature-cards': renderFeatureCards,
  'image-text': renderImageText,
  screenshots: renderScreenshots,
  'tech-specs': renderTechSpecs,
  cta: renderCta,
  footer: renderFooter,
}

/**
 * 生成完整 HTML 页面字符串
 */
export function renderPage(
  template: Template,
  row: Record<string, string>,
  mapping: FieldMapping,
  rowIndex: number,
): string {
  const theme = resolveValue(template.theme, row, mapping, rowIndex) as Template['theme']

  const sectionsHtml = template.sections
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order)
    .map((section) => {
      const renderer = renderers[section.type]
      if (!renderer) return `<!-- Unknown section type: ${section.type} -->`
      const resolvedSection = {
        ...section,
        props: resolveValue(section.props, row, mapping, rowIndex) as Record<string, unknown>,
      }
      return renderer(resolvedSection, row, mapping, rowIndex)
    })
    .join('\n')

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(String(row.title || template.name || '页面'))}</title>
  <style>
    /* Tailwind 完整 CSS 快照 — 构建时替换为实际内容 */
    /* 开发时通过 iframe 中的 CDN 加载，导出时嵌入 tw-full.css */
    ${getBaseStyles()}
  </style>
</head>
<body style="font-family:${theme.fontFamily};background:${theme.backgroundColor};color:${theme.textColor};max-width:${theme.maxWidth}px;margin:0 auto;">
${sectionsHtml}
</body>
</html>`
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function getBaseStyles(): string {
  return `
*,::before,::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
.section{padding:5rem 1.5rem}
@media(max-width:768px){.section{padding:3rem 1rem}}
`.trim()
}
