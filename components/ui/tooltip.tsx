'use client'

import { useRef, useState, type ReactElement, type ReactNode } from 'react'
import { Tooltip as RadixTooltip } from 'radix-ui'

interface TooltipProps {
  children: ReactElement
  content: ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  disabledTrigger?: boolean
  touch?: boolean
  shouldOpen?: () => boolean
}

export function Tooltip({ children, content, side = 'top', align = 'center', disabledTrigger, touch, shouldOpen }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const [portalContainer, setPortalContainer] = useState<Element | null>(null)
  const touchPress = useRef(false)
  const trigger = useRef<HTMLButtonElement>(null)

  function changeOpen(next: boolean) {
    const visible = next && Boolean(content) && (shouldOpen?.() ?? true)
    if (visible) setPortalContainer(trigger.current?.closest('dialog[open]') ?? null)
    setOpen(visible)
  }

  return (
    <RadixTooltip.Provider delayDuration={200} skipDelayDuration={0}>
      <RadixTooltip.Root open={Boolean(content) && open} onOpenChange={changeOpen}>
        <RadixTooltip.Trigger asChild ref={trigger}
          onPointerDown={touch ? event => { touchPress.current = event.pointerType !== 'mouse' } : undefined}
          onClick={touch ? event => {
            if (touchPress.current) {
              event.preventDefault()
              changeOpen(true)
              touchPress.current = false
            }
          } : undefined}>
          {disabledTrigger ? <span tabIndex={0} className="inline-flex [&>button]:pointer-events-none">{children}</span> : children}
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal container={portalContainer}>
          <RadixTooltip.Content side={side} align={align} sideOffset={6} collisionPadding={8}
            hideWhenDetached className="app-tooltip rounded border border-border bg-popover px-3 py-1.5 text-xs text-popover-foreground shadow-md">
            <div className="max-h-[calc(var(--radix-tooltip-content-available-height)-1rem)] overflow-y-auto">{content}</div>
            <RadixTooltip.Arrow width={10} height={5} className="fill-popover stroke-border" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  )
}
