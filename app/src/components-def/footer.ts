import type { ComponentDefinition } from '@/types'

const footer: ComponentDefinition = {
  type: 'footer',
  name: 'Footer 页脚',
  icon: '📄',
  props: [
    { key: 'companyName', label: '公司名称', type: 'text', default: '{{footer.companyName}}', placeholder: '公司名' },
    { key: 'phone', label: '联系电话', type: 'text', default: '{{footer.phone}}', placeholder: '400-xxx-xxxx' },
    { key: 'email', label: '邮箱', type: 'text', default: '{{footer.email}}', placeholder: 'contact@example.com' },
    { key: 'copyright', label: '版权信息', type: 'text', default: `© ${new Date().getFullYear()} {{footer.companyName}}. All rights reserved.` },
  ],
  defaultVisible: true,
}

export default footer
