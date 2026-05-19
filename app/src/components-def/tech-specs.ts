import type { ComponentDefinition } from '@/types'

const techSpecs: ComponentDefinition = {
  type: 'tech-specs',
  name: '技术说明',
  icon: '📋',
  props: [
    { key: 'title', label: '标题', type: 'text', default: '技术规格', placeholder: '输入区块标题' },
    {
      key: 'items',
      label: '规格列表',
      type: 'text',
      default: [
        { key: '处理器', value: '{{techSpecs.cpu}}' },
        { key: '内存', value: '{{techSpecs.ram}}' },
        { key: '存储', value: '{{techSpecs.storage}}' },
      ],
    },
  ],
  defaultVisible: true,
}

export default techSpecs
