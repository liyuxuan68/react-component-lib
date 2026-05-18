import type { ReactNode } from 'react'

export interface ModalProps {
  open?: boolean
  title?: string
  width?: string | number
  closable?: boolean
  maskClosable?: boolean
  destroyOnClose?: boolean
  centered?: boolean
  zIndex?: number
  showFooter?: boolean
  confirmText?: string
  cancelText?: string
  confirmLoading?: boolean
  closeOnEsc?: boolean
  children?: ReactNode
  header?: ReactNode
  footer?: ReactNode
  onOpen?: () => void
  onClose?: () => void
  onConfirm?: () => void
  onCancel?: () => void
}
