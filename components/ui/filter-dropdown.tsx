'use client'

import { DropdownChevron } from '@/components/ui/dropdown-chevron'
import { Tooltip } from '@/components/ui/tooltip'
import React from 'react'
import { DropdownMenu } from 'radix-ui'
import { cn } from '@/lib/utils'

export interface FilterOption {
  value: string
  label: string
  icon?: React.ReactNode
  colorDot?: string
}

export interface FilterDropdownProps {
  label: string
  ariaLabel: string
  name: string
  value: string
  options: FilterOption[]
  onChange: (value: string) => void
  icon: React.ReactNode
  allLabel?: string
  className?: string
}

export function FilterDropdown({
  label,
  ariaLabel,
  name,
  value,
  options,
  onChange,
  icon,
  allLabel,
  className,
}: FilterDropdownProps) {
  const selectedOption = options.find((opt) => opt.value === value)
  const isActive = Boolean(value)

  return (
    <div className={cn('relative inline-flex items-center min-w-0', className)}>
      {/* Keep the native field in form submissions. The Radix menu is the interactive control. */}
      <select
        name={name}
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        hidden
        tabIndex={-1}
      >
        <option value="">{allLabel || label}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Visual Modern Radix Dropdown */}
      <DropdownMenu.Root>
        <Tooltip content={selectedOption ? `${label}: ${selectedOption.label}` : label}>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            aria-label={`${ariaLabel}: ${selectedOption?.label ?? label}`}
            className={cn(
              'inline-flex h-10 min-w-0 items-center gap-2 lg:h-8 lg:gap-1.5 lg:px-2 rounded border px-3 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary/10 border-primary/40 text-primary font-bold hover:bg-primary/15'
                : 'bg-card hover:bg-muted/70 text-foreground/80 hover:text-foreground border-input'
            )}
          >
            <span className="shrink-0 text-muted-foreground" aria-hidden="true">{icon}</span>
            <span className="truncate max-w-[130px] sm:max-w-[160px]">
              {selectedOption ? selectedOption.label : label}
            </span>
            <DropdownChevron className="text-muted-foreground" />
          </button>
        </DropdownMenu.Trigger>
        </Tooltip>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="start"
            sideOffset={6}
            aria-label={ariaLabel}
            className="z-50 min-w-48 max-w-[min(20rem,calc(100vw-2rem))] max-h-[var(--radix-dropdown-menu-content-available-height)] overflow-y-auto rounded border bg-popover p-1.5 text-popover-foreground shadow-lg"
          >
            <DropdownMenu.RadioGroup value={value} onValueChange={onChange}>
              {[{ value: '', label: allLabel || `ทั้งหมด (${label})` }, ...options].map((option: FilterOption) => (
                <DropdownMenu.RadioItem key={option.value} value={option.value} textValue={option.label}
                  className="flex min-h-9 cursor-pointer items-center gap-2 rounded px-2.5 py-1.5 text-sm outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[state=checked]:font-semibold">
                  <span className="grid size-4 shrink-0 place-items-center rounded-full border border-input" aria-hidden="true">
                    <DropdownMenu.ItemIndicator className="size-2 rounded-full bg-primary" />
                  </span>
                  {option.colorDot && <span className={cn('size-2 shrink-0 rounded-full', option.colorDot)} aria-hidden="true" />}
                  {option.icon && <span className="shrink-0" aria-hidden="true">{option.icon}</span>}
                  <span className="min-w-0 break-words">{option.label}</span>
                </DropdownMenu.RadioItem>
              ))}
            </DropdownMenu.RadioGroup>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  )
}
