import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { createPortal } from 'react-dom'
import type { ModalProps } from './types'
import './index.scss'

export function Modal({
  open = false,
  title = '',
  width = 520,
  closable = true,
  maskClosable = true,
  destroyOnClose = false,
  centered = true,
  zIndex = 1000,
  showFooter = true,
  confirmText = '确定',
  cancelText = '取消',
  confirmLoading = false,
  closeOnEsc = true,
  children,
  header,
  footer,
  onOpen,
  onClose,
  onConfirm,
  onCancel,
}: ModalProps) {
  const [rendered, setRendered] = useState(open)
  const prevOpenRef = useRef(open)
  const bodyOverflowRef = useRef('')

  const close = useCallback(() => {
    onClose?.()
  }, [onClose])

  const handleMaskClick = () => {
    if (maskClosable) close()
  }

  const handleConfirm = () => {
    onConfirm?.()
  }

  const handleCancel = () => {
    onCancel?.()
    close()
  }

  useEffect(() => {
    if (open) {
      setRendered(true)
      bodyOverflowRef.current = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      if (!prevOpenRef.current) onOpen?.()
    } else {
      document.body.style.overflow = bodyOverflowRef.current
      if (destroyOnClose) {
        const timer = window.setTimeout(() => setRendered(false), 200)
        return () => window.clearTimeout(timer)
      }
    }
    prevOpenRef.current = open
  }, [open, destroyOnClose, onOpen])

  useEffect(() => {
    if (!open || !closeOnEsc) return
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKeydown)
    return () => document.removeEventListener('keydown', onKeydown)
  }, [open, closeOnEsc, close])

  useEffect(() => {
    return () => {
      document.body.style.overflow = bodyOverflowRef.current
    }
  }, [])

  if (!open || (destroyOnClose && !rendered)) return null

  const modalStyle: CSSProperties = {
    ['--r-modal-width' as string]:
      typeof width === 'number' ? `${width}px` : width,
  }

  const showHeader = Boolean(title) || Boolean(header) || closable

  return createPortal(
    <div className="r-modal-root" style={{ zIndex }}>
      <div className="r-modal-mask" onClick={handleMaskClick} />
      <div
        className={`r-modal-wrap${centered ? ' is-centered' : ''}`}
        onClick={maskClosable ? handleMaskClick : undefined}
      >
        <div
          className="r-modal"
          style={modalStyle}
          role="dialog"
          aria-modal="true"
          aria-label={title || '对话框'}
          onClick={(e) => e.stopPropagation()}
        >
          {showHeader && (
            <header className="r-modal-header">
              {header ?? (
                <>
                  {title ? <h2 className="r-modal-title">{title}</h2> : <span />}
                </>
              )}
              {closable && (
                <button
                  type="button"
                  className="r-modal-close"
                  aria-label="关闭"
                  onClick={close}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              )}
            </header>
          )}
          <div className="r-modal-body">{children}</div>
          {showFooter && (
            <footer className="r-modal-footer">
              {footer ?? (
                <>
                  <button
                    type="button"
                    className="r-modal-btn r-modal-btn--default"
                    onClick={handleCancel}
                  >
                    {cancelText}
                  </button>
                  <button
                    type="button"
                    className="r-modal-btn r-modal-btn--primary"
                    disabled={confirmLoading}
                    onClick={handleConfirm}
                  >
                    {confirmText}
                  </button>
                </>
              )}
            </footer>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}

Modal.displayName = 'RModal'
