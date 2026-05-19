// 静态页面工厂 — 设计变量（Design Tokens）
// 所有视觉决策集中于此，template 和组件渲染均引用这些 token

// ── 色板 ──
export const colors = {
  primary: {
    50: '#EEF2FF',
    100: '#E0E7FF',
    200: '#C7D2FE',
    300: '#A5B4FC',
    400: '#818CF8',
    500: '#6366F1',
    600: '#4F46E5',
    700: '#4338CA',
    800: '#3730A3',
    900: '#312E81',
  },
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  white: '#FFFFFF',
  black: '#000000',
} as const

// 语义色
export const semantic = {
  primary: colors.primary[600], // 主色 = indigo-600
  primaryHover: colors.primary[700],
  primaryLight: colors.primary[50],
  text: colors.gray[800],
  textSecondary: colors.gray[500],
  bg: colors.white,
  bgAlt: colors.gray[50],
  border: colors.gray[200],
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
} as const

// ── 字体 ──
export const fonts = {
  sans: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
  mono: 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace',
  // 字号阶梯 (Tailwind 对应)
  sizes: {
    xs: '0.75rem',    // 12px
    sm: '0.875rem',   // 14px
    base: '1rem',     // 16px
    lg: '1.125rem',   // 18px
    xl: '1.25rem',    // 20px
    '2xl': '1.5rem',  // 24px
    '3xl': '1.875rem',// 30px
    '4xl': '2.25rem', // 36px
    '5xl': '3rem',    // 48px
    '6xl': '3.75rem', // 60px
  },
} as const

// ── 间距 ──
export const spacing = {
  0: '0',
  1: '0.25rem',  // 4px
  2: '0.5rem',   // 8px
  3: '0.75rem',  // 12px
  4: '1rem',     // 16px
  5: '1.25rem',  // 20px
  6: '1.5rem',   // 24px
  8: '2rem',     // 32px
  10: '2.5rem',  // 40px
  12: '3rem',    // 48px
  16: '4rem',    // 64px
  20: '5rem',    // 80px
  24: '6rem',    // 96px
} as const

// ── 圆角 ──
export const borderRadius = {
  none: '0',
  sm: '0.25rem',   // 4px
  DEFAULT: '0.5rem', // 8px
  md: '0.75rem',   // 12px
  lg: '1rem',      // 16px
  xl: '1.5rem',    // 24px
  full: '9999px',
} as const

// ── 阴影 ──
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
} as const

// ── 布局 ──
export const layout = {
  maxWidth: '1200px',
  sectionPaddingY: '5rem',     // 组件区块上下内边距
  sectionPaddingX: '1.5rem',   // 组件区块左右内边距
} as const

// ── 组件视觉方案 ──

/** Hero — 首屏大面积区块，居中布局，大标题 + 副标题 + CTA */
export const heroVisual = {
  minHeight: '480px',
  titleSize: 'text-4xl md:text-5xl lg:text-6xl',
  subtitleSize: 'text-lg md:text-xl',
  subtitleColor: colors.gray[500],
  paddingTop: '6rem',
  paddingBottom: '6rem',
  bgOverlay: 'rgba(0,0,0,0.35)', // 背景图上的遮罩
  ctaPadding: 'px-8 py-4',
  ctaRounding: 'rounded-lg',
} as const

/** 指标区 — 3-4 列数据展示，大数字 + 小标签 */
export const metricsVisual = {
  columns: 4,
  valueSize: 'text-3xl md:text-4xl',
  labelSize: 'text-sm',
  labelColor: colors.gray[500],
  gap: 'gap-8',
  cardBg: colors.primary[50],
  cardRounding: 'rounded-xl',
  cardPadding: 'p-6',
} as const

/** 卖点卡片 — 3 列图标+标题+描述网格 */
export const featureCardsVisual = {
  columns: 3,
  iconSize: 'w-12 h-12',
  iconBg: colors.primary[100],
  titleSize: 'text-lg',
  descSize: 'text-sm',
  descColor: colors.gray[500],
  gap: 'gap-6',
  cardRounding: 'rounded-xl',
  cardPadding: 'p-6',
} as const

/** 图文区 — 左右交替的图片+文字区块 */
export const imageTextVisual = {
  imageRounding: 'rounded-xl',
  imageShadow: shadows.lg,
  titleSize: 'text-2xl md:text-3xl',
  bodySize: 'text-base',
  bodyColor: colors.gray[600],
  gap: 'gap-12',
} as const

/** 截图区 — 2-3 列截图网格 */
export const screenshotsVisual = {
  columns: 2,
  imageRounding: 'rounded-lg',
  imageShadow: shadows.md,
  captionSize: 'text-sm',
  captionColor: colors.gray[500],
  gap: 'gap-4',
  borderColor: colors.gray[200],
} as const

/** 技术说明 — 键值对规格表 */
export const techSpecsVisual = {
  titleSize: 'text-2xl',
  tableWidth: 'max-w-2xl',
  keyColor: colors.gray[500],
  valueColor: colors.gray[800],
  keyWidth: 'w-40',
  rowPadding: 'py-3',
  borderColor: colors.gray[100],
} as const

/** CTA — 行动号召大按钮区块 */
export const ctaVisual = {
  bg: colors.primary[600],
  bgHover: colors.primary[700],
  titleSize: 'text-2xl md:text-3xl',
  titleColor: colors.white,
  descColor: colors.primary[200],
  buttonBg: colors.white,
  buttonText: colors.primary[700],
  paddingY: '5rem',
  rounding: 'rounded-2xl',
} as const

/** Footer — 底部信息栏 */
export const footerVisual = {
  bg: colors.gray[900],
  textColor: colors.gray[400],
  headingColor: colors.white,
  linkHoverColor: colors.white,
  paddingY: '4rem',
  fontSize: 'text-sm',
  maxWidth: '1200px',
} as const
