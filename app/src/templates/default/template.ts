import type { Template } from '@/types'
import { nanoid } from 'nanoid'

/**
 * 内置默认模板 — 产品落地页
 * 包含全部 8 个组件类型
 */
export const defaultTemplate: Template = {
  id: 'builtin-default',
  name: '默认产品落地页',
  theme: {
    primaryColor: '#4F46E5',
    secondaryColor: '#818CF8',
    backgroundColor: '#FFFFFF',
    textColor: '#1F2937',
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    borderRadius: 8,
    maxWidth: 1200,
  },
  sections: [
    {
      id: nanoid(),
      type: 'hero',
      visible: true,
      order: 0,
      props: {
        title: '{{hero.title}}',
        subtitle: '{{hero.subtitle}}',
        ctaText: '立即咨询',
        ctaLink: '#',
        backgroundImage: '{{hero.bgImage}}',
        alignment: 'center',
      },
    },
    {
      id: nanoid(),
      type: 'metrics',
      visible: true,
      order: 1,
      props: {
        items: [
          { label: '服务客户', value: '{{metrics.customers}}' },
          { label: '覆盖城市', value: '{{metrics.cities}}' },
          { label: '好评率', value: '{{metrics.rating}}' },
          { label: '年增长率', value: '{{metrics.growth}}' },
        ],
        columns: '4',
      },
    },
    {
      id: nanoid(),
      type: 'feature-cards',
      visible: true,
      order: 2,
      props: {
        items: [
          { icon: '🚀', title: '高性能', description: '{{featureCards.perf}}' },
          { icon: '🔒', title: '安全可靠', description: '{{featureCards.security}}' },
          { icon: '⚡', title: '快速响应', description: '{{featureCards.speed}}' },
        ],
        columns: '3',
      },
    },
    {
      id: nanoid(),
      type: 'image-text',
      visible: true,
      order: 3,
      props: {
        title: '{{imageText.title}}',
        body: '{{imageText.body}}',
        imageUrl: '{{imageText.imageUrl}}',
        imagePosition: 'left',
      },
    },
    {
      id: nanoid(),
      type: 'screenshots',
      visible: true,
      order: 4,
      props: {
        items: [
          { imageUrl: '{{screenshots.img1}}', caption: '功能截图 1' },
          { imageUrl: '{{screenshots.img2}}', caption: '功能截图 2' },
        ],
        columns: '2',
      },
    },
    {
      id: nanoid(),
      type: 'tech-specs',
      visible: true,
      order: 5,
      props: {
        title: '技术规格',
        items: [
          { key: '处理器', value: '{{techSpecs.cpu}}' },
          { key: '内存', value: '{{techSpecs.ram}}' },
          { key: '存储', value: '{{techSpecs.storage}}' },
          { key: '网络', value: '{{techSpecs.network}}' },
        ],
      },
    },
    {
      id: nanoid(),
      type: 'cta',
      visible: true,
      order: 6,
      props: {
        title: '{{cta.title}}',
        description: '{{cta.description}}',
        buttonText: '立即咨询',
        buttonLink: '#',
      },
    },
    {
      id: nanoid(),
      type: 'footer',
      visible: true,
      order: 7,
      props: {
        companyName: '{{footer.companyName}}',
        phone: '{{footer.phone}}',
        email: '{{footer.email}}',
        copyright: '{{footer.copyright}}',
      },
    },
  ],
  createdAt: Date.now(),
  updatedAt: Date.now(),
}
