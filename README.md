# react-component-lib

基于 **React 19 + Vite + TypeScript** 的组件库模版，内置弹窗 `Modal`（`displayName: RModal`），支持 **ES / CJS / UMD** 与 **Babel 语法降级**。

## 特性

- 产物目录：`dist/es`、`dist/lib`、`dist/umd`、`dist/style`
- 按需 `import { Modal }` 或 `import Lib from '...'`（`Lib.Modal`）
- TypeScript 类型输出至 `dist/es`
- Demo 源码在 `demo/`，构建产物在 `dist-demo/`

## 目录结构

```
react-component-lib/
├── vite.config.js
├── vite.demo.config.ts
├── babel.config.cjs
├── src/index.ts
├── src/components/Modal/
├── demo/
├── dist/
└── dist-demo/
```

## 脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | Demo 开发 |
| `npm run build` | 类型检查 + 打包库 |
| `npm run build:demo` | 打包 Demo |
| `npm run typecheck` | `tsc --noEmit` |

## 使用

```bash
npm install react-component-lib react react-dom
```

```tsx
import { useState } from 'react'
import { Modal } from 'react-component-lib'
import 'react-component-lib/style.css'

function App() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>打开</button>
      <Modal
        open={open}
        title="提示"
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
      >
        内容
      </Modal>
    </>
  )
}
```

### 默认导出

```tsx
import Lib from 'react-component-lib'
const { Modal } = Lib
```

### UMD

```html
<link rel="stylesheet" href=".../dist/style/index.css" />
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src=".../dist/umd/index.umd.cjs"></script>
```

全局对象：`ReactComponentLib`（与 `vite.config.js` 中 `lib.name` 一致）。

## Modal API

| 属性 | 类型 | 默认 | 说明 |
|------|------|------|------|
| `open` | `boolean` | `false` | 是否显示 |
| `title` | `string` | `''` | 标题 |
| `width` | `string \| number` | `520` | 宽度 |
| `closable` | `boolean` | `true` | 关闭按钮 |
| `maskClosable` | `boolean` | `true` | 点击遮罩关闭 |
| `destroyOnClose` | `boolean` | `false` | 关闭后销毁 |
| `centered` | `boolean` | `true` | 垂直居中 |
| `zIndex` | `number` | `1000` | 层级 |
| `showFooter` | `boolean` | `true` | 底部栏 |
| `confirmText` / `cancelText` | `string` | 确定/取消 | 按钮文案 |
| `confirmLoading` | `boolean` | `false` | 确认 loading |

事件：`onOpen`、`onClose`、`onConfirm`、`onCancel`。插槽：`children`、`header`、`footer`。

## 与 Vue 模版差异

| Vue (`vue-component-lib`) | React (`react-component-lib`) |
|---------------------------|-------------------------------|
| `v-model` | `open` + `onClose` |
| `app.use()` 全量注册 | 无 install，直接 import |
| `VModal` 全局名 | `Modal.displayName = 'RModal'` |
| `vue-tsc` | `tsc` |

## 浏览器兼容

`browserslist` + Babel 语法降级，**不含 polyfill**。不支持 IE11。

## License

MIT
