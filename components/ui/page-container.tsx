import * as React from "react"
import { cn } from "@/lib/utils"

export interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  header?: React.ReactNode
  maxWidth?: "7xl" | "full"
  contentClassName?: string
}

export function PageContainer({
  className,
  header,
  maxWidth = "7xl",
  contentClassName,
  children,
  ...props
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "relative h-full min-w-0 overflow-y-auto overscroll-y-contain bg-background text-foreground",
        !header && "px-4 py-5 sm:px-6 sm:py-6 xl:px-8 xl:py-7",
        className
      )}
      {...props}
    >
      {header}
      <div
        className={cn(
          "space-y-6",
          header && "px-4 py-5 sm:px-6 sm:py-6 xl:px-8 xl:py-7",
          maxWidth === "7xl" ? "mx-auto max-w-7xl" : "w-full",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  )
}
