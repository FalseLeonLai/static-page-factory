import type { ComponentDefinition } from '@/types'

const hero: ComponentDefinition = {
  type: 'hero',
  name: 'Hero 首屏',
  icon: '🏠',
  props: [
    { key: 'title', label: '标题', type: 'text', default: '产品落地页', placeholder: '输入主标题' },
    { key: 'subtitle', label: '副标题', type: 'textarea', default: '', placeholder: '输入副标题（可选）' },
    { key: 'ctaText', label: '按钮文字', type: 'text', default: '立即咨询', placeholder: '按钮文本' },
    { key: 'ctaLink', label: '按钮链接', type: 'url', default: '#', placeholder: 'https://...' },
    { key: 'backgroundImage', label: '背景图片', type: 'image-url', default: '', placeholder: '图片 URL（可选）' },
    { key: 'alignment', label: '对齐方式', type: 'select', options: ['left', 'center'], default: 'center' },
  ],
  defaultVisible: true,
}

export default hero
