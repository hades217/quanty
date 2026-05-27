# Quanty · 量小白 — Design System

> 参考 **ElevenLabs** 的视觉语言，为「散户量化助手」项目定制的设计规范。
> 版本：v0.2 · 日期：2026-05-27 · 配套 PRD.md

## 品牌身份速览

| 项 | 内容 |
|---|---|
| 产品名（英文） | **Quanty** |
| 产品名（中文） | **量小白** |
| 主 Slogan（中） | 懂金融的 AI 朋友 |
| 主 Slogan（英） | Quant for the rest of us |
| 副 Slogan（中） | 不预测，只整理 |
| 副 Slogan（英） | We don't predict — we explain |
| CTA Slogan（中） | 让数据替你看市场 |
| CTA Slogan（英） | Let the data watch the market |
| 域名（主） | quanty.ai |
| 域名（备） | quanty.app · liangxiaobai.com · quanty.cn |
| 品牌主色 | 翠绿 `#10B981`（仅 Logo / 吉祥物 / 营销物料） |
| 品牌辅色 | 炭黑 `#1F2937` · 暖白 `#FAFAF9` |
| Logo（产品端） | **Q-Candle**（几何字母标，§14） |
| Logo（营销端） | **小白头**（吉祥物头像，§14） |
| 吉祥物 | **量小白 Bai**（§15） |

### 品牌人格

| 是 | 不是 |
|---|---|
| 像同事一样平等说话 | 像分析师一样高高在上 |
| 会承认"这个我不确定" | 永远斩钉截铁 |
| 解释 > 结论 | 只给结论不解释 |
| 用比喻让小白懂 | 堆术语显得专业 |
| 偶尔自嘲（"量小白也不全懂"） | 高冷 |

### 衍生命名（未来扩展）

- 浏览器插件：**Quanty Lens**（在网页上放大信号）
- AI 助手：**Quanty Brain**
- 每日简报：**Quanty Brief**
- 策略广场：**Quanty Lab**
- 付费版：**Quanty Pro**

---

## 0. 设计哲学

### 0.1 三句话总结

1. **克制是底色** —— UI 是数据的容器，不与数据抢戏。
2. **黑即是高级** —— 深色模式默认；色彩只用于「语义」（涨跌、利好/利空、风险等级）。
3. **数字优先** —— 字体、间距、对齐都服务于「让数字易读、可比、可信」。

### 0.2 借鉴 ElevenLabs 的什么

| ElevenLabs 特征 | 在 Stocks 的应用 |
|---|---|
| 近黑背景 + 高对比白字 | 主背景 `#0A0A0A`，正文 `#FAFAFA` |
| 单色 + 极克制的强调色 | 中性灰阶为主，语义色只在数据/状态上出现 |
| 1px 半透明边框替代阴影 | 卡片、输入框、表格分隔线均用 `rgba(255,255,255,0.08)` |
| 大量留白 + 低信息密度 | 看板默认 24px+ 间距；详情页 32px |
| 顶部半透明导航 + backdrop-blur | App Shell 使用同样模式 |
| 白底黑字的主 CTA | Primary Button 反色（深色模式下白底黑字） |
| Söhne/Inter 风格的几何 sans-serif | Body 使用 Inter；数字使用 tabular figures |
| 偶尔的径向渐变作为氛围背景 | 仅在登录页 / 营销页使用，App 内禁用 |

### 0.3 不借鉴的部分

ElevenLabs 是「内容生成」产品，可以纯极简。**Stocks 是「数据密集型」产品**，必须额外定义：

- **语义色谱**（涨跌、情感、风险）—— 比 ElevenLabs 更丰富
- **表格与图表规范**
- **数字字体处理**（tabular nums、千分位、对齐）
- **风险前置的视觉模式**（任何利好同屏标红色风险）

---

## 1. 色彩系统

### 1.1 中性色阶（深色模式默认）

```
名称              Hex        用途
─────────────────────────────────────────────────────────
bg/canvas        #0A0A0A    页面底色（接近纯黑，不刺眼）
bg/surface       #111111    卡片、Modal 背景
bg/elevated      #1A1A1A    Hover 态、Dropdown、Popover
bg/inset         #050505    输入框背景（比 canvas 更深）

border/subtle    rgba(255,255,255,0.06)   细分隔
border/default   rgba(255,255,255,0.10)   卡片、输入框边框
border/strong    rgba(255,255,255,0.16)   Hover 边框

fg/primary       #FAFAFA    主文字、数字
fg/secondary     #A1A1AA    次要文字、标签
fg/tertiary      #71717A    辅助文字、placeholder
fg/disabled      #52525B    禁用态
```

**浅色模式**（V0.2 提供，非必须）：
```
bg/canvas        #FFFFFF
bg/surface       #FAFAFA
bg/elevated      #F4F4F5
fg/primary       #0A0A0A
fg/secondary     #52525B
border/default   rgba(0,0,0,0.08)
```

### 1.2 语义色 —— 涨跌（核心）

> ⚠️ 必须支持「中国/亚洲」与「欧美」两套配色，用户偏好可切换（设置项）。

#### 亚洲配色（默认，红涨绿跌）

```
up/strong        #FF3B30    大涨 (> +3%)
up/default       #FF453A    上涨
up/subtle        rgba(255,69,58,0.12)    上涨背景色块

down/strong      #00C896    大跌 (< -3%)
down/default     #34D399    下跌
down/subtle      rgba(52,211,153,0.12)   下跌背景色块

flat             #71717A    平盘 / 接近 0%
```

#### 欧美配色（用户可切换，绿涨红跌）

```
up/strong        #16A34A
up/default       #22C55E
up/subtle        rgba(34,197,94,0.12)

down/strong      #DC2626
down/default     #EF4444
down/subtle      rgba(239,68,68,0.12)
```

### 1.3 语义色 —— 情感（新闻、Reddit、链上）

> 情感色独立于涨跌色，**永远是红=利空，绿=利好**（与全球情绪研究惯例一致），避免与涨跌色冲突。

```
sentiment/bullish       #10B981    利好（情感分 > 0.3）
sentiment/bullish-bg    rgba(16,185,129,0.10)

sentiment/neutral       #71717A    中性（-0.3 ~ 0.3）
sentiment/neutral-bg    rgba(113,113,122,0.10)

sentiment/bearish       #F43F5E    利空（情感分 < -0.3）
sentiment/bearish-bg    rgba(244,63,94,0.10)
```

**关键决策**：当涨跌用「亚洲配色」时，**情感色与价格色会撞色**（都是红表示不同含义）。解决方式：

- 价格 / 涨跌：使用**实心色块 + 数字**
- 情感：使用**圆点 + 文字标签**（如 `● 利好`、`● 利空`）
- 永远附带文字，不让用户靠颜色单独判断

### 1.4 语义色 —— 风险与状态

```
risk/critical      #DC2626    严重风险（财报临近 + 负面新闻 + 估值过高）
risk/warning       #F59E0B    一般风险（单一信号）
risk/info          #3B82F6    提示信息
risk/success       #10B981    系统成功状态（订阅成功等）
```

### 1.5 品牌色 vs App 装饰色（关键规则）

Quanty 有两套互不重叠的色系，**严格物理隔离**：

#### A. 品牌识别色（只在 Logo / 吉祥物 / 营销页 / 邮件 / 社交物料）

```
brand/green        #10B981    Quanty 主品牌色（翠绿，Logo & 吉祥物高亮）
brand/ink          #1F2937    辅色 · 炭黑（吉祥物描边、营销标题）
brand/cream        #FAFAF9    辅色 · 暖白（吉祥物脸、营销背景）
brand/glow         rgba(16,185,129,0.06)    营销页径向氛围渐变
```

#### B. App 内"品牌色"（深色 UI 内的视觉锚点）

```
app/accent         #FAFAFA    纯白（Primary 按钮、Logo 在深色 UI 内的呈现）
```

#### ⚠️ 翠绿 #10B981 与下跌色的撞色冲突

- 亚洲配色下：下跌色 `#34D399`、欧美配色下：上涨色 `#22C55E`，二者都很接近品牌绿
- **解决方案**：App 内**完全禁用翠绿装饰**。当数据区出现绿色时，用户的认知是"涨/跌/利好"，**不是"品牌"**
- Logo 在 App 顶栏出现时，缩成 24px 灰度版（白色 Q-Candle，蜡烛部分降饱和为 `#FAFAFA`），避免与表格里的涨跌绿打架
- 完整翠绿版 Logo 只出现在：登录页、营销页、404 页、Onboarding、Email、社交平台头像

**禁止清单**：

- ❌ App 内部使用紫色 / 蓝色 / 翠绿作为"主题色"装饰
- ❌ 数据区出现 #10B981（让位给语义绿 #34D399 或 #22C55E）
- ❌ 营销页的翠绿渗透进 App（导航栏、卡片、按钮一律不染色）

**唯一例外**：吉祥物「量小白」眉毛的翠绿 K 线（§15），即便出现在 App 的空状态 / 错误页里，因为吉祥物本身就是"品牌物料"，与数据区有视觉隔离（吉祥物不进表格）。

---

## 2. 字体系统

### 2.1 字体族

```css
--font-sans: "Inter", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
--font-mono: "JetBrains Mono", "SF Mono", "Menlo", monospace;
--font-serif: "Source Serif 4", "Songti SC", serif;  /* 仅营销页大标题 */
```

- **Inter**：与 ElevenLabs 视觉接近，CJK 自动 fallback 到苹方 / 微软雅黑
- **JetBrains Mono**：所有数字、代码、ticker（`AAPL`、`BTC/USDT`）
- **Source Serif**：仅在营销页 Hero 标题使用一次（如 "懂金融的 AI 朋友"），App 内不使用

### 2.2 数字字体特殊处理

```css
.tabular {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1, "zero" 1;
}
```

**所有股价、涨跌幅、情感分数、成交量必须使用 `.tabular`**，确保等宽对齐。

### 2.3 排版阶梯（Type Scale）

| Token | Size | Line-height | Weight | 用途 |
|---|---|---|---|---|
| `display-2xl` | 60px | 1.05 | 600 | 营销页 Hero |
| `display-xl` | 48px | 1.1 | 600 | 营销页副标题 |
| `display-lg` | 36px | 1.15 | 600 | App 内大数字（如自选股总市值） |
| `heading-xl` | 28px | 1.2 | 600 | 页面标题 |
| `heading-lg` | 22px | 1.3 | 600 | 卡片标题 |
| `heading-md` | 18px | 1.4 | 600 | 区块标题 |
| `heading-sm` | 15px | 1.4 | 600 | 列表项标题 |
| `body-lg` | 16px | 1.6 | 400 | 正文（详情页） |
| `body-md` | 14px | 1.55 | 400 | 正文（默认） |
| `body-sm` | 13px | 1.5 | 400 | 辅助文字 |
| `caption` | 12px | 1.4 | 500 | 标签、时间戳 |
| `overline` | 11px | 1.3 | 600 | 全大写标签，letter-spacing: 0.08em |

### 2.4 数字阶梯（独立）

数字尺寸独立于文字，并强制 `tabular-nums`：

| Token | Size | Weight | 用途 |
|---|---|---|---|
| `num-hero` | 56px | 600 | 自选股总览大数字 |
| `num-xl` | 36px | 600 | 详情页当前价 |
| `num-lg` | 24px | 500 | 卡片主数字（涨跌幅） |
| `num-md` | 16px | 500 | 列表数字 |
| `num-sm` | 13px | 500 | 表格密集数字 |

### 2.5 行高与字距

- **段落正文**：line-height 1.6，letter-spacing 0
- **标题**：line-height 1.15–1.3，letter-spacing -0.01em（轻微紧凑，更现代）
- **大写 / overline**：letter-spacing 0.08em
- **数字**：letter-spacing -0.01em（避免「视觉过松」）

---

## 3. 间距系统

### 3.1 基础单位：4px

ElevenLabs 偏向 8 倍数，但金融场景信息密度更高，采用 **4 倍数 + 8 倍数混合**：

```
spacing-0     0px
spacing-1     4px      最小内边距（icon 与文字间）
spacing-2     8px      紧凑组件
spacing-3     12px     表格单元格、列表项
spacing-4     16px     默认卡片内边距
spacing-5     20px
spacing-6     24px     卡片间距、区块间距
spacing-8     32px     页面区块间距
spacing-10    40px
spacing-12    48px     页面顶部留白
spacing-16    64px     营销页区块间距
spacing-24    96px     营销页 Hero 留白
```

### 3.2 容器与布局

```
container/sm     640px    Modal 内容
container/md     960px    详情页主体
container/lg     1200px   看板主体
container/xl     1440px   全宽看板（含侧边栏）
container/full   100%     图表全屏
```

App Shell 布局：
```
[左侧栏 240px] [主内容区 flex-1] [右侧详情抽屉 400px (可选)]
```

### 3.3 响应式断点

```
sm:   640px    手机横屏 / 小平板
md:   768px    平板
lg:   1024px   笔记本（App 主要断点）
xl:   1280px   桌面
2xl:  1536px   大屏
```

**移动端策略**：MVP 阶段，App 内复杂看板**不做完整移动适配**，只做「关键阅读场景」（每日简报、新闻列表、标的详情页）的移动优化。

---

## 4. 圆角

参考 ElevenLabs 偏向「小圆角」的克制感：

```
radius/none      0       表格、分隔线
radius/sm        4px     标签、Tag、小按钮
radius/md        6px     按钮、输入框、小卡片（默认）
radius/lg        8px     卡片
radius/xl        12px    Modal、大卡片
radius/2xl       16px    Hero 区块
radius/full      9999px  圆形（头像、Pill 标签）
```

**禁止**：超过 16px 的大圆角（除非是 Pill）。卡片不要做成「玩具感」。

---

## 5. 边框与阴影

### 5.1 边框（首选）

ElevenLabs 风格：**优先用边框做层次，少用阴影**。

```css
border/subtle    1px solid rgba(255,255,255,0.06)
border/default   1px solid rgba(255,255,255,0.10)
border/strong    1px solid rgba(255,255,255,0.16)
border/focus     1px solid #FAFAFA    /* 输入框 focus */
```

### 5.2 阴影（少用）

仅在「真的浮起来」的元素上使用：Dropdown、Popover、Toast、Modal。

```css
shadow/sm    0 1px 2px rgba(0,0,0,0.4)
shadow/md    0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06)
shadow/lg    0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08)
shadow/xl    0 16px 64px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)
```

**禁止**：彩色阴影、glow 效果（除非是「告警闪烁」等明确语义动画）。

---

## 6. 组件规范

### 6.1 按钮（Button）

| Variant | 背景 | 文字 | 边框 | Hover | 用途 |
|---|---|---|---|---|---|
| Primary | `#FAFAFA` | `#0A0A0A` | none | bg→`#E4E4E7` | 主 CTA（"添加自选股"、"生成简报"） |
| Secondary | transparent | `#FAFAFA` | `border/default` | border→`border/strong`, bg→`bg/elevated` | 次级操作 |
| Ghost | transparent | `#FAFAFA` | none | bg→`bg/elevated` | 工具栏、表格行内按钮 |
| Destructive | transparent | `#F43F5E` | `1px solid rgba(244,63,94,0.3)` | bg→`rgba(244,63,94,0.1)` | 删除自选股 |

**尺寸**：

| Size | Height | Padding-X | Font | Radius |
|---|---|---|---|---|
| sm | 28px | 10px | 13px | 6px |
| md | 36px | 14px | 14px | 6px |
| lg | 44px | 18px | 15px | 8px |

**禁止**：渐变背景按钮、阴影按钮、彩色「彩虹」CTA。

### 6.2 卡片（Card）

```css
.card {
  background: var(--bg-surface);          /* #111111 */
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);        /* 8px */
  padding: var(--spacing-6);              /* 24px */
}

.card:hover {
  border-color: var(--border-strong);
  background: var(--bg-elevated);
  transition: all 150ms ease;
}
```

**卡片层级**：
- L1（页面背景）：`bg/canvas`
- L2（卡片）：`bg/surface` + `border/default`
- L3（卡片内嵌套）：`bg/inset`（更深，反层级）

### 6.3 输入框（Input）

```css
.input {
  height: 36px;
  padding: 0 12px;
  background: var(--bg-inset);            /* 比 surface 更深 */
  border: 1px solid var(--border-default);
  border-radius: 6px;
  font-size: 14px;
  color: var(--fg-primary);
}

.input:focus {
  border-color: var(--fg-primary);
  outline: 2px solid rgba(250,250,250,0.1);
  outline-offset: 0;
}

.input::placeholder {
  color: var(--fg-tertiary);
}
```

### 6.4 导航（Top Nav）

```css
.app-nav {
  position: sticky;
  top: 0;
  height: 56px;
  background: rgba(10,10,10,0.7);
  backdrop-filter: blur(16px) saturate(180%);
  border-bottom: 1px solid var(--border-subtle);
  padding: 0 24px;
  z-index: 50;
}
```

**结构**（从左到右）：
- Logo（小尺寸，单色）
- 主导航：看板 / 自选股 / 简报 / 策略
- 中间：全局搜索（Ctrl+K，Spotlight 风格）
- 右侧：通知 · 头像 · 设置

### 6.5 侧边栏（Sidebar）

```css
.sidebar {
  width: 240px;
  background: var(--bg-canvas);
  border-right: 1px solid var(--border-subtle);
  padding: 16px 8px;
}

.sidebar-item {
  height: 32px;
  padding: 0 12px;
  border-radius: 6px;
  font-size: 14px;
  color: var(--fg-secondary);
}

.sidebar-item:hover {
  background: var(--bg-elevated);
  color: var(--fg-primary);
}

.sidebar-item.active {
  background: var(--bg-elevated);
  color: var(--fg-primary);
  /* 不用强调色，靠 bg + 字色对比 */
}
```

### 6.6 表格（Table，金融场景核心）

```css
.table {
  width: 100%;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

.table th {
  height: 36px;
  padding: 0 12px;
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--fg-tertiary);
  border-bottom: 1px solid var(--border-default);
}

.table td {
  height: 44px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border-subtle);
}

.table tr:hover td {
  background: var(--bg-elevated);
}

/* 数字列右对齐 */
.table td.num { text-align: right; }
.table th.num { text-align: right; }
```

**涨跌单元格**：
```html
<td class="num up">+2.34%</td>
<td class="num down">-1.05%</td>
```
```css
.up { color: var(--up-default); }
.down { color: var(--down-default); }
.flat { color: var(--fg-tertiary); }
```

### 6.7 标签（Badge / Tag / Pill）

```
形状        用途                    示例
─────────────────────────────────────────────────────
Pill 圆角   情感分类、风险等级       ● 利好  ● 利空  ● 中性
方角        ticker、分组             AAPL  科技股  核心仓
徽章        计数、状态点             3 条新闻  ●（未读）
```

样式：
```css
.badge {
  height: 20px;
  padding: 0 8px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  background: rgba(255,255,255,0.06);
  color: var(--fg-secondary);
}

.badge.bullish {
  background: var(--sentiment-bullish-bg);
  color: var(--sentiment-bullish);
}

.badge.bearish {
  background: var(--sentiment-bearish-bg);
  color: var(--sentiment-bearish);
}
```

### 6.8 Modal / Dialog

```css
.modal-overlay {
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
}

.modal {
  max-width: 560px;
  background: var(--bg-surface);
  border: 1px solid var(--border-default);
  border-radius: 12px;
  box-shadow: var(--shadow-xl);
  padding: 24px;
}
```

### 6.9 Toast / 通知

- 位置：右上角，距顶 64px
- 宽度：360px
- 自动关闭：4s（成功），8s（错误）
- 不用彩色背景，仅左侧 3px 色条表示语义

---

## 7. 数据可视化规范

### 7.1 通用图表

- 库：**TradingView Lightweight Charts**（K 线）+ **ECharts**（其他）
- 主题：所有图表强制深色主题，移除默认网格线、移除默认图例

```js
// ECharts 全局配置
const chartTheme = {
  backgroundColor: 'transparent',
  textStyle: {
    fontFamily: 'Inter, sans-serif',
    color: '#A1A1AA',
  },
  grid: {
    borderColor: 'rgba(255,255,255,0.06)',
    top: 24, right: 16, bottom: 32, left: 48,
  },
  xAxis: {
    axisLine: { lineStyle: { color: 'rgba(255,255,255,0.10)' } },
    axisTick: { show: false },
    axisLabel: { color: '#71717A', fontSize: 11 },
  },
  yAxis: {
    splitLine: { lineStyle: { color: 'rgba(255,255,255,0.04)', type: 'dashed' } },
    axisLabel: { color: '#71717A', fontSize: 11 },
  },
};
```

### 7.2 K 线图

- **背景**：`transparent`（融入卡片）
- **涨**：使用 `up/default`，跌：`down/default`
- **十字线**：白色 `rgba(255,255,255,0.4)`，虚线
- **成交量柱**：图表底部 20% 高度，颜色与 K 线一致

### 7.3 情感曲线

- 类型：折线 + 区域填充
- 主线：`fg/primary`（白）
- 区域填充：根据情感分正负，使用 `sentiment/bullish-bg` 或 `sentiment/bearish-bg`
- 0 基线：1px dashed `border/strong`

### 7.4 情感热力图（自选股矩阵）

仿照「市场热力图」（Finviz 风格），但去掉品牌色：

- 格子颜色：根据涨跌幅 / 情感分数线性映射到 `up/subtle` → `up/strong` / `down/subtle` → `down/strong`
- 格子内：ticker（白色 14px 600） + 涨跌幅（白色 12px 500）
- 格子大小：按市值或自选股权重

### 7.5 数字展示组件（DataStat）

```html
<div class="stat">
  <div class="stat-label">恐惧贪婪指数</div>
  <div class="stat-value num-hero">38</div>
  <div class="stat-delta down">▾ 12 (24h)</div>
  <div class="stat-context">较昨日下降，市场转向恐惧</div>
</div>
```

---

## 8. 图标系统

### 8.1 库选择

**首选 Lucide**（与 ElevenLabs 风格最接近的现代线性图标库）。

### 8.2 规范

- 默认尺寸：16px / 20px / 24px
- 描边：1.5px（不用 2px，太粗）
- 颜色：继承 `currentColor`
- 不用填充图标（保持线性一致）

### 8.3 金融场景特定图标

部分图标需要自绘 SVG：
- 涨跌箭头（▴ ▾ 三角形，比 Lucide 默认的更扁平、更紧凑）
- 蜡烛图标
- 货币符号（$、₿、Ξ 等）—— 使用字体，不用图标

---

## 9. 动效

### 9.1 原则

- **快速、不打断、不炫技**
- 默认 transition：`150ms ease`
- 大区块切换：`200ms cubic-bezier(0.4, 0, 0.2, 1)`
- **禁止**：超过 400ms 的动画、视差滚动、滚动驱动的大型动画

### 9.2 数据更新动效

价格 / 数字变动时：
- 短暂 flash：背景 200ms 闪烁对应涨跌色（`up/subtle` 或 `down/subtle`）
- 数字本身不做翻牌动画（影响阅读）

### 9.3 加载状态

- 优先用 **Skeleton**（灰色占位条），不用 spinner
- Skeleton 颜色：`bg/elevated`，配合 1.5s 的微妙 shimmer 动画
- 仅在「数据真的需要等待 > 1s」时显示

---

## 10. 风险前置 UI 模式（产品独有）

PRD 5.2 要求：任何看多信号同屏附风险。需要专属组件。

### 10.1 风险胶囊（RiskCapsule）

每条新闻 / 信号下方紧贴一个胶囊：

```
┌─────────────────────────────────────────────┐
│ ⚠ 风险提示                                   │
│ • 财报日临近（4 天后）                       │
│ • PE 处于历史 90 分位                        │
└─────────────────────────────────────────────┘
```

样式：
- 背景：`rgba(245,158,11,0.06)`
- 边框左侧：3px solid `risk/warning`
- 字体：`body-sm`，`fg/secondary`
- 内边距：12px 16px
- 圆角：6px（不要太圆，保持「提示」感）

### 10.2 信号双栏（SignalCard）

任何「值得关注」的卡片必须左右双栏：

```
┌────────────────┬────────────────┐
│ ✓ 看多信号     │ ⚠ 反向考虑     │
│                │                │
│ • 3 条利好新闻 │ • 财报临近     │
│ • 情感分上升   │ • RSI 超买     │
└────────────────┴────────────────┘
```

**两栏视觉权重对等**，不能让看多栏更显眼。

### 10.3 AI 生成标记

所有 AI 生成的摘要 / 翻译必须带标签：

```html
<span class="ai-badge">AI 生成</span>
```

```css
.ai-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 18px;
  padding: 0 6px;
  font-size: 10px;
  font-weight: 500;
  color: var(--fg-tertiary);
  background: rgba(255,255,255,0.04);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
}
```

附在摘要末尾，不抢眼但用户可识别。

---

## 11. 双语支持

### 11.1 排版

- 中英文混排时插入 `<span class="latin">` 或使用 CSS：

```css
:lang(zh) {
  font-family: "Inter", "PingFang SC", "Microsoft YaHei", sans-serif;
  word-break: break-word;
}

/* 中英之间自动加空格（PangGu） */
.pangu :is(span, p, h1, h2, h3, h4) {
  /* 由 pangu.js 处理 */
}
```

### 11.2 数字与单位

- 中文界面：`市值 2.3 万亿`（中文单位）
- 英文界面：`Market Cap $2.3T`
- 数字本身保持 tabular，单位用 `fg/tertiary` 小一号显示

### 11.3 新闻原文 + 翻译

```html
<article>
  <h3 class="news-title-zh">英伟达 Q4 营收超预期，AI 数据中心同比增长 122%</h3>
  <p class="news-title-en">NVIDIA Q4 revenue beats expectations…</p>
  <p class="news-summary">[AI 中文摘要]</p>
  <span class="ai-badge">AI 生成</span>
</article>
```

中文标题大、英文原文 `fg/secondary` 小一号。

---

## 12. 浅色模式（V0.2，非必须）

**默认深色**，但提供浅色切换。Token 通过 CSS 变量在 `[data-theme="light"]` 下重写：

```css
[data-theme="light"] {
  --bg-canvas: #FFFFFF;
  --bg-surface: #FAFAFA;
  --bg-elevated: #F4F4F5;
  --fg-primary: #0A0A0A;
  --fg-secondary: #52525B;
  --border-default: rgba(0,0,0,0.08);
  /* 涨跌色保持不变（语义色与背景无关） */
}
```

**注意**：浅色模式下涨跌色饱和度需要降低，避免刺眼（亚洲红 `#FF3B30` → `#E11D48`）。

---

## 13. 实施清单（给前端用）

### 13.1 技术栈

| 项 | 选型 | 备注 |
|---|---|---|
| 框架 | Next.js 15 + App Router | PRD 已定 |
| 样式 | **Tailwind v4** | CSS variables 模式，与本设计 token 直接映射 |
| 组件库 | **shadcn/ui** | 二次定制为本设计 |
| 图标 | Lucide React | |
| 图表 | TradingView Lightweight Charts + ECharts | |
| 字体 | Inter（Google Fonts）+ JetBrains Mono | self-host |

### 13.2 CSS Variables 起点

```css
:root {
  /* Colors */
  --bg-canvas: #0A0A0A;
  --bg-surface: #111111;
  --bg-elevated: #1A1A1A;
  --bg-inset: #050505;

  --border-subtle: rgba(255,255,255,0.06);
  --border-default: rgba(255,255,255,0.10);
  --border-strong: rgba(255,255,255,0.16);

  --fg-primary: #FAFAFA;
  --fg-secondary: #A1A1AA;
  --fg-tertiary: #71717A;
  --fg-disabled: #52525B;

  /* Semantic (默认亚洲配色) */
  --up: #FF453A;
  --up-strong: #FF3B30;
  --up-bg: rgba(255,69,58,0.12);

  --down: #34D399;
  --down-strong: #00C896;
  --down-bg: rgba(52,211,153,0.12);

  --sentiment-bullish: #10B981;
  --sentiment-bearish: #F43F5E;
  --sentiment-neutral: #71717A;

  --risk-critical: #DC2626;
  --risk-warning: #F59E0B;
  --risk-info: #3B82F6;

  /* Radii */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;

  /* Spacing 略 (4 倍数) */

  /* Shadows */
  --shadow-md: 0 4px 12px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.06);
  --shadow-lg: 0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.08);
}

[data-theme="us"] {
  --up: #22C55E;
  --up-strong: #16A34A;
  --up-bg: rgba(34,197,94,0.12);
  --down: #EF4444;
  --down-strong: #DC2626;
  --down-bg: rgba(239,68,68,0.12);
}
```

### 13.3 Tailwind 配置片段

```ts
// tailwind.config.ts
export default {
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        elevated: 'var(--bg-elevated)',
        fg: {
          DEFAULT: 'var(--fg-primary)',
          secondary: 'var(--fg-secondary)',
          tertiary: 'var(--fg-tertiary)',
        },
        up: { DEFAULT: 'var(--up)', strong: 'var(--up-strong)' },
        down: { DEFAULT: 'var(--down)', strong: 'var(--down-strong)' },
      },
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
      },
    },
  },
};
```

---

## 14. Logo

Quanty 采用**双轨 Logo 策略**：产品端极简、营销端拟人化。这是 Linear / Cursor / Raycast 同款打法 —— App Logo 几何冷静，但品牌物料里有更生动的角色。

### 14.1 主标 · Q-Candle（产品端）

**用途**：App favicon、顶栏 Logo、登录页、邮件页眉、文档、B2B 场合

**视觉构成**：

- 字母 **Q** 的纯几何圆环（白色描边，描边宽度 ≈ 圆环半径的 25%）
- 原本 Q 的小尾巴**替换**为一根 45° 上扬的实心蜡烛（带细短上下影线）
- 蜡烛使用品牌翠绿 `#10B981`（完整版）或纯白 `#FAFAFA`（App 顶栏单色版）

**两个版本**：

| 版本 | 蜡烛颜色 | 用在哪 |
|---|---|---|
| 彩色版 | `#10B981` 翠绿 | 营销页、登录、邮件、社交头像、App Store 图标 |
| 单色版 | `#FAFAFA` 纯白 | App 顶栏 / 侧边栏（避免与数据区涨跌绿撞色） |

**栅格规范**：

- 最小尺寸：16px（favicon 极限） / 24px（顶栏推荐）
- 安全留白：≥ Logo 外接圆半径的 1/4
- 圆角容器（App icon）：iOS 22.37% / Android 圆形遮罩
- 容器背景：纯黑 `#0A0A0A`，**禁止**渐变背景

**禁止**：

- ❌ 在彩色背景上放彩色版（撞色）
- ❌ 把蜡烛改成红色（语义矛盾，红=下跌）
- ❌ 给 Q 加描边/阴影/光晕
- ❌ 拉伸或倾斜（要旋转就整个 Logo 一起转）

### 14.2 营销标 · 小白头（营销端）

**用途**：营销首页 Hero、社交媒体头像、贴纸、表情包、Onboarding、空状态、错误页

**视觉构成**：吉祥物「量小白」的头部裁剪，作为第二 Logo 出现。完整规格见 §15。

### 14.3 字标 · Wordmark

**用途**：邮件签名、PPT 页脚、文档水印

**规范**：

- 字体：Inter SemiBold 600，letter-spacing `-0.02em`
- 全小写 `quanty`（小写更现代、亲和；大写 QUANTY 显得过于企业）
- 颜色：深色模式纯白 `#FAFAFA`、浅色模式炭黑 `#1F2937`
- 与 logomark 横排时：mark 高度 = 字母 x-height × 1.4，间距 = x-height × 0.6

```
[●Q ]  quanty       <— logomark + wordmark 横排
[●Q]                <— 仅 logomark（App icon、favicon）
quanty              <— 仅 wordmark（文档、邮件签名）
```

### 14.4 双轨使用矩阵

| 场景 | 用哪个 Logo |
|---|---|
| App favicon / 顶栏 / 侧边栏 | Q-Candle 单色版 |
| 登录页 / 注册页 | Q-Candle 彩色版（中等尺寸） |
| 营销首页 Hero | 小白头 + Q-Candle wordmark 横排 |
| 邮件页眉 / 模板 | Q-Candle 彩色版 |
| Email Footer / 签名 | quanty wordmark |
| 社交媒体头像（Twitter/微信公众号） | 小白头 |
| App Store / Play Store 图标 | Q-Candle 彩色版 |
| 名片 / PPT | wordmark + Q-Candle |
| Onboarding / 空状态 / 404 | 小白头（带表情） |

---

## 15. 吉祥物 · 量小白 Bai

### 15.1 角色定位

> **小白不是分析师，是你隔壁工位那个研究股票研究得比你勤的同事。**

- **职业设定**：散户量小白本人，业余量化爱好者；互联网 / IT 出身，自学金融
- **性格**：友好、不严肃、好奇、爱解释；会承认"这个我不确定"，绝不斩钉截铁
- **绝不出现的台词**：
  - ❌ "我建议你买入"
  - ❌ "稳了 / 必涨 / yyds"
  - ❌ "信我，准没错"
- **常用口头禅**：
  - ✅ "我也不确定，但数据是这样说的……"
  - ✅ "这块我查了下，给你抄了笔记"
  - ✅ "这条新闻有点意思，但同时这几个风险你得知道"
  - ✅ "别问我明天涨不涨，我看历史哈"

### 15.2 形象规范

| 部位 | 规格 |
|---|---|
| 头部 | 暖白 `#FAFAF9` 椭圆/鹅卵石形，Q 版比例 1:1.2（头大身小） |
| 眼睛 | 两个黑色实心圆点，永远稍微偏下（"刚睡醒"的呆萌感） |
| 眼镜 | 方框，2px 炭黑 `#1F2937` 描边，镜片透明（无高光） |
| 眉毛（**核心识别符**） | 一根眉毛是迷你 K 线：翠绿 `#10B981` 上扬=兴奋 / 红 `#F43F5E` 下跌=担心 / 平直灰=默认 |
| 身体 | 圆角矩形/胖椭圆，省略四肢，**抱一个平板**（平板显示极简 K 线或问号） |
| 风格 | 扁平、无渐变、线条干净、有一点点笨拙 |

**绝不**画成幼稚卡通。Brief 关键词："Notion-style flat illustration + Duolingo-level expressiveness + tech newbie persona, **NOT cute mascot**"

### 15.3 八表情系统

覆盖产品里所有情绪场景，一次性把素材库做齐：

| 表情 | 形象 | 使用场景 |
|---|---|---|
| 🙂 默认 | 平静、眉毛平直灰 | 头像、空白处 |
| 😀 兴奋 | 眉毛上扬 K 线（绿）+ 张嘴 | 利好新闻、命中策略、订阅成功 |
| 😟 担心 | 眉毛下垂 K 线（红）+ 嘴抿 | 风险提示、利空新闻、价格异动告警 |
| 🤔 思考 | 单边眉毛上挑 + 平板上是"…" | 加载中、AI 思考中 |
| 😅 心虚 | 抓头 + 眼镜歪了 | "AI 也会出错"提示、免责声明 |
| 😴 休市 | 闭眼 + 平板放胸前 | 周末 / 盘后 / 维护页 |
| 🥸 装专业 | 凑近平板 + 眯眼 | "深度分析中"、回测运行 |
| 🙏 求关注 | 双手举平板 | 引导开通通知、订阅简报 |

### 15.4 场景应用

| 场景 | 怎么用小白 |
|---|---|
| 空状态（没添加自选股） | 小白举着空平板："这里还空空的，加几个 ticker 我来盯" |
| 加载状态 | 「🤔 思考」表情，平板上跑 shimmer 动画 |
| 错误页 / 404 | 「😅 心虚」+ "这页我也找不到了" |
| 每日简报头图 | 「🥸 装专业」抱平板，旁边日期 |
| AI 生成内容旁 | 16px 小白头 + "AI 生成"标签（§10.3） |
| 风险提示组件 | 「😟 担心」表情塞在 RiskCapsule 左侧 |
| 未读消息徽章 | 小白头像右上角红点 |
| 设置页配色切换 | 两个小白并排，一个绿眉毛（涨）一个红眉毛（跌），选亚洲/欧美配色 |
| Onboarding 引导 | 全程陪跑，每步出现 |

### 15.5 克制使用规则（**关键**）

App 主体是 ElevenLabs 极简语言。吉祥物到处出现会毁掉高级感。所以：

| App 区域 | 是否允许小白出现 |
|---|---|
| 看板主数据区（表格、图表、详情页主体） | ❌ 绝不出现 |
| 顶栏 / 侧边栏 / 全局导航 | ❌ 不放，Logo 用 Q-Candle |
| Modal / Dropdown / 表单 | ❌ 不放 |
| 营销首页 / 登录页 | ✅ 可以是主视觉 |
| 空状态 / 错误页 / 加载页 | ✅ 鼓励 |
| 简报头图 / Email 模板 | ✅ 鼓励 |
| Onboarding 全流程 | ✅ 鼓励 |
| 社交媒体 / 公众号 / 表情包 | ✅ 主力位 |

**铁律**：小白只在「情绪/陪伴」时刻出现，**数据时刻闭嘴**。

### 15.6 命名与衍生角色

- **昵称**：小白 / Bai / Quanty Bai
- **英文**：`Bai`（保留中文拼音，不翻译成 Whitey / Newbie，留中文味）
- **介绍语**：
  - 中文："Hi，我是小白，跟你一样在学量化。"
  - English: "Hi, I'm Bai — learning quant the hard way, just like you."

**未来衍生**（V1.0+ 团队扩展，强化"散户众生相"社区感）：

| 角色 | 形象 | 职能 |
|---|---|---|
| **小黑** | 黑脸 + 红眉毛 | 小白的"对手盘"，永远在提风险（风险提示组件专用） |
| **小灰** | 圆眼镜 + 文件夹 | 宏观先生，讲宏观新闻 / 政策时出现 |
| **小金** | 金色配饰 + 西装 | 付费版「Quanty Pro」专属，VIP 简报头像 |

### 15.7 实施路径

1. **MVP（M1–M3）**：找插画师做 **1 个主形象 + 3 表情**（默认 / 兴奋 / 担心），用于 Onboarding + 营销页 + 风险提示
2. **V0.2（M6）**：补齐 **8 表情完整 SVG**，开始做 Email 模板与社交账号视觉
3. **V1.0（M10+）**：做 **Lottie 动画版**（思考脉冲、点头、抱平板看数据），用在 Loading / Onboarding；衍生角色（小黑 / 小灰）登场

---

## 16. 不做清单（What This Design System Is NOT）

明确**不**借鉴这些「主流金融 UI」的特征：

- ❌ **同花顺式**满屏密集表格、五颜六色
- ❌ **彭博终端**式黑底彩色高密度（专业但反人类）
- ❌ **Robinhood** 卡通插画、粉色品牌色
- ❌ **TradingView 默认主题**的高对比绿/红格子
- ❌ 大圆角、玩具感、过度动画的「Web3 风」
- ❌ 玻璃拟态（glassmorphism）作为主要语言（仅 nav 用一次）
- ❌ 渐变文字、渐变按钮、渐变边框

---

## 17. 参考样图与素材（实施前需补充）

后续在 `design/` 目录补充：

**视觉参考**
- `design/screenshots/elevenlabs-*.png` —— ElevenLabs 截图（导航、卡片、表格、按钮）
- `design/mocks/dashboard.png` —— 看板 Mock
- `design/mocks/detail.png` —— 标的详情页 Mock
- `design/mocks/briefing.png` —— 每日简报 Mock

**Logo 素材**（§14）
- `design/logo/q-candle-color.svg` —— Q-Candle 彩色版
- `design/logo/q-candle-mono.svg` —— Q-Candle 单色版（App 顶栏用）
- `design/logo/wordmark.svg` —— quanty 字标
- `design/logo/favicon-32.png` · `favicon-180.png` · `app-icon-1024.png`
- `design/logo/social-avatar-512.png` —— 社交平台头像（小白头）

**吉祥物素材**（§15）
- `design/mascot/bai-default.svg` —— 默认表情
- `design/mascot/bai-excited.svg` —— 兴奋（绿眉毛）
- `design/mascot/bai-worried.svg` —— 担心（红眉毛）
- `design/mascot/bai-thinking.svg` —— 思考（Loading）
- `design/mascot/bai-shy.svg` —— 心虚（AI 免责）
- `design/mascot/bai-sleeping.svg` —— 休市
- `design/mascot/bai-pro.svg` —— 装专业
- `design/mascot/bai-ask.svg` —— 求关注
- `design/mascot/bai-thinking.lottie` —— V1.0 动画版

**Tokens**
- `design/tokens.json` —— Design Tokens（Style Dictionary 格式，供多端复用）

---

## 18. 变更记录

| 版本 | 日期 | 变更 |
|---|---|---|
| v0.1 | 2026-05-27 | 初版，基于 ElevenLabs 风格 + Stocks PRD v0.1 |
| v0.2 | 2026-05-27 | 新增品牌身份（Quanty · 量小白）；新增 §14 Logo（Q-Candle 主标 + 小白头双轨）、§15 吉祥物（量小白 Bai）；§1.5 品牌色加入翠绿 #10B981 与 App 内隔离规则 |
