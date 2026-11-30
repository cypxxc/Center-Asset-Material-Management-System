export function DashboardKpi({ label, value, unit }: {
  label: string
  value: string
  unit?: string
}) {
  return (
    <div className="min-w-0">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-card-foreground">
        <span className="wrap-anywhere text-xl font-semibold tabular-nums sm:text-2xl">
          {value}
          {unit && <> <span className="text-sm font-normal text-muted-foreground">{unit}</span></>}
        </span>
      </p>
    </div>
  )
}
