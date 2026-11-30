import * as React from "react"
import { cn } from "@/lib/utils"
import { Folder } from "lucide-react"

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  description?: string
  icon?: React.ReactNode
  action?: React.ReactNode
}

export function EmptyState({
  className,
  title,
  description,
  icon = <Folder className="size-6" />,
  action,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-48 flex-col items-center justify-center rounded border border-dashed bg-card px-5 py-8 text-center sm:px-10",
        className
      )}
      {...props}
    >
      <div className="mb-3 grid size-12 place-items-center rounded bg-muted text-muted-foreground" aria-hidden="true">
        {icon}
      </div>
      <h4 className="text-base font-semibold leading-snug text-foreground">{title}</h4>
      {description && (
        <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  )
}
