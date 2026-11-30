'use client'

import { useEffect, useRef, useState } from 'react'
import type { CompletedDisbursementPeriod } from '@/features/reports/completed-disbursement-series'
import { Tooltip } from '@/components/ui/tooltip'
import { DashboardChartTooltip } from './dashboard-chart-tooltip'

const number = new Intl.NumberFormat('th-TH')
function periodLabel(period: CompletedDisbursementPeriod) {
  return `${period.fullLabel}: ${period.future ? 'ยังไม่ถึงช่วงเวลา' : `ยืม ${number.format(period.borrowed)} ครั้ง · เบิก ${number.format(period.issued)} ครั้ง · รวม ${number.format(period.total)} ครั้ง`}`
}

export function DashboardDisbursementPlot({ periods, annual = false }: { periods: CompletedDisbursementPeriod[]; annual?: boolean }) {
  const [activeKey, setActiveKey] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(640)
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const measure = () => setContainerWidth(container.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(container)
    return () => observer.disconnect()
  }, [])
  const active = periods.find(period => period.key === activeKey)
  const width = Math.max(containerWidth, periods.length * 66 + 64)
  const slot = (width - 64) / periods.length
  const step = Math.max(1, Math.ceil(Math.max(...periods.map(period => period.total)) / 4))
  const scale = 128 / (step * 4)
  return <div>
    <div className="mb-1 flex flex-wrap justify-between gap-x-3 text-xs text-muted-foreground">
      <span>จำนวนครั้งที่ยืมและเบิกสำเร็จ</span>
      {width > containerWidth && <span>เลื่อนด้านข้างเพื่อดูทุกช่วง</span>}
    </div>
    <div ref={containerRef} role="region" aria-label={`กราฟการยืมและเบิก${annual ? 'รายปี เลื่อนแนวนอนเพื่อดูทุกปี' : 'รายเดือน เลื่อนแนวนอนเพื่อดูทุกเดือน'}`} tabIndex={0}
      className="relative overflow-x-auto rounded focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
      <svg role="group" aria-label={`กราฟแท่งซ้อนจำนวนครั้งที่ยืมและเบิกสำเร็จตาม${annual ? 'ปี' : 'เดือน'}ที่ส่งมอบหรืออนุมัติ`}
        viewBox={`0 0 ${width} 190`} style={{ minWidth: width }} width={width} height={190} className="block text-muted-foreground">
        {[0, 1, 2, 3, 4].map(index => <g key={index} aria-hidden="true">
          <line x1={48} x2={width - 8} y1={148 - index * 32} y2={148 - index * 32} className="stroke-border" strokeDasharray={index ? '3 5' : undefined} />
          <text x={38} y={152 - index * 32} textAnchor="end" fill="currentColor" fontSize={13}>{number.format(step * index)}</text>
        </g>)}
        {periods.map((period, index) => {
          const x = 48 + index * slot
          const barWidth = Math.min(28, slot - 12)
          return <g key={period.key}>
            {!period.future && <g aria-hidden="true">
              <rect x={x + (slot - barWidth) / 2} y={148 - period.borrowed * scale} width={barWidth} height={period.borrowed * scale} className="fill-primary" />
              <rect x={x + (slot - barWidth) / 2} y={148 - period.total * scale} width={barWidth} height={period.issued * scale} className="fill-chart-issued stroke-foreground" strokeWidth={period.issued ? 0.5 : 0} />
            </g>}
            <text x={x + slot / 2} y={period.future ? 142 : 142 - period.total * scale}
              textAnchor="middle" fill="currentColor" fontSize={13} fontWeight={period.total ? 600 : 400} aria-hidden="true">
              {period.future ? '—' : number.format(period.total)}
            </text>
            <Tooltip touch content={<DashboardChartTooltip
        title={period.fullLabel}
        value={period.future ? undefined : number.format(period.total)}
        unit="ครั้ง"
        items={[
          ...(period.borrowed > 0 ? [{ label: 'ยืม', value: number.format(period.borrowed), unit: 'ครั้ง', colorClass: 'bg-primary' }] : []),
          ...(period.issued > 0 ? [{ label: 'เบิก', value: number.format(period.issued), unit: 'ครั้ง', colorClass: 'bg-chart-issued' }] : []),
        ]}
        note={period.future ? 'ยังไม่ถึงช่วงเวลา' : undefined}
      />}>
            <rect x={x + 1} y={4} width={slot - 2} height={150} rx={3} tabIndex={0} role="img" aria-label={periodLabel(period)}
              className="fill-transparent outline-none focus-visible:stroke-ring focus-visible:stroke-2"
              onFocus={() => setActiveKey(period.key)} onBlur={() => setActiveKey(null)}
              onPointerUp={event => { if (event.pointerType !== 'mouse') setActiveKey(period.key) }}
              onMouseEnter={() => setActiveKey(period.key)} onMouseLeave={() => setActiveKey(null)} />
            </Tooltip>
            <text x={x + slot / 2} y={168} textAnchor="middle" fill="currentColor" fontSize={13} aria-hidden="true">{period.label}</text>
            {!annual && <text x={x + slot / 2} y={183} textAnchor="middle" fill="currentColor" fontSize={12} aria-hidden="true">{Number(period.key.split('-')[0]) + 543}</text>}
          </g>
        })}
      </svg>

    </div>
    <p aria-live="polite" aria-atomic="true" className="min-h-4 text-xs leading-4 text-muted-foreground">{active ? periodLabel(active) : null}</p>
  </div>
}
