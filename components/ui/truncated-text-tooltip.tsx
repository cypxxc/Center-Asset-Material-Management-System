'use client'

import React, { useRef, useImperativeHandle, forwardRef } from 'react'
import { Tooltip } from './tooltip'
import { cn } from '@/lib/utils'

export interface TruncatedTextTooltipProps extends React.HTMLAttributes<HTMLElement> {
  text: string
  as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  children?: React.ReactNode
  side?: 'top' | 'right' | 'bottom' | 'left'
  align?: 'start' | 'center' | 'end'
  alwaysShow?: boolean
}

export const TruncatedTextTooltip = forwardRef<HTMLElement, TruncatedTextTooltipProps>(
  function TruncatedTextTooltip(
    {
      text,
      as: Component = 'span',
      children,
      className,
      side = 'top',
      align = 'center',
      alwaysShow = false,
      onPointerEnter,
      onFocus,
      onKeyDown,
      tabIndex = 0,
      title: titleProp,
      ...restProps
    },
    forwardedRef
  ) {
    const internalRef = useRef<HTMLElement>(null)
    const resolvedTitle = titleProp ?? text

    useImperativeHandle(forwardedRef, () => internalRef.current as HTMLElement)

    const checkTruncation = () => {
      const el = internalRef.current
      return alwaysShow || Boolean(el && (el.scrollWidth - el.clientWidth > 1 || el.scrollHeight - el.clientHeight > 1))
    }

    const Tag = Component as unknown as React.ElementType

    return (
      <Tooltip content={resolvedTitle} side={side} align={align} shouldOpen={checkTruncation}>
        <Tag
          ref={internalRef}
          tabIndex={tabIndex}
          onPointerEnter={onPointerEnter}
          onFocus={onFocus}
          onKeyDown={(e: React.KeyboardEvent<HTMLElement>) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.currentTarget.click()
            }
            onKeyDown?.(e)
          }}
          className={cn(
            className,
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded'
          )}
          {...restProps}
        >
          {children ?? text}
        </Tag>
      </Tooltip>
    )
  }
)

TruncatedTextTooltip.displayName = 'TruncatedTextTooltip'
