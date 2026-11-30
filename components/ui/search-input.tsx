"use client"

import { Tooltip } from '@/components/ui/tooltip'
import * as React from "react"
import { Search, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string
  onChange: (value: string) => void
  onClear?: () => void
  isLoading?: boolean
  debounceMs?: number
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({
    value,
    onChange,
    onClear,
    isLoading = false,
    debounceMs = 300,
    className,
    placeholder = "ค้นหารายการ",
    disabled,
    ...props
  }, ref) => {
    const inputRef = React.useRef<HTMLInputElement | null>(null)
    const [localValue, setLocalValue] = React.useState(value)
    const [isPending, startTransition] = React.useTransition()
    const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)

    React.useImperativeHandle(ref, () => inputRef.current as HTMLInputElement)

    React.useEffect(() => {
      // Don't overwrite localValue while user is actively typing in the focused input,
      // unless external value was reset to empty.
      const isFocused = typeof document !== 'undefined' && document.activeElement === inputRef.current
      if (!isFocused || value === '') {
        setLocalValue(value)
      }
    }, [value])

    React.useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
      }
    }, [])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value
      setLocalValue(val)

      if (timeoutRef.current) clearTimeout(timeoutRef.current)

      if (debounceMs <= 0) {
        startTransition(() => {
          onChange(val)
        })
      } else {
        timeoutRef.current = setTimeout(() => {
          startTransition(() => {
            onChange(val)
          })
        }, debounceMs)
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Escape") {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        setLocalValue("")
        startTransition(() => {
          onChange("")
          if (onClear) onClear()
        })
      } else if (e.key === "Enter") {
        e.preventDefault()
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        startTransition(() => {
          onChange(localValue)
        })
      }
      props.onKeyDown?.(e)
    }

    const handleClear = () => {
      inputRef.current?.focus()
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      setLocalValue("")
      startTransition(() => {
        onChange("")
        if (onClear) onClear()
      })
    }

    const showLoading = isLoading || isPending

    return (
      <div className="relative min-w-0 flex-1 max-w-sm lg:max-w-64 group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-foreground transition-colors">
          <Search className="h-3.5 w-3.5" />
        </div>
        <input
          ref={inputRef}
          type="text"
          aria-label={props["aria-label"] ?? (props["aria-labelledby"] ? undefined : placeholder)}
          value={localValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "h-10 w-full rounded lg:h-8 lg:min-h-8 border border-input bg-card pl-9 pr-11 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring transition-colors sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed",
            className
          )}
          {...props}
        />
        <div className="absolute inset-y-0 right-2 flex items-center gap-1.5">
          {showLoading && (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-muted-foreground" />
          )}
          {!showLoading && localValue && (
            <Tooltip content="ล้างคำค้นหา" disabledTrigger={disabled}><button
              type="button"
              onClick={handleClear}
              disabled={disabled}
              aria-label="ล้างคำค้นหา"
              className="grid size-8 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button></Tooltip>
          )}
        </div>
      </div>
    )
  }
)
SearchInput.displayName = "SearchInput"

