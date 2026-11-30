import { cn } from '@/lib/utils'
import { LoadingSpinner } from './loading-spinner'

interface Preloader3DProps {
  className?: string
  size?: number
  label?: string
}

export function Preloader3D({ className, label = 'กำลังโหลดข้อมูล...' }: Preloader3DProps) {
  return (
    <div role="status" className={cn('mx-auto flex items-center gap-3 rounded border bg-card px-4 py-3 text-sm font-medium text-foreground shadow-sm', className)}>
      <LoadingSpinner />
      <span>{label}</span>
    </div>
  )
}
