import { LoadingSpinner } from "./loading-spinner"
import { Preloader3D } from "./preloader-3d"
import { cn } from "@/lib/utils"

export function LoadingOverlay({
  className,
  variant = 'spinner',
  label = 'กำลังโหลดข้อมูล...',
}: {
  className?: string
  variant?: 'spinner' | '3d'
  label?: string
}) {
  return (
    <div role={variant === 'spinner' ? 'status' : undefined} className={cn("absolute inset-0 z-30 flex items-center justify-center bg-background/85", className)}>
      {variant === '3d' ? (
        <Preloader3D size={100} label={label} />
      ) : (
        <div className="flex items-center gap-3 rounded border bg-card px-4 py-3 shadow-sm">
          <LoadingSpinner />
          <span className="text-sm font-medium text-foreground">{label}</span>
        </div>
      )}
    </div>
  )
}
