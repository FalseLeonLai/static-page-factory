import type { ComponentDefinition } from '@/types'

const imageText: ComponentDefinition = {
  type: 'image-text',
  name: '图文区',
  icon: '🖼️',
  props: [
    { key: 'title', label: '标题', type: 'text', default: '{{imageText.title}}', placeholder: '输入标题' },
    { key: 'body', label: '正文', type: 'textarea', default: '{{imageText.body}}', placeholder: '输入正文' },
    { key: 'imageUrl', label: '图片 URL', type: 'image-url', default: '{{imageText.imageUrl}}', placeholder: 'https://...' },
    { key: 'imagePosition', label: '图片位置', type: 'select', options: ['left', 'right'], default: 'left' },
  ],
  defaultVisible: true,
}

export default imageText
