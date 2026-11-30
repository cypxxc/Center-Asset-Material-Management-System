'use client'

import { Tooltip } from '@/components/ui/tooltip'
import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ComboCategoryItem {
 category: string
 totalQty: number
 activeQty: number
}

export interface CategoryComboChartProps {
 data: ComboCategoryItem[]
 totalValue?: number
 totalCount?: number
 activeCount?: number
 className?: string
}

export function truncateCategoryLabel(name: string, maxLen: number): string {
 if (!name || name.length <= maxLen) return name
 let cut = name.slice(0, maxLen)
 const thaiCombiningRegex = /[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/
 while (
 cut.length > 0 &&
 (thaiCombiningRegex.test(cut.slice(-1)) || thaiCombiningRegex.test(name.charAt(cut.length)))
 ) {
 cut = cut.slice(0, -1)
 }
 return `${cut.trim()}…`
}

export function CategoryComboChartSkeleton({ className }: { className?: string }) {
 return (
 <div
 className={cn(
 'bg-card text-card-foreground p-6 rounded border border-border/80 shadow-2xs min-h-[480px] flex flex-col justify-between animate-pulse print:hidden',
 className
 )}
 data-testid="category-combo-chart-skeleton"
 >
 {/* Top KPI Strip Skeleton */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 mb-6 border-b border-border/80">
 <div className="rounded border border-border/60 bg-muted/20 p-4">
 <div className="h-3 w-44 bg-muted/60 rounded mb-2" />
 <div className="h-8 w-48 bg-muted/80 rounded mb-2" />
 <div className="h-3 w-56 bg-muted/40 rounded" />
 </div>
 <div className="rounded border border-border/60 bg-muted/20 p-4">
 <div className="h-3 w-48 bg-muted/60 rounded mb-2" />
 <div className="flex items-center justify-between mb-2">
 <div className="h-8 w-20 bg-muted/80 rounded" />
 <div className="h-4 w-28 bg-muted/50 rounded" />
 </div>
 <div className="w-full h-2 bg-muted/50 rounded mb-2" />
 <div className="h-3 w-52 bg-muted/40 rounded" />
 </div>
 </div>

 {/* Chart Header */}
 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
 <div className="flex items-center gap-2">
 <div className="w-8 h-8 rounded bg-muted/60" />
 <div className="h-4 w-64 bg-muted/70 rounded" />
 </div>
 <div className="flex items-center gap-3">
 <div className="h-6 w-24 bg-muted/40 rounded" />
 <div className="h-6 w-24 bg-muted/40 rounded" />
 </div>
 </div>

 {/* Chart Visualization Area */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-center">
 <div className="lg:col-span-8 h-[280px] bg-muted/10 border border-border/50 rounded flex items-end gap-4 p-6">
 <div className="w-full h-[55%] bg-muted/40 rounded-t" />
 <div className="w-full h-[85%] bg-muted/40 rounded-t" />
 <div className="w-full h-[40%] bg-muted/40 rounded-t" />
 <div className="w-full h-[95%] bg-muted/40 rounded-t" />
 <div className="w-full h-[70%] bg-muted/40 rounded-t" />
 </div>
 <div className="lg:col-span-4 flex flex-col justify-center space-y-3">
 <div className="h-3 w-32 bg-muted/60 rounded" />
 <div className="h-14 w-full bg-muted/20 border border-border/50 rounded" />
 <div className="h-14 w-full bg-muted/20 border border-border/50 rounded" />
 <div className="h-14 w-full bg-muted/20 border border-border/50 rounded" />
 <div className="h-14 w-full bg-muted/20 border border-border/50 rounded" />
 </div>
 </div>
 </div>
 )
}

export function CategoryComboChart({
 data,
 totalValue,
 totalCount,
 activeCount,
 className,
}: CategoryComboChartProps) {
 const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

 // Filter out invalid items
 const validData = (data || []).filter((d) => d && typeof d.category === 'string')

 const hasKpis = totalValue !== undefined || totalCount !== undefined || activeCount !== undefined
 const safeTotalCount = totalCount ?? 0
 const safeActiveCount = activeCount ?? 0
 const activeRatePct = safeTotalCount > 0 ? Math.round((safeActiveCount / safeTotalCount) * 100) : 100
 const formattedTotalValue = (totalValue ?? 0).toLocaleString('th-TH')

 if (validData.length === 0) {
 return (
 <div
 className={cn(
 'bg-card text-card-foreground p-6 rounded border border-border/80 shadow-2xs min-h-[480px] print:hidden',
 className
 )}
 data-testid="category-combo-chart-card"
 >
 {hasKpis && (
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 mb-6 border-b border-border/80">
 {/* Metric 1: Total Valuation */}
 <div className="rounded border border-border/60 bg-muted/20 p-4">
 <div className="flex items-center justify-between">
 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
 มูลค่าทรัพย์สินทั้งหมด (Total Valuation)
 </p>
 <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2 py-0.5 rounded border border-border/40">
 THB / บาท
 </span>
 </div>
 <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-card-foreground mt-2">
 {formattedTotalValue} บาท
 </h3>
 <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
 <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
 คำนวณจากราคาต่อหน่วยที่บันทึกในทะเบียน
 </p>
 </div>

 {/* Metric 2: Active Rate */}
 <div className="rounded border border-border/60 bg-muted/20 p-4 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between">
 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
 สัดส่วนวัสดุพร้อมใช้งาน (Active Rate)
 </p>
 <span className="text-xs font-mono font-semibold text-muted-foreground bg-muted/60 px-2.5 py-0.5 rounded border border-border/40">
 {safeActiveCount.toLocaleString('th-TH')} / {safeTotalCount.toLocaleString('th-TH')} รายการ
 </span>
 </div>
 <div className="flex items-baseline gap-2 mt-2">
 <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-emerald-600 ">
 {activeRatePct}%
 </h3>
 <span className="text-xs font-medium text-emerald-600/80 ">
 ความพร้อมในการใช้งาน
 </span>
 </div>
 </div>
 <div className="mt-3">
 <div className="w-full h-2 bg-muted/80 rounded overflow-hidden">
 <div
 className="bg-emerald-500 h-full rounded transition-all duration-300"
 style={{ width: `${activeRatePct}%` }}
 />
 </div>
 <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
 <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
 วัสดุที่อยู่ในสถานะใช้งานปกติพร้อมปฏิบัติงาน
 </p>
 </div>
 </div>
 </div>
 )}

 <div className="flex items-center gap-2.5 mb-2">
 <div className="w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
 <BarChart3 className="w-4 h-4" />
 </div>
 <div>
 <h3 className="font-semibold text-sm text-card-foreground">
 แผนภูมิแท่งและแนวโน้มเปรียบเทียบสัดส่วนตามหมวดหมู่ (Category Combo Chart)
 </h3>
 <p className="text-xs text-muted-foreground">ไม่มีข้อมูลหมวดหมู่สำหรับแสดงผลแผนภูมิในขณะนี้</p>
 </div>
 </div>
 </div>
 )
 }

 // Calculate totals
 const overallTotal = validData.reduce((sum, d) => sum + (d.totalQty || 0), 0)
 const overallActive = validData.reduce((sum, d) => sum + (d.activeQty || 0), 0)

 // Chart dimensions
 const svgWidth = 600
 const svgHeight = 330
 const paddingLeft = 48
 const paddingRight = 48
 const paddingTop = 28
 const paddingBottom = 64

 const plotWidth = svgWidth - paddingLeft - paddingRight
 const plotHeight = svgHeight - paddingTop - paddingBottom
 const plotBottom = svgHeight - paddingBottom
 const plotTop = paddingTop
 const plotLeft = paddingLeft
 const plotRight = svgWidth - paddingRight

 // Calculate nice Y max for quantities
 const rawMax = Math.max(...validData.map((d) => Math.max(d.totalQty || 0, d.activeQty || 0)), 1)
 const getNiceMax = (val: number) => {
 if (val <= 4) return 4
 if (val <= 8) return 8
 if (val <= 12) return 12
 if (val <= 20) return 20
 if (val <= 50) return Math.ceil(val / 10) * 10
 if (val <= 100) return Math.ceil(val / 20) * 20
 if (val <= 500) return Math.ceil(val / 50) * 50
 if (val <= 1000) return Math.ceil(val / 100) * 100
 const factor = Math.pow(10, Math.floor(Math.log10(val)))
 return Math.ceil(val / factor) * factor
 }
 const yMax = getNiceMax(rawMax)

 // Y-axis grid levels (0%, 25%, 50%, 75%, 100%)
 const gridLevels = [0, 0.25, 0.5, 0.75, 1.0]

 const count = validData.length
 const slotWidth = plotWidth / count

 // Calculate coordinates for bars, line, and labels
 const categoriesRenderData = validData.map((item, index) => {
 const slotX = plotLeft + index * slotWidth
 const slotCenter = slotX + slotWidth / 2

 const maxBarWidth = Math.min(22, Math.max(6, (slotWidth - 14) / 2))
 const barGap = 2
 const totalBarWidth = maxBarWidth
 const activeBarWidth = maxBarWidth

 const totalQty = item.totalQty || 0
 const activeQty = item.activeQty || 0

 const totalH = Math.max(0, (totalQty / yMax) * plotHeight)
 const activeH = Math.max(0, (activeQty / yMax) * plotHeight)

 const totalX = slotCenter - totalBarWidth - barGap / 2
 const totalY = plotBottom - totalH

 const activeX = slotCenter + barGap / 2
 const activeY = plotBottom - activeH

 const usabilityRate = totalQty > 0 ? (activeQty / totalQty) * 100 : 0
 const clampedRate = Math.min(100, Math.max(0, usabilityRate))
 const lineY = plotBottom - (clampedRate / 100) * plotHeight
 const lineX = slotCenter

 return {
 index,
 category: item.category,
 totalQty,
 activeQty,
 usabilityRate,
 slotX,
 slotWidth,
 slotCenter,
 totalX,
 totalY,
 totalH,
 totalBarWidth,
 activeX,
 activeY,
 activeH,
 activeBarWidth,
 lineX,
 lineY,
 }
 })

 // Polyline points for Usability Trend Line
 const linePointsString = categoriesRenderData.map((d) => `${d.lineX},${d.lineY}`).join(' ')
 const categorySummary = (item: (typeof categoriesRenderData)[number]) =>
   `${item.category} · พร้อมใช้ ${item.activeQty}/${item.totalQty} (${Math.round(item.usabilityRate)}%)`


 return (
 <div
 className={cn(
 'bg-card text-card-foreground p-6 rounded border border-border/80 shadow-2xs min-h-[480px] print:hidden',
 className
 )}
 data-testid="category-combo-chart-card"
 >
 {/* Top KPI Strip */}
 {hasKpis && (
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 mb-6 border-b border-border/80">
 {/* Metric 1: Total Valuation */}
 <div className="rounded border border-border/60 bg-muted/20 p-4">
 <div className="flex items-center justify-between">
 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
 มูลค่าทรัพย์สินทั้งหมด (Total Valuation)
 </p>
 <span className="text-xs font-mono text-muted-foreground bg-muted/60 px-2 py-0.5 rounded border border-border/40">
 THB / บาท
 </span>
 </div>
 <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-card-foreground mt-2">
 {formattedTotalValue} บาท
 </h3>
 <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
 <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary" />
 คำนวณจากราคาต่อหน่วยที่บันทึกในทะเบียน
 </p>
 </div>

 {/* Metric 2: Active Rate */}
 <div className="rounded border border-border/60 bg-muted/20 p-4 flex flex-col justify-between">
 <div>
 <div className="flex items-center justify-between">
 <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
 สัดส่วนวัสดุพร้อมใช้งาน (Active Rate)
 </p>
 <span className="text-xs font-mono font-semibold text-muted-foreground bg-muted/60 px-2.5 py-0.5 rounded border border-border/40">
 {safeActiveCount.toLocaleString('th-TH')} / {safeTotalCount.toLocaleString('th-TH')} รายการ
 </span>
 </div>
 <div className="flex items-baseline gap-2 mt-2">
 <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-mono text-emerald-600 ">
 {activeRatePct}%
 </h3>
 <span className="text-xs font-medium text-emerald-600/80 ">
 ความพร้อมในการใช้งาน
 </span>
 </div>
 </div>
 <div className="mt-3">
 <div className="w-full h-2 bg-muted/80 rounded overflow-hidden">
 <div
 className="bg-emerald-500 h-full rounded transition-all duration-500"
 style={{ width: `${activeRatePct}%` }}
 />
 </div>
 <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1.5">
 <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500" />
 วัสดุที่อยู่ในสถานะใช้งานปกติพร้อมปฏิบัติงาน
 </p>
 </div>
 </div>
 </div>
 )}

 {/* Header & Legend */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
 <BarChart3 className="w-4 h-4" />
 </div>
 <div>
 <h3 className="font-semibold text-sm text-card-foreground">
 แผนภูมิแท่งและแนวโน้มเปรียบเทียบสัดส่วนตามหมวดหมู่ (Category Combo Chart)
 </h3>
 <p className="text-xs text-muted-foreground mt-0.5">
 เปรียบเทียบปริมาณทั้งหมด ปริมาณพร้อมใช้งาน และอัตราความพร้อมใช้งานในแต่ละหมวดหมู่
 </p>
 </div>
 </div>

 {/* Legend */}
 <div className="flex flex-wrap items-center gap-2 text-xs">
 <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-muted/30 border border-border/60">
 <span className="w-2.5 h-2.5 rounded bg-blue-500 inline-block" />
 <span className="font-medium text-card-foreground">
 จำนวนทั้งหมด: <span className="font-mono font-bold text-blue-600 ">{overallTotal.toLocaleString('th-TH')}</span>
 </span>
 </div>
 <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-muted/30 border border-border/60">
 <span className="w-2.5 h-2.5 rounded bg-emerald-500 inline-block" />
 <span className="font-medium text-card-foreground">
 พร้อมใช้งาน: <span className="font-mono font-bold text-emerald-600 ">{overallActive.toLocaleString('th-TH')}</span>
 </span>
 </div>
 <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-muted/30 border border-border/60">
 <span className="w-4 h-0.5 bg-amber-500 inline-block relative">
 <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
 </span>
 <span className="font-medium text-card-foreground">
 อัตราความพร้อมใช้งาน (% Usability)
 </span>
 </div>
 </div>
 </div>

 {/* Chart Layout: Grid with SVG & Category Breakdown */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-4">
 {/* Combo Chart SVG Visualizer */}
 <div className="lg:col-span-8 flex items-center justify-center relative">
 <svg
 viewBox={`0 0 ${svgWidth} ${svgHeight}`}
 className="w-full max-w-full h-auto overflow-visible select-none"
 role="group"
 aria-label="แผนภูมิแท่งและแนวโน้มเปรียบเทียบสัดส่วนวัสดุตามหมวดหมู่"
 >
 {/* Horizontal Grid Lines and Y-Axis Ticks */}
 {gridLevels.map((level) => {
 const yVal = plotBottom - level * plotHeight
 const qtyTick = Math.round(yMax * level)
 const pctTick = Math.round(level * 100)

 return (
 <g key={`grid-lvl-${level}`}>
 {/* Grid Line */}
 <line
 x1={plotLeft}
 y1={yVal}
 x2={plotRight}
 y2={yVal}
 className={cn(
 level === 0 ? 'stroke-border stroke-1' : 'stroke-border/60 stroke-1'
 )}
 strokeDasharray={level === 0 ? undefined : '3 3'}
 />

 {/* Left Y-axis Label: Quantity */}
 <text
 x={plotLeft - 8}
 y={yVal + 3}
 textAnchor="end"
 className="fill-muted-foreground text-xs font-mono select-none"
 >
 {qtyTick}
 </text>

 {/* Right Y-axis Label: Usability Rate % */}
 <text
 x={plotRight + 8}
 y={yVal + 3}
 textAnchor="start"
 className="fill-amber-600 text-xs font-mono font-medium select-none"
 >
 {pctTick}%
 </text>
 </g>
 )
 })}

 {/* Hover Column Highlights */}
 {categoriesRenderData.map((d) => {
 const isHovered = hoveredIndex === d.index
 if (!isHovered) return null
 return (
 <rect
 key={`hover-col-${d.index}`}
 x={d.slotX}
 y={plotTop}
 width={d.slotWidth}
 height={plotHeight}
 className="fill-muted/40 transition-opacity duration-150 pointer-events-none rounded"
 />
 )
 })}

 {/* Category Bars: Total Quantity (Primary Blue) & Active Quantity (Emerald Green) */}
 {categoriesRenderData.map((d) => {
 const isHovered = hoveredIndex === d.index

 return (
 <Tooltip key={`bars-${d.index}`} content={categorySummary(d)}>
 <g
 tabIndex={0}
 aria-label={categorySummary(d)}
 onFocus={() => setHoveredIndex(d.index)}
 onBlur={() => setHoveredIndex(null)}
 onMouseEnter={() => setHoveredIndex(d.index)}
 onMouseLeave={() => setHoveredIndex(null)}
 className="cursor-pointer"
 >
 {/* Total Quantity Bar (Blue) */}
 <rect
 x={d.totalX}
 y={d.totalY}
 width={d.totalBarWidth}
 height={d.totalH}
 rx="3"
 className={cn(
 'transition-all duration-200',
 isHovered
 ? 'fill-blue-600 drop-shadow-sm'
 : 'fill-blue-500 hover:fill-blue-600'
 )}
 >
 </rect>

 {/* Active Quantity Bar (Emerald) */}
 <rect
 x={d.activeX}
 y={d.activeY}
 width={d.activeBarWidth}
 height={d.activeH}
 rx="3"
 className={cn(
 'transition-all duration-200',
 isHovered
 ? 'fill-emerald-600 drop-shadow-sm'
 : 'fill-emerald-500 hover:fill-emerald-600'
 )}
 >
 </rect>
 </g>
 </Tooltip>
 )
 })}

 {/* Usability Trend Line (Amber / Violet) */}
 <polyline
 points={linePointsString}
 fill="none"
 className="stroke-amber-500 transition-all duration-200 pointer-events-none"
 strokeWidth="2.5"
 strokeLinecap="round"
 strokeLinejoin="round"
 />

 {/* Usability Trend Dots */}
 {categoriesRenderData.map((d) => {
 const isHovered = hoveredIndex === d.index

 return (
 <Tooltip key={`dot-group-${d.index}`} content={categorySummary(d)}>
 <g
 tabIndex={0}
 aria-label={categorySummary(d)}
 onFocus={() => setHoveredIndex(d.index)}
 onBlur={() => setHoveredIndex(null)}
 onMouseEnter={() => setHoveredIndex(d.index)}
 onMouseLeave={() => setHoveredIndex(null)}
 className="cursor-pointer"
 >
 <circle
 cx={d.lineX}
 cy={d.lineY}
 r={isHovered ? 6 : 4}
 className={cn(
 'fill-amber-500 stroke-card stroke-2 transition-all duration-200',
 isHovered && 'stroke-primary stroke-[2.5]'
 )}
 >
 </circle>
 </g>
 </Tooltip>
 )
 })}

 {/* X-Axis Category Labels: Dynamic Rotation */}
 {categoriesRenderData.map((d) => {
 const isHovered = hoveredIndex === d.index
 const shouldRotate = count > 5 || slotWidth < 70
 const maxLabelLen = shouldRotate ? 14 : 10
 const displayLabel = truncateCategoryLabel(d.category, maxLabelLen)
 const labelY = plotBottom + (shouldRotate ? 14 : 18)

 return (
 <Tooltip key={`x-label-${d.index}`} content={categorySummary(d)}>
 <text
 tabIndex={0}
 aria-label={categorySummary(d)}
 onFocus={() => setHoveredIndex(d.index)}
 onBlur={() => setHoveredIndex(null)}
 x={d.slotCenter}
 y={labelY}
 textAnchor={shouldRotate ? 'end' : 'middle'}
 transform={
 shouldRotate
 ? `rotate(-35, ${d.slotCenter}, ${labelY})`
 : undefined
 }
 className={cn(
 'text-xs text-xs transition-colors duration-200 cursor-pointer select-none',
 isHovered
 ? 'fill-primary font-bold'
 : 'fill-card-foreground font-medium'
 )}
 onMouseEnter={() => setHoveredIndex(d.index)}
 onMouseLeave={() => setHoveredIndex(null)}
 >
 {displayLabel}
 </text>
 </Tooltip>
 )
 })}

 </svg>
 </div>

 {/* Category Breakdown Details List */}
 <div className="lg:col-span-4 flex flex-col justify-center space-y-2.5">
 <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 flex items-center justify-between">
 <span>รายละเอียดแต่ละหมวดหมู่</span>
 <span className="text-xs font-mono text-muted-foreground font-normal">
 {hoveredIndex !== null ? 'กำลังเลือกดู' : 'ชี้เพื่อดูเจาะจง'}
 </span>
 </div>

 <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
 {validData.map((item, idx) => {
 const isHovered = hoveredIndex === idx
 const total = item.totalQty || 0
 const active = item.activeQty || 0
 const activePct = total > 0 ? Math.round((active / total) * 100) : 0

 return (
 <Tooltip key={item.category} content={`${item.category} · พร้อมใช้งาน ${active}/${total} ชิ้น (${activePct}%) · อื่นๆ ${Math.max(0, total - active)} ชิ้น`}>
 <div tabIndex={0} onFocus={() => setHoveredIndex(idx)} onBlur={() => setHoveredIndex(null)}
 onMouseEnter={() => setHoveredIndex(idx)}
 onMouseLeave={() => setHoveredIndex(null)}
 className={cn(
 'p-2.5 rounded border transition-all duration-200 cursor-pointer text-xs',
 isHovered
 ? 'bg-muted border-primary shadow-2xs'
 : 'bg-muted/20 border-border/60 hover:bg-muted/50 hover:border-border'
 )}
 >
 <div className="flex items-center justify-between mb-1.5">
 <span className="font-semibold text-card-foreground truncate max-w-[130px]">
 {item.category}
 </span>
 <span className="font-mono text-xs text-muted-foreground">
 <span className="font-bold text-emerald-600 ">{active}</span> /{' '}
 <span className="font-bold text-blue-600 ">{total}</span> ชิ้น ({activePct}%)
 </span>
 </div>

 {/* Dual comparison bar */}
 <div className="w-full h-2 bg-muted/80 rounded overflow-hidden flex">
 <div
 className="bg-emerald-500 h-full transition-all duration-300"
 style={{ width: `${activePct}%` }}
 />
 <div
 className="bg-blue-400/40 h-full transition-all duration-300"
 style={{ width: `${100 - activePct}%` }}
 />
 </div>
 </div>
 </Tooltip>
 )
 })}
 </div>
 </div>
 </div>
 </div>
 )
}
