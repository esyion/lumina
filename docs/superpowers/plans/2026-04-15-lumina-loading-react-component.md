# LuminaLoading React 组件实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为 Lumina 库添加 React wrapper 组件，让 Next.js App Router 用户可以直接导入使用，无需额外 SSR 配置。

**Architecture:** React wrapper 组件封装 Web Component，使用 `'use client'` 指令和动态导入处理 SSR 兼容性。Props 通过 `setAttribute` 同步到 Web Component。

**Tech Stack:** TypeScript, React (hooks), tsup, Web Components

---

## 文件结构

| 文件 | 操作 | 职责 |
|------|------|------|
| `src/LuminaLoading.tsx` | Create | React wrapper 组件 |
| `src/index.ts` | Modify | 导出 LuminaLoading |
| `package.json` | Modify | 添加 React peer dependency，修改构建脚本 |
| `tsup.config.ts` | Create | tsup 构建配置（处理 JSX） |

---

### Task 1: 创建 tsup 构建配置

**Files:**
- Create: `tsup.config.ts`

- [ ] **Step 1: 创建 tsup.config.ts 文件**

```typescript
import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  esbuildOptions: {
    jsx: 'automatic',
  },
});
```

- [ ] **Step 2: 提交配置文件**

```bash
git add tsup.config.ts
git commit -m "chore: add tsup config for JSX support"
```

---

### Task 2: 创建 React 组件

**Files:**
- Create: `src/LuminaLoading.tsx`

- [ ] **Step 1: 创建 LuminaLoading.tsx 文件**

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
  fallback = null,
}: LuminaLoadingProps) {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    import('./Lumina');
    setMounted(true);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (type) el.setAttribute('type', type);
    el.setAttribute('speed', String(speed));
    if (chars) el.setAttribute('chars', JSON.stringify(chars));
    if (color) el.setAttribute('color', color);
  }, [type, speed, chars, color]);

  if (!mounted) {
    return fallback as React.ReactElement | null;
  }

  return React.createElement('lumina-loading', { ref });
}
```

- [ ] **Step 2: 提交 React 组件**

```bash
git add src/LuminaLoading.tsx
git commit -m "feat: add LuminaLoading React component"
```

---

### Task 3: 修改主导出文件

**Files:**
- Modify: `src/index.ts`

- [ ] **Step 1: 读取当前 index.ts 内容**

Run: `cat src/index.ts`

当前内容：
```typescript
export { default as Lumina } from './Lumina';
export type { SequenceKey, SequenceConfig } from './sequence';
export { SEQUENCES } from './sequence';

// 自动注册 Web Component
import LuminaElement from './Lumina';

// 导出以便手动注册
export { LuminaElement };
```

- [ ] **Step 2: 修改 index.ts 添加 React 组件导出**

将 `src/index.ts` 替换为：

```typescript
export { default as Lumina } from './Lumina';
export type { SequenceKey, SequenceConfig } from './sequence';
export { SEQUENCES } from './sequence';

// 自动注册 Web Component
import LuminaElement from './Lumina';

// 导出以便手动注册
export { LuminaElement };

// React 组件导出
export { LuminaLoading } from './LuminaLoading';
```

- [ ] **Step 3: 提交导出修改**

```bash
git add src/index.ts
git commit -m "feat: export LuminaLoading React component"
```

---

### Task 4: 修改 package.json

**Files:**
- Modify: `package.json`

- [ ] **Step 1: 读取当前 package.json**

Run: `cat package.json`

当前内容：
```json
{
  "name": "@radishon/lumina",
  "version": "1.0.9",
  "description": "A beautiful animated loading indicator web component for all frameworks",
  "main": "dist/index.js",
  "module": "dist/index.mjs",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts",
    "dev": "tsup src/index.ts --format cjs,esm --dts --watch",
    "prepublishOnly": "npm run build"
  },
  "keywords": [...],
  "author": "",
  "license": "MIT",
  "publishConfig": {
    "access": "public"
  },
  "peerDependencies": {},
  "devDependencies": {
    "tsup": "^8.0.0",
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 2: 修改 package.json 添加 peerDependencies 和更新构建脚本**

需要修改三处：
1. `scripts.build` 改为使用 tsup.config.ts
2. `scripts.dev` 改为使用 tsup.config.ts
3. 添加 `peerDependencies` 和 `peerDependenciesMeta`

修改后的 package.json：
```json
{
  "name": "@radishon/lumina",
  "version": "1.0.9",
  "description": "A beautiful animated loading indicator web component for all frameworks",
  "main": "dist/index.js",
  "module": "dist/index.mjs",
  "types": "dist/index.d.ts",
  "files": [
    "dist"
  ],
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "prepublishOnly": "npm run build"
  },
  "keywords": [
    "loading",
    "spinner",
    "animation",
    "lumina",
    "web-component",
    "react",
    "vue",
    "angular",
    "svelte"
  ],
  "author": "",
  "license": "MIT",
  "publishConfig": {
    "access": "public"
  },
  "peerDependencies": {
    "react": ">=16.8.0"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    }
  },
  "devDependencies": {
    "tsup": "^8.0.0",
    "typescript": "^5.0.0"
  }
}
```

- [ ] **Step 3: 提交 package.json 修改**

```bash
git add package.json
git commit -m "feat: add React as optional peer dependency, update build config"
```

---

### Task 5: 验证构建

- [ ] **Step 1: 运行构建**

```bash
npm run build
```

Expected: 构建成功，生成 `dist/index.js`, `dist/index.mjs`, `dist/index.d.ts`

- [ ] **Step 2: 检查构建产物包含 LuminaLoading**

```bash
grep -n "LuminaLoading" dist/index.mjs
```

Expected: 输出包含 `export { LuminaLoading }` 或类似导出语句

- [ ] **Step 3: 检查类型声明**

```bash
grep -n "LuminaLoading" dist/index.d.ts
```

Expected: 输出包含 LuminaLoading 类型声明

---

### Task 6: 更新 README.md

**Files:**
- Modify: `README.md`

- [ ] **Step 1: 在 React 使用示例部分添加 LuminaLoading 组件用法**

在 README.md 的 React 示例部分，添加新的 LuminaLoading 组件用法说明：

找到 "### React" 部分，替换为：

```markdown
### React

**方式一：使用 React 组件（推荐，Next.js App Router 兼容）**

```tsx
import { LuminaLoading } from '@radishon/lumina';

function App() {
  return (
    <div className="loading-container">
      <LuminaLoading type="star" speed={100} />
    </div>
  );
}
```

**方式二：直接使用 Web Component**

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

**注意**：方式二在 Next.js App Router 中需要额外配置 SSR，建议使用方式一。
```

- [ ] **Step 2: 在 Props API 部分添加 LuminaLoading Props 说明**

在 README.md 的 Props API 部分，添加：

```markdown
## LuminaLoading React 组件 Props

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `type` | `SequenceKey` | `'claude'` | 动画序列类型 |
| `speed` | `number` | `180` | 动画帧切换速度（毫秒） |
| `chars` | `string[]` | `null` | 自定义字符序列 |
| `color` | `string` | `null` | 自定义颜色值 |
| `fallback` | `React.ReactNode` | `null` | SSR 时显示的占位内容 |
```

- [ ] **Step 3: 提交 README 更新**

```bash
git add README.md
git commit -m "docs: add LuminaLoading React component usage"
```

---

### Task 7: 最终提交和版本更新

- [ ] **Step 1: 更新版本号**

```bash
# 手动修改 package.json version 为 "1.1.0"
```

- [ ] **Step 2: 创建最终提交**

```bash
git add package.json
git commit -m "chore: bump version to 1.1.0"
```

- [ ] **Step 3: 查看 git log 确认所有提交**

```bash
git log --oneline -10
```

Expected: 看到所有任务的提交记录

---

## Self-Review Checklist

- **Spec coverage:** ✓ 所有设计要求都有对应任务
- **Placeholder scan:** ✓ 无 TBD/TODO
- **Type consistency:** ✓ SequenceKey、LuminaLoadingProps 类型一致