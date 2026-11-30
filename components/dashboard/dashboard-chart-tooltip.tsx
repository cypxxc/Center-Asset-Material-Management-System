'use client'

import { cn } from '@/lib/utils'

export interface DashboardChartTooltipItem {
  label: string
  value: string | number
  unit?: string
  colorClass?: string
}

export interface DashboardChartTooltipProps {
  title: string
  value?: string | number
  unit?: string
  badge?: {
    text: string
    type?: 'up' | 'down' | 'flat' | 'neutral'
  } | null
  items?: DashboardChartTooltipItem[]
  note?: string

}

export function DashboardChartTooltip({
  title,
  value,
  unit,
  badge,
  items,
  note,
}: DashboardChartTooltipProps) {
  return (
    <div className="dashboard-tooltip-values flex min-w-40 flex-col gap-1">
      {/* Header: Period / Year & Badge */}
      <div className="flex items-center justify-between gap-1.5 border-b border-border/50 pb-1 text-xs font-medium text-muted-foreground">
        <span className="truncate">{title}</span>
        {badge && (
          <span
            className={cn(
              "inline-flex items-center px-1.5 py-0.2 rounded text-xs font-semibold tabular-nums tracking-tight shrink-0",
              badge.type === 'up' && "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
              badge.type === 'down' && "bg-rose-500/10 text-rose-700 border border-rose-500/20",
              (badge.type === 'flat' || badge.type === 'neutral') && "bg-muted text-muted-foreground border border-border/60"
            )}
          >
            {badge.text}
          </span>
        )}
      </div>

      {/* Prominent Primary Value */}
      {value !== undefined && (
        <div className="flex items-baseline gap-1 text-sm font-bold font-mono tracking-tight text-foreground">
          <span>{value}</span>
          {unit && <span className="text-xs font-normal text-muted-foreground font-sans">{unit}</span>}
        </div>
      )}

      {/* Breakdown / Secondary items */}
      {items && items.length > 0 && (
        <div className="space-y-0.5 pt-0.5">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-1 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground truncate">
                {item.colorClass && (
                  <span className={cn("size-1.5 rounded-full shrink-0", item.colorClass)} aria-hidden="true" />
                )}
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono font-medium tabular-nums text-foreground shrink-0">
                {item.value} {item.unit && <span className="text-muted-foreground font-sans text-xs">{item.unit}</span>}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Optional Note */}
      {note && (
        <div className="text-xs text-muted-foreground truncate">
          {note}
        </div>
      )}
    </div>
  )
}
