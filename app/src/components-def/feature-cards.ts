import type { ComponentDefinition } from '@/types'

const featureCards: ComponentDefinition = {
  type: 'feature-cards',
  name: '卖点卡片',
  icon: '💎',
  props: [
    {
      key: 'items',
      label: '卡片列表',
      type: 'text',
      default: [
        { icon: '🚀', title: '高性能', description: '{{featureCards.perf}}' },
        { icon: '🔒', title: '安全可靠', description: '{{featureCards.security}}' },
        { icon: '⚡', title: '快速响应', description: '{{featureCards.speed}}' },
      ],
    },
    { key: 'columns', label: '列数', type: 'select', options: ['2', '3'], default: '3' },
  ],
  defaultVisible: true,
}

export default featureCards
