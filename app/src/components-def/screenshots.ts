import type { ComponentDefinition } from '@/types'

const screenshots: ComponentDefinition = {
  type: 'screenshots',
  name: '截图区',
  icon: '📱',
  props: [
    {
      key: 'items',
      label: '截图列表',
      type: 'text',
      default: [
        { imageUrl: '{{screenshots.img1}}', caption: '功能截图 1' },
        { imageUrl: '{{screenshots.img2}}', caption: '功能截图 2' },
      ],
    },
    { key: 'columns', label: '列数', type: 'select', options: ['2', '3'], default: '2' },
  ],
  defaultVisible: true,
}

export default screenshots
