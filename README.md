# Lumina

一个优雅的动画加载指示器 **Web Component**，提供多种预设动画序列，为你的应用增添独特的视觉体验。**适用于所有前端框架**。

## 简介

Lumina 是一个轻量级的 Loading 组件，通过精心设计的 Unicode 字符序列和颜色配置，呈现出流畅的动画效果。无论是科技感的赛博朋克风格，还是自然的月相变化，都能为你的应用加载状态提供独特的视觉表达。

**框架无关** - 可在 React、Vue、Angular、Svelte 或任何 HTML 页面中使用。

## 安装

```bash
npm install @radishon/lumina
```

或

```bash
yarn add @radishon/lumina
```

或

```bash
pnpm add @radishon/lumina
```

## 使用示例

### 基本用法 (所有框架)

```html
<lumina-loading></lumina-loading>
```

### React

```tsx
import '@radishon/lumina';

function App() {
  return (
    <div className="loading-container">
      <lumina-loading />
    </div>
  );
}
```

### Vue 3

**重要配置**：需要在 `vite.config.js` 或 `vue.config.js` 中配置 `isCustomElement` 来禁用 Vue 对 Web Component 的解析：

#### Vite 项目

```js
// vite.config.js
export default {
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: tag => tag === 'lumina-loading'
      }
    }
  }
}
```

#### Vue CLI 项目

```js
// vue.config.js
module.exports = {
  chainWebpack: config => {
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap(options => ({
        ...options,
        compilerOptions: {
          isCustomElement: tag => tag === 'lumina-loading'
        }
      }))
  }
}
```

**使用示例**：

```vue
<template>
  <div class="loading-container">
    <lumina-loading />
  </div>
</template>

<script setup>
import '@radishon/lumina'
</script>
```

### Vue 2

**重要配置**：需要在 `vue.config.js` 中配置 `isCustomElement`：

```js
// vue.config.js
module.exports = {
  chainWebpack: config => {
    config.module
      .rule('vue')
      .use('vue-loader')
      .tap(options => ({
        ...options,
        compilerOptions: {
          isCustomElement: tag => tag === 'lumina-loading'
        }
      }))
  }
}
```

**使用示例**：

```vue
<template>
  <div class="loading-container">
    <lumina-loading />
  </div>
</template>

<script>
import '@radishon/lumina'

export default {
  mounted() {
    // Web Component 自动注册，无需额外操作
  }
}
</script>
```

### Angular

```typescript
// app.module.ts
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {}
```

```html
<!-- app.component.html -->
<lumina-loading></lumina-loading>
```

### Svelte

```svelte
<script>
  import '@radishon/lumina'
</script>

<lumina-loading />
```

### 自定义序列类型

```html
<!-- 使用菱形脉冲效果 -->
<lumina-loading type="diamond"></lumina-loading>

<!-- 使用月相变化效果，调整动画速度 -->
<lumina-loading type="moon" speed="300"></lumina-loading>

<!-- 使用赛博朋克风格 -->
<lumina-loading type="braille" speed="100"></lumina-loading>
```

### JavaScript 动态控制

```javascript
const el = document.querySelector('lumina-loading');
el.type = 'star';
el.speed = 200;
```

## Props API

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `type` | `SequenceKey` | `'claude'` | 动画序列类型，见下方可用序列列表 |
| `speed` | `number` | `180` | 动画帧切换速度（毫秒） |

## 可用的序列类型

Lumina 提供了 16 种精心设计的动画序列：

| 类型 | 名称 | 描述 | 颜色 |
|------|------|------|------|
| `claude` | CLAUDE 轨迹 | Claude 专属星光轨迹动画 | 金黄色 `#fadb14` |
| `diamond` | 菱形脉冲 | 菱形闪烁变化效果 | 天蓝色 `#40a9ff` |
| `circle` | 柔光圆环 | 圆环渐变扩展动画 | 紫罗兰 `#b37feb` |
| `step` | 阶梯节奏 | 方块阶梯式进度变化 | 绿色 `#73d13d` |
| `flower` | 开花绽放 | 花朵绽放动画 | 粉色 `#ffadd2` |
| `star` | 星辰回环 | 星星旋转变化 | 白色 `#ffffff` |
| `snow` | 雪花晶格 | 雪花飘落效果 | 冰蓝 `#e6f7ff` |
| `spiral` | 螺旋回声 | 螺旋圆环变化 | 金黄色 `#fadb14` |
| `braille` | 布莱叶码 | 赛博朋克风格的布莱叶点码动画 | 荧光绿 `#00ff00` |
| `cypher` | 密码矩阵 | 赛博朋克几何方块变换 | 霓虹蓝 `#00d8ff` |
| `moon` | 月相变化 | 自然风格的月相周期动画 | 月光白 `#fffae6` |
| `wave` | 波浪起伏 | 自然风格的波浪动画 | 红色 `#ff4d4f` |
| `compass` | 方向罗盘 | 逻辑风格的指针旋转 | 橙红 `#ff4500` |
| `pixel` | 像素方块 | 复古风格的像素方块变化 | 紫色 `#722ed1` |
| `clock` | 时钟指针 | 复古风格的时钟动画 | 橙色 `#ffbb96` |

### 序列分类

- **赛博朋克风格**: `braille`, `cypher`
- **自然风格**: `moon`, `wave`
- **逻辑风格**: `compass`
- **复古风格**: `pixel`, `clock`

## 开发指南

### 构建

```bash
npm run build
```

### 发布

1. 确保已登录 npm：

```bash
npm login
```

2. 发布包：

```bash
npm publish
```

### 本地测试

在项目根目录运行：

```bash
npm link
```

然后在目标项目中：

```bash
npm link @radishon/lumina
```

## 许可证

MIT

## 贡献

欢迎提交 Issue 和 Pull Request！
