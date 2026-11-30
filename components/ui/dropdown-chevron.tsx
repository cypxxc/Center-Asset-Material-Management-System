import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export function DropdownChevron({ className }: { className?: string }) {
  return <ChevronDown size={16} aria-hidden="true" className={cn('dropdown-chevron', className)} />
}
