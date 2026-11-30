import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { CheckCircle2, PackageCheck, Wrench, AlertTriangle, Ban, MinusCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import { ITEM_STATUS_LABELS } from "@/features/items/types"

const badgeVariants = cva(
 "inline-flex max-w-full items-center rounded border text-xs font-medium",
 {
 variants: {
 variant: {
 success: "border-success-border bg-success-surface text-success-ink",
 info: "border-info-border bg-info-surface text-info-ink",
 warning: "border-warning-border bg-warning-surface text-warning-ink",
 destructive: "border-destructive/30 bg-destructive/10 text-destructive",
 danger: "border-destructive/30 bg-destructive/10 text-destructive",
 muted: "border-border bg-muted text-muted-foreground",
 },
 size: {
 sm: "px-2 py-0.5 leading-snug gap-1",
 default: "px-2.5 py-0.5 leading-snug gap-1.5",
 lg: "px-3 py-1 text-xs leading-normal gap-1.5",
 }
 },
 defaultVariants: {
 variant: "muted",
 size: "default",
 }
 }
)

const statusVariantsMap: Record<string, "success" | "info" | "warning" | "destructive" | "danger" | "muted"> = {
 active: "success",
 spare: "success",
 damaged: "danger",
 waiting_repair: "danger",
 disposed: "muted",
 inactive: "muted",
}

const statusIconsMap: Record<string, React.ComponentType<{ className?: string }>> = {
 active: CheckCircle2,
 spare: PackageCheck,
 waiting_repair: Wrench,
 damaged: AlertTriangle,
 disposed: Ban,
 inactive: MinusCircle,
}

const statusLabels: Record<string, string> = {
 ...ITEM_STATUS_LABELS,
 active: "ใช้งานได้",
 spare: "ใช้งานได้",
 damaged: "ชำรุด",
 waiting_repair: "ชำรุด",
 inactive: "เสื่อมสภาพ",
 disposed: "เสื่อมสภาพ",
}

export interface StatusBadgeProps extends React.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
 status?: string
 showDot?: boolean
 icon?: React.ReactNode
}

export function StatusBadge({
 className,
 status,
 variant,
 size = "default",
 showDot = true,
 icon,
 children,
 ...props
}: StatusBadgeProps) {
 const cleanStatus = status?.toLowerCase() || ""
 const computedVariant = variant || (cleanStatus ? statusVariantsMap[cleanStatus] : undefined) || "muted"
 const label = children || (cleanStatus ? statusLabels[cleanStatus] || status : "")
 const StatusIcon = cleanStatus ? statusIconsMap[cleanStatus] : null

 const iconSizeClass = size === "sm" ? "w-3 h-3" : size === "lg" ? "w-3.5 h-3.5" : "w-3 h-3"

 return (
 <span
 className={cn(badgeVariants({ variant: computedVariant, size }), className)}
 {...props}
 >
 {icon ? (
 <span className="inline-flex items-center shrink-0">{icon}</span>
 ) : showDot ? (
 StatusIcon ? (
 <StatusIcon className={cn(iconSizeClass, "shrink-0")} aria-hidden="true" />
 ) : (
 <span className="h-1.5 w-1.5 rounded-full bg-current shrink-0" aria-hidden="true" />
 )
 ) : null}
 <span className="truncate">{label}</span>
 </span>
 )
}
