'use client'

import { WorkspaceFooter } from '@/components/layout/workspace-footer'
import { Tooltip } from '@/components/ui/tooltip'
import { useState, useTransition, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import {
 Activity,
 Monitor,
 Boxes,
 Clock,
 FileEdit,
 CheckCircle2,
} from 'lucide-react'
import { AuditActionFilter } from '@/features/admin/components/audit-action-filter'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { SearchInput } from '@/components/ui/search-input'
import { FilterDropdown, type FilterOption } from '@/components/ui/filter-dropdown'
import { EmptyState } from '@/components/ui/empty-state'
import { GroupedTransactionsTable } from './grouped-transactions-table'
import type { DisbursementRow, CentralAvailableItem } from '@/features/disbursements/types'
import { BorrowCatalogView } from '@/features/disbursements/components/borrow-catalog-view'
import { getPageNumbers } from '../pagination'

const DisbursementCreateModal = dynamic(() => import('./disbursement-create-modal').then((module) => module.DisbursementCreateModal))
const CustodyHistoryPanel = dynamic(() => import('./custody-history-panel').then((module) => module.CustodyHistoryPanel))

const DISBURSEMENT_STATUS_OPTIONS: FilterOption[] = [
  { value: 'pending_approval', label: 'รออนุมัติ', colorDot: 'bg-amber-500' },
  { value: 'active_borrow', label: 'อนุมัติแล้ว / กำลังยืม', colorDot: 'bg-amber-500' },
  { value: 'rejected', label: 'ไม่อนุมัติ', colorDot: 'bg-rose-500' },
]

const HISTORY_STATUS_OPTIONS: FilterOption[] = [
 { value: 'confirmed', label: 'เบิกอนุมัติแล้ว' },
 { value: 'cancelled', label: 'ยกเลิกแล้ว' },
 { value: 'reversed', label: 'คืนสภาพแล้ว' },
 { value: 'returned', label: 'คืนครบแล้ว' },
 { value: 'rejected', label: 'ไม่อนุมัติ' },
]

interface DisbursementListClientProps {
 materialApprovalSlaHours?: number | null
 initialItems: DisbursementRow[]
 total: number
 currentPage: number
 pageSize: number
 totalPages: number
 currentQ: string
 currentStatus: string
 currentType: string
 canCreate: boolean
 stats?: {
 total: number
 active_borrow: number
 draft: number
 confirmed: number
 pending_approval?: number
 }
 centralItems?: CentralAvailableItem[]
 userRole?: string
 initialTab?: 'catalog' | 'documents' | 'requests' | 'history'
}

export function DisbursementListClient({
 materialApprovalSlaHours = null,
 initialItems,
 total,
 currentPage,
 pageSize,
 totalPages,
 currentQ,
 currentStatus,
 currentType,
 canCreate,
 stats,
 centralItems = [],
 userRole = 'user',
 initialTab,
}: DisbursementListClientProps) {
 const router = useRouter()
 const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
 const [custodyRevision, setCustodyRevision] = useState(0)
 const [isPending, startTransition] = useTransition()
 const [activeTab, setActiveTab] = useState<'catalog' | 'documents' | 'requests' | 'history'>(
 initialTab || 'catalog'
 )
 const [q, setQ] = useState(currentQ)
 const [catalogQuery, setCatalogQuery] = useState('')
 const [catalogType, setCatalogType] = useState<'asset' | 'material'>('asset')
 const catalogItems = centralItems.filter(item => item.item_type === catalogType)
 const [cartContainer, setCartContainer] = useState<HTMLDivElement | null>(null)
 const [status, setStatus] = useState(currentStatus)
 const [type, setType] = useState(currentType)
 const navigationState = JSON.stringify([initialTab, currentQ, currentStatus, currentType])
 const [previousNavigation, setPreviousNavigation] = useState(navigationState)
 if (previousNavigation !== navigationState) {
 setPreviousNavigation(navigationState)
 setActiveTab(initialTab || 'catalog')
 setQ(currentQ)
 setStatus(currentStatus)
 setType(currentType)
 }

 const applyFilters = useCallback(
 (newQ = q, newStatus = status, newType = type, newPage = 1, newTab: 'documents' | 'requests' | 'history' = activeTab === 'history' ? 'history' : activeTab === 'requests' ? 'requests' : 'documents') => {
 const params = new URLSearchParams()
 params.set('tab', newTab)
 if (newTab === 'history') params.set('action', 'approval_history')
 if (newQ.trim()) params.set('q', newQ.trim())
 params.set('status', newStatus || 'all')
 if (newType) params.set('type', newType)
 if (newPage > 1) params.set('page', String(newPage))
 startTransition(() => {
 router.replace(`${activeTab === 'history' ? '/admin/audit-logs' : '/disbursements'}?${params}`, { scroll: false })
 })
 },
 [q, status, type, router, activeTab]
 )

 function handleSearchChange(val: string) {
 setQ(val)
 if (userRole === 'admin' && activeTab === 'documents') return
 applyFilters(val, status, type, 1)
 }

 function handleSearchClear() {
 setQ('')
 if (userRole === 'admin' && activeTab === 'documents') return
 applyFilters('', status, type, 1)
 }

 function handleClearAll() {
 setQ('')
 setStatus('all')
 setType('')
 applyFilters('', 'all', '', 1)
 }

 const startIdx = total === 0 ? 0 : (currentPage - 1) * pageSize + 1
 const endIdx = Math.min(currentPage * pageSize, total)

 const hasActiveFilters = Boolean(q || (status && status !== 'all') || type)

 return (
 <div className="relative flex h-full flex-col overflow-hidden bg-background text-foreground font-sans">
 <div className="flex min-h-0 flex-1 min-w-0 overflow-hidden">
 {/* Main Content Area */}
 <main className="flex flex-1 flex-col min-w-0 overflow-hidden bg-background">
 {/* ZONE 1: Page Header (Title + Summary Badge + Primary Action Button) */}
 <div className="shrink-0 border-b border-border bg-card px-4 py-2 sm:px-6 min-h-14 flex items-center">
 <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 w-full">
 {/* Left: Main Title & Count Badge */}
 <div className="flex items-center gap-3 min-w-0">
 <h1 className="text-lg leading-relaxed font-semibold text-foreground">
 {activeTab === 'history' ? 'ประวัติการอนุมัติ' : activeTab === 'documents' ? (userRole === 'user' ? 'รายการของฉัน' : 'จ่าย') : activeTab === 'requests' ? 'อนุมัติ' : 'เบิก - ยืม'}
 </h1>
 <span className="inline-flex items-center rounded bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary border border-primary/20 shrink-0">
 {activeTab === 'catalog'
 ? `${catalogItems.length} รายการ${catalogType === 'material' ? 'พร้อมเบิก' : 'พร้อมเบิก/ยืม'}`
 : userRole === 'admin' && activeTab === 'documents' ? 'ผู้ถือครอง' : `${total.toLocaleString()} รายการเอกสาร`}
 </span>
 </div>

 {/* Right: Primary Action Button */}
 <div className="flex items-center gap-2 shrink-0">
 {canCreate && userRole === 'admin' && activeTab === 'documents' && (
 <Button variant="outline-primary"
 onClick={() => setIsCreateModalOpen(true)}
 className="h-8 rounded text-xs px-3.5 gap-1.5 transition-colors cursor-pointer inline-flex items-center shrink-0"
 >
 <span>สั่งจ่าย</span>
 </Button>
 )}

 </div>
 </div>
 </div>

 {/* Search and filters */}
 <div className={cn(
 'flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-4 sm:px-6',
 userRole === 'admin' && (activeTab === 'requests' || activeTab === 'documents') ? 'bg-card/60 py-2.5' : 'bg-card py-1.5'
 )}>
 {userRole !== 'admin' && activeTab !== 'history' && (
 <div className={cn('flex shrink-0 gap-1 rounded bg-muted p-0.5', userRole === 'user' && 'order-4', userRole === 'user' && activeTab !== 'catalog' && 'ml-auto')} role="group" aria-label="รายการของฉัน">
 <button
 type="button"
 onClick={() => { setActiveTab('documents'); applyFilters('', 'all', '', 1, 'documents') }}
 aria-pressed={activeTab === 'documents'}
 className={cn(
 'min-h-9 flex-1 rounded px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex-none',
 activeTab === 'documents'
 ? 'bg-background text-primary shadow-xs'
 : 'text-muted-foreground hover:bg-background/50 hover:text-foreground'
 )}
 >
 รายการของฉัน
 </button>
 </div>
 )}
 <div className={cn(
 'order-1 w-full min-w-0 sm:w-auto',
 userRole === 'admin' && (activeTab === 'requests' || activeTab === 'documents')
 ? 'w-full sm:w-auto sm:min-w-40 sm:max-w-xs sm:flex-1'
 : 'sm:max-w-md sm:flex-1'
 )}>
 <SearchInput
 key={activeTab}
 value={activeTab === 'catalog' ? catalogQuery : q}
 onChange={activeTab === 'catalog' ? setCatalogQuery : handleSearchChange}
 onClear={activeTab === 'catalog' ? () => setCatalogQuery('') : handleSearchClear}
 debounceMs={activeTab === 'catalog' ? 300 : 500}
 placeholder={activeTab === 'catalog' ? catalogType === 'material' ? 'ค้นหาชื่อวัสดุ, สถานที่จัดเก็บ...' : 'ค้นหาชื่อ, หมายเลขครุภัณฑ์, ยี่ห้อ, รุ่น, สถานที่...' : userRole === 'admin' && activeTab === 'documents' ? 'ค้นหาสิ่งของ, ผู้ถือครอง, ผู้ทำรายการ...' : 'ค้นหาเลขที่เอกสาร, ผู้รับ/ยืม, กลุ่มงาน...'}
 aria-label={activeTab === 'catalog' ? catalogType === 'material' ? 'ค้นหาวัสดุ' : 'ค้นหาครุภัณฑ์' : userRole === 'admin' && activeTab === 'documents' ? 'ค้นหาประวัติผู้ถือครอง' : 'ค้นหาเอกสารเบิกจ่าย'}
 className="h-9 text-xs"
 />
 </div>
 {activeTab === 'catalog' && (
 <div className="order-2 flex min-w-0 flex-wrap items-center gap-2 sm:ml-auto">
 <div className="inline-flex flex-wrap gap-2" role="group" aria-label="ประเภทสิ่งของ">
 <button
 type="button"
 onClick={() => {
   setCatalogType('asset')
   setCatalogQuery('')
   setActiveTab('catalog')
   router.push('/disbursements?tab=catalog', { scroll: false })
 }}
 aria-pressed={catalogType === 'asset'}
 className={cn(
   'inline-flex min-h-9 items-center justify-center gap-1.5 rounded border px-3.5 py-1.5 lg:min-h-8 lg:px-2 lg:py-1 text-xs font-semibold transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring',
   catalogType === 'asset'
     ? 'border-primary/20 bg-primary/10 text-primary'
     : 'border-input bg-card text-card-foreground hover:bg-muted'
 )}
 >
 <Monitor className="size-4 shrink-0" aria-hidden="true" />
 ครุภัณฑ์
 </button>
 <button
 type="button"
 onClick={() => {
   setCatalogType('material')
   setCatalogQuery('')
   setActiveTab('catalog')
   router.push('/disbursements?tab=catalog', { scroll: false })
 }}
 aria-pressed={catalogType === 'material'}
 className={cn(
   'inline-flex min-h-9 items-center justify-center gap-1.5 rounded border px-3.5 py-1.5 lg:min-h-8 lg:px-2 lg:py-1 text-xs font-semibold transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring',
   catalogType === 'material'
     ? 'border-primary/20 bg-primary/10 text-primary'
     : 'border-input bg-card text-card-foreground hover:bg-muted'
 )}
 >
 <Boxes className="size-4 shrink-0" aria-hidden="true" />
 วัสดุ
 </button>
 </div>
 <div ref={setCartContainer} className="shrink-0" />
 </div>
 )}
 {activeTab !== 'catalog' && (userRole !== 'admin' || activeTab === 'requests' || activeTab === 'history') && (
 <div className="order-3 min-w-0">
 {/* Dropdown Filters */}
 <div className="flex flex-wrap items-center gap-2 min-w-0">
 {activeTab === 'history' && <AuditActionFilter value="approval_history" />}
 {/* Status Filter */}
 {activeTab !== 'requests' && !(userRole === 'user' && activeTab === 'documents') && <FilterDropdown
 label="สถานะ"
 ariaLabel="กรองตามสถานะเอกสาร"
 name="status"
 value={status === 'all' ? '' : status}
 options={activeTab === 'history' ? HISTORY_STATUS_OPTIONS : DISBURSEMENT_STATUS_OPTIONS}
 onChange={(val) => {
 setStatus(val || 'all')
 applyFilters(q, val || 'all', type, 1)
 }}
 icon={<Activity className="h-3.5 w-3.5" />}
 allLabel="ทั้งหมด (สถานะ)"
 />}

 {activeTab !== 'requests' && activeTab !== 'history' && !(userRole === 'user' && activeTab === 'documents') && <Button type="button" variant="ghost" size="sm" onClick={() => { setQ(''); setStatus('all'); setType(''); applyFilters('', 'all', '', 1) }}>ดูประวัติทั้งหมด</Button>}

 {/* Quick Reset Filters Button */}
 {hasActiveFilters && activeTab !== 'history' && (
 <Tooltip content="ล้างตัวกรองทั้งหมด"><Button
 type="button"
 variant="ghost"
 size="sm"
 onClick={handleClearAll}
 className="h-9 px-2.5 inline-flex items-center gap-1.5 text-xs text-destructive hover:text-destructive hover:bg-destructive/10 border border-transparent hover:border-destructive/20 transition-colors cursor-pointer shrink-0"
 aria-label="ล้างตัวกรอง"
 >
 <span>ล้างตัวกรอง</span>
 </Button></Tooltip>
 )}
 </div>
 </div>
 )}
 </div>

 {activeTab === 'catalog' ? (
 <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
 <BorrowCatalogView
 catalogType={catalogType}
 cartContainer={cartContainer}
 items={centralItems}
 searchQuery={catalogQuery}
 onSwitchToDocs={() => router.refresh()}
 onSuccess={() => router.refresh()}
 />
 </div>
 ) : userRole === 'admin' && activeTab === 'documents' ? (
 <CustodyHistoryPanel query={q} revision={custodyRevision} />
 ) : (
 <>
 {/* ZONE 3: Main Table Area with Transition Dimming */}
 <div className={cn('flex-1 min-h-0 overflow-auto bg-background transition-opacity duration-150', isPending && 'opacity-60 pointer-events-none')}>
 {initialItems.length === 0 ? (
 <div className="p-4 sm:p-6">
 {activeTab === 'requests' || activeTab === 'history' ? (
 <p role="status" className="flex min-h-[250px] flex-col items-center justify-center rounded border border-dashed border-border bg-card p-4 text-center text-sm text-muted-foreground shadow-xs sm:p-6">
 {hasActiveFilters ? 'ไม่พบรายการตามเงื่อนไขที่ค้นหา' : activeTab === 'history' ? 'ยังไม่มีประวัติการอนุมัติ' : 'ไม่มีคำขอรออนุมัติ'}
 </p>
 ) : (
 <EmptyState
 className="p-4 sm:p-6"
 icon={<Boxes className="h-10 w-10 text-muted-foreground/60" />}
 title={hasActiveFilters ? 'ไม่พบเอกสารตามเงื่อนไขที่ค้นหา' : 'ยังไม่มีประวัติการเบิก-จ่าย'}
 description={
 hasActiveFilters
 ? 'ลองปรับคำค้นหา หรือล้างตัวกรองเพื่อเรียกดูเอกสารทั้งหมด'
 : 'เริ่มต้นบันทึกการเบิกจ่ายวัสดุสิ้นเปลือง ส่งมอบ หรือยืม-คืนครุภัณฑ์เพื่อติดตามสถานะ'
 }
 action={
 hasActiveFilters ? (
 <Button
 type="button"
 variant="outline"
 size="sm"
 onClick={handleClearAll}
 className="gap-1.5"
 >
 <span>ล้างตัวกรองทั้งหมด</span>
 </Button>
 ) : undefined
 }
 />
 )}
 </div>
 ) : (
 <GroupedTransactionsTable documents={initialItems} userRole={userRole} historyMode={activeTab === 'history'} materialApprovalSlaHours={materialApprovalSlaHours} />
 )}
 </div>

 {/* ZONE 4: Sticky Footer with Server-Side Pagination Controls */}
 <WorkspaceFooter className="flex min-h-12 flex-wrap gap-3 py-2.5 shrink-0 items-center justify-between border-t border-border bg-card px-4 text-xs text-muted-foreground shadow-inner z-10 min-w-0">
 <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
 <span className="rounded border border-border bg-muted px-2.5 py-1 text-xs font-bold text-card-foreground shrink-0">
 {total > 0
 ? `แสดง ${startIdx}–${endIdx} จาก ${total.toLocaleString()} รายการ`
 : 'แสดง 0 จาก 0 รายการ'}
 </span>

 {activeTab !== 'history' && stats?.active_borrow !== undefined && stats.active_borrow > 0 && (
 <Tooltip content="เอกสารที่มีรายการกำลังยืม"><span tabIndex={0}
 className="inline-flex items-center gap-1.5 rounded border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-800 shrink-0 select-none"
 >
 <Clock className="h-3 w-3" />
 <span>กำลังยืม: {stats.active_borrow}</span>
 </span></Tooltip>
 )}

 {activeTab !== 'history' && stats?.draft !== undefined && stats.draft > 0 && (
 <Tooltip content="เอกสารฉบับร่าง"><span tabIndex={0}
 className="inline-flex items-center gap-1.5 rounded border border-slate-500/20 bg-slate-500/10 px-2.5 py-1 text-xs font-semibold text-foreground shrink-0 select-none"
 >
 <FileEdit className="h-3 w-3" />
 <span>ฉบับร่าง: {stats.draft}</span>
 </span></Tooltip>
 )}

 {activeTab !== 'history' && stats?.confirmed !== undefined && stats.confirmed > 0 && (
 <Tooltip content="เอกสารที่ยืนยันแล้ว"><span tabIndex={0}
 className="inline-flex items-center gap-1.5 rounded border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-800 shrink-0 select-none"
 >
 <CheckCircle2 className="h-3 w-3" />
 <span>ยืนยันแล้ว: {stats.confirmed}</span>
 </span></Tooltip>
 )}
 </div>

 {/* Server-Side Pagination Controls matching items explorer */}
 <nav aria-label="การแบ่งหน้าเอกสาร" className="flex max-w-full flex-wrap items-center gap-1.5 sm:gap-2">
 <Button
 variant="outline"
 size="sm"
 disabled={currentPage <= 1 || isPending}
 onClick={() => applyFilters(q, status, type, currentPage - 1)}
 className="h-8 px-2.5 text-xs"
 aria-label="หน้าก่อนหน้า"
 >
 ก่อนหน้า
 </Button>

 <div className="flex items-center gap-1">
 {getPageNumbers(currentPage, totalPages).map((item, idx) => {
 if (item === 'ellipsis') {
 return (
 <span key={`ellipsis-${idx}`} className="px-1.5 text-xs text-muted-foreground select-none" aria-hidden="true">
 …
 </span>
 )
 }
 const isCurrent = item === currentPage
 return (
 <button
 key={item}
 type="button"
 disabled={isPending}
 onClick={() => applyFilters(q, status, type, item)}
 aria-current={isCurrent ? 'page' : undefined}
 aria-label={`หน้า ${item}`}
 className={cn(
 'flex h-8 min-w-8 items-center justify-center rounded border px-2 text-xs font-semibold transition-colors cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-ring',
 isCurrent
 ? 'border-primary/40 bg-primary/10 text-primary shadow-xs font-bold'
 : 'border-transparent text-muted-foreground hover:bg-muted hover:text-foreground'
 )}
 >
 {item}
 </button>
 )
 })}
 </div>

 <Button
 variant="outline"
 size="sm"
 disabled={currentPage >= totalPages || isPending}
 onClick={() => applyFilters(q, status, type, currentPage + 1)}
 className="h-8 px-2.5 text-xs"
 aria-label="หน้าถัดไป"
 >
 ถัดไป
 </Button>
 </nav>
 </WorkspaceFooter>
 </>
 )}
 {isCreateModalOpen && canCreate && userRole === 'admin' && (
 <DisbursementCreateModal onClose={() => setIsCreateModalOpen(false)} onSuccess={() => { setIsCreateModalOpen(false); setCustodyRevision((value) => value + 1); router.refresh() }} />
 )}
 </main>
 </div>
 </div>
 )
}
