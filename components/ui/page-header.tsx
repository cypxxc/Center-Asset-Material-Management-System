import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode
  subtitle?: string
  actions?: React.ReactNode
}

export function PageHeader({
  className,
  title,
  subtitle,
  actions,
  ...props
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex min-h-14 min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border px-4 py-1.5 print:hidden sm:px-6",
        className
      )}
      {...props}
    >
      <div className="min-w-0">
        <h1 className="wrap-anywhere text-lg leading-relaxed font-semibold text-foreground">
          {title}
        </h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{subtitle}</p>}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          {actions}
        </div>
      )}
    </div>
  )
}
