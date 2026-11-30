import { Preloader3D } from './preloader-3d'
import { cn } from '@/lib/utils'

export function LoadingOverlay({ className, label }: { className?: string; label?: string }) {
  return (
    <div className={cn('absolute inset-0 z-30 grid place-items-center bg-background/85', className)}>
      <Preloader3D label={label} />
    </div>
  )
}
