# LuminaLoading React 组件设计

## 背景

当前 Lumina 作为 Web Component 实现，在 Next.js App Router（SSR 环境）中使用时，用户需要额外配置动态导入，体验不够友好。

## 目标

提供一个 React wrapper 组件，让用户可以直接导入使用：
```tsx
import { LuminaLoading } from '@radishon/lumina';
<LuminaLoading type="star" />
```

## 设计

### 1. React 组件 Props

```typescript
interface LuminaLoadingProps {
  type?: SequenceKey;       // 动画类型，默认 'claude'
  speed?: number;           // 动画速度，默认 180
  chars?: string[];         // 自定义字符序列
  color?: string;           // 自定义颜色
  fallback?: React.ReactNode; // SSR 占位内容，默认 null
}
```

### 2. React 组件实现

**文件：`src/LuminaLoading.tsx`**

- 使用 `'use client'` 指令确保 Next.js App Router SSR 兼容
- `mounted` state 用于区分 SSR 和客户端渲染
- `useEffect` 动态导入 Web Component，避免 SSR 时执行
- 属性通过 `setAttribute` 同步到 Web Component

```tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SequenceKey } from './sequence';

interface LuminaLoadingProps {
  type?: SequenceKey;
  speed?: number;
  chars?: string[];
  color?: string;
  fallback?: React.ReactNode;
}

export function LuminaLoading({
  type = 'claude',
  speed = 180,
  chars,
  color,
  fallback = null
}: LuminaLoadingProps) {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    import('./Lumina');
    setMounted(true);
  }, []);

  useEffect(() => {
    if (ref.current) {
      if (type) ref.current.setAttribute('type', type);
      if (speed) ref.current.setAttribute('speed', String(speed));
      if (chars) ref.current.setAttribute('chars', JSON.stringify(chars));
      if (color) ref.current.setAttribute('color', color);
    }
  }, [type, speed, chars, color]);

  if (!mounted) {
    return fallback as React.ReactElement | null;
  }

  return React.createElement('lumina-loading', { ref });
}
```

### 3. 导出配置

**修改 `src/index.ts`：**

```typescript
// Web Component 导出
export { default as LuminaElement } from './Lumina';
export type { SequenceKey, SequenceConfig } from './sequence';
export { SEQUENCES } from './sequence';

// React 组件导出
export { LuminaLoading } from './LuminaLoading';

// 自动注册 Web Component
import './Lumina';
```

### 4. package.json 配置

```json
{
  "peerDependencies": {
    "react": ">=16.8.0"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    }
  }
}
```

React 作为可选 peer dependency，非 React 项目不需要安装。

### 5. 构建配置

tsup 需要处理 JSX，添加配置：

```typescript
// tsup.config.ts
import { defineConfig } from 'tsup';

export default defineConfig({
  format: ['cjs', 'esm'],
  dts: true,
  jsx: 'react',
  esbuildOptions: {
    jsx: 'automatic',
  },
});
```

或修改 scripts：

```json
{
  "scripts": {
    "build": "tsup --format cjs,esm --dts --jsx automatic"
  }
}
```

## 文件结构

```
src/
  Lumina.ts           # Web Component（保持不变）
  LuminaLoading.tsx   # React wrapper（新增）
  sequence.ts         # 序列配置（保持不变）
  index.ts            # 主导出（修改）

dist/
  index.js            # CJS 输出
  index.mjs           # ESM 输出
  index.d.ts          # 类型声明
```

## 使用示例

```tsx
// 基本用法
import { LuminaLoading } from '@radishon/lumina';
<LuminaLoading />

// 自定义类型和速度
<LuminaLoading type="star" speed={100} />

// 自定义颜色
<LuminaLoading type="diamond" color="#ff6b6b" />

// 自定义字符
<LuminaLoading chars={['🚀', '⭐', '🌙', '☀️']} />

// SSR 占位
<LuminaLoading fallback={<span>Loading...</span>} />
```

## 非兼容性影响

- 用户需要 React >= 16.8.0（支持 hooks）
- 非 React 项目不影响，继续使用 Web Component