import * as React from 'react'
import {
 FileEdit,
 CheckCircle2,
 Clock,
 RotateCcw,
 PackageCheck,
 Undo2,
 Ban,
 PackageMinus,
 ArrowRightLeft,
 Hourglass,
 XCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import {
 DISBURSEMENT_TYPE_LABELS,
 DISBURSEMENT_STATUS_LABELS,
} from '@/features/disbursements/print-generator'
import type { DisbursementStatus, DisbursementTransactionType } from '@/features/disbursements/types'

const statusIcons: Record<DisbursementStatus, React.ComponentType<{ className?: string }>> = {
 draft: FileEdit,
 pending_approval: Hourglass,
 confirmed: CheckCircle2,
 active_borrow: Clock,
 partially_returned: RotateCcw,
 returned: PackageCheck,
 reversed: Undo2,
 cancelled: Ban,
 rejected: XCircle,
}

const typeIcons: Record<DisbursementTransactionType, React.ComponentType<{ className?: string }>> = {
 material_issue: PackageMinus,
 asset_handover: ArrowRightLeft,
 asset_borrow: Clock,
}

export function DisbursementStatusBadge({
 status,
 className,
 label,
}: {
 status: DisbursementStatus
 className?: string
 label?: string
}) {
 const styles: Record<DisbursementStatus, string> = {
 draft: 'bg-muted text-foreground border-border ',
 pending_approval: 'bg-amber-500/10 text-amber-800 border-amber-500/25 font-semibold',
 confirmed: 'bg-emerald-500/10 text-emerald-800 border-emerald-500/25 ',
 active_borrow: 'bg-amber-500/10 text-amber-800 border-amber-500/25 ',
 partially_returned: 'bg-primary/10 text-primary border-primary/25 ',
 returned: 'bg-teal-500/10 text-teal-800 border-teal-500/25 ',
 reversed: 'bg-rose-500/10 text-rose-800 border-rose-500/25 ',
 cancelled: 'bg-muted text-muted-foreground border-border ',
 rejected: 'bg-rose-500/10 text-rose-800 border-rose-500/25 ',
 }

 const IconComponent = statusIcons[status] || FileEdit

 return (
 <span
 className={cn(
 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border leading-normal select-none transition-colors shrink-0',
 styles[status] || styles.draft,
 className
 )}
 >
 <IconComponent className="w-3 h-3 shrink-0" aria-hidden="true" />
 <span className="truncate">{label ?? (DISBURSEMENT_STATUS_LABELS[status] || status)}</span>
 </span>
 )
}

export function DisbursementTypeBadge({
 type,
 className,
 label,
}: {
 type: DisbursementTransactionType
 className?: string
 label?: string
}) {
 const styles: Record<DisbursementTransactionType, string> = {
 material_issue: 'bg-sky-500/10 text-sky-800 border-sky-500/25 ',
 asset_handover: 'bg-indigo-500/10 text-indigo-800 border-indigo-500/25 ',
 asset_borrow: 'bg-orange-500/10 text-orange-800 border-orange-500/25 ',
 }

 const IconComponent = typeIcons[type] || PackageMinus

 return (
 <span
 className={cn(
 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-medium border leading-normal select-none transition-colors shrink-0',
 styles[type] || 'bg-muted text-foreground border-border',
 className
 )}
 >
 <IconComponent className="w-3 h-3 shrink-0" aria-hidden="true" />
 <span className="truncate">{label ?? (DISBURSEMENT_TYPE_LABELS[type] || type)}</span>
 </span>
 )
}
