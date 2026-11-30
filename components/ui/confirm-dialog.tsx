'use client'

import * as React from "react"
import { Dialog } from 'radix-ui'
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export interface ConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  onCancel: () => void
  isPending?: boolean
  variant?: "default" | "destructive"
  closeOnOutsideClick?: boolean
  role?: "dialog" | "alertdialog"
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmText = "ยืนยัน",
  cancelText = "ยกเลิก",
  onConfirm,
  onCancel,
  isPending = false,
  variant = "default",
  closeOnOutsideClick = true,
  role = "dialog",
}: ConfirmDialogProps) {
  const previousFocus = React.useRef<HTMLElement | null>(null)
  const cancelRef = React.useRef<HTMLButtonElement>(null)

  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen) => {
      if (!nextOpen && !isPending) onCancel()
    }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content
          role={role}
          onEscapeKeyDown={(event) => { if (isPending) event.preventDefault() }}
          onPointerDownOutside={(event) => { if (!closeOnOutsideClick || isPending) event.preventDefault() }}
          onOpenAutoFocus={(event) => {
            previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
            if (cancelRef.current && !cancelRef.current.disabled) {
              event.preventDefault()
              cancelRef.current.focus()
            }
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            previousFocus.current?.focus()
          }}
          className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded border bg-card p-5 text-card-foreground shadow-xl sm:p-6"
        >
          <div className="flex items-start gap-3.5">
            <div className={`grid size-10 shrink-0 place-items-center rounded ${variant === "destructive" ? "bg-destructive/10 text-destructive" : "bg-accent text-accent-foreground"}`}>
              <AlertTriangle className="size-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <Dialog.Title className="text-lg font-semibold leading-snug">{title}</Dialog.Title>
              <Dialog.Description className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</Dialog.Description>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap justify-end gap-2.5">
            <Button ref={cancelRef} type="button" variant="outline" onClick={onCancel} disabled={isPending}>
              {cancelText}
            </Button>
            <Button type="button" variant={variant === "destructive" ? "destructive" : "default"}
              onClick={onConfirm} disabled={isPending} aria-busy={isPending}>
              {isPending ? "กำลังบันทึก..." : confirmText}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
