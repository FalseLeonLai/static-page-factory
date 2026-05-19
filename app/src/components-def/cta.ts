import type { ComponentDefinition } from '@/types'

const cta: ComponentDefinition = {
  type: 'cta',
  name: 'CTA 行动号召',
  icon: '📣',
  props: [
    { key: 'title', label: '标题', type: 'text', default: '{{cta.title}}', placeholder: '如：立即开始使用' },
    { key: 'description', label: '描述', type: 'textarea', default: '{{cta.description}}', placeholder: '补充说明（可选）' },
    { key: 'buttonText', label: '按钮文字', type: 'text', default: '立即咨询', placeholder: '按钮文本' },
    { key: 'buttonLink', label: '按钮链接', type: 'url', default: '#', placeholder: 'https://...' },
  ],
  defaultVisible: true,
}

export default cta
