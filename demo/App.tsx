import { useState } from 'react'
import { Modal } from '../src'

export default function App() {
  const [open, setOpen] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)

  const onConfirm = () => {
    setConfirmLoading(true)
    setTimeout(() => {
      setConfirmLoading(false)
      setOpen(false)
    }, 800)
  }

  return (
    <main className="demo">
      <h1>RModal 示例</h1>
      <p>点击下方按钮打开弹窗，支持遮罩关闭、ESC 关闭、确认加载态。</p>

      <button type="button" className="demo-open" onClick={() => setOpen(true)}>
        打开弹窗
      </button>

      <Modal
        open={open}
        title="提示"
        confirmLoading={confirmLoading}
        onClose={() => setOpen(false)}
        onConfirm={onConfirm}
      >
        <p>这是一段弹窗内容，可以放置表单、说明文字等任意内容。</p>
      </Modal>

      <style>{`
        .demo {
          min-height: 100vh;
          padding: 48px 24px;
          font-family: system-ui, -apple-system, 'Segoe UI', sans-serif;
          color: #0f172a;
          background: #f8fafc;
        }
        .demo h1 { margin: 0 0 8px; font-size: 28px; }
        .demo p { margin: 0 0 24px; color: #64748b; }
        .demo-open {
          height: 40px;
          padding: 0 20px;
          border: none;
          border-radius: 8px;
          background: #2563eb;
          color: #fff;
          font-size: 14px;
          cursor: pointer;
        }
        .demo-open:hover { background: #1d4ed8; }
      `}</style>
    </main>
  )
}
