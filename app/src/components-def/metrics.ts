import type { ComponentDefinition } from '@/types'

const metrics: ComponentDefinition = {
  type: 'metrics',
  name: '指标区',
  icon: '📊',
  props: [
    {
      key: 'items',
      label: '指标列表',
      type: 'text', // 实际为数组，JSON 编辑
      default: [
        { label: '服务客户', value: '{{metrics.customers}}' },
        { label: '覆盖城市', value: '{{metrics.cities}}' },
        { label: '好评率', value: '{{metrics.rating}}' },
        { label: '年增长率', value: '{{metrics.growth}}' },
      ],
    },
    { key: 'columns', label: '列数', type: 'select', options: ['2', '3', '4'], default: '4' },
  ],
  defaultVisible: true,
}

export default metrics
