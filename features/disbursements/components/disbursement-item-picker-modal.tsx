'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import {
 Search,
 X,
 Check,
 Package,
 Tag,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FilterDropdown, type FilterOption } from '@/components/ui/filter-dropdown'
import type { DisbursementTransactionType, DisbursementSelectableItem } from '@/features/disbursements/types'
import { isCentralDisbursementItem } from '../central-items'
import { TruncatedTextTooltip } from '@/components/ui/truncated-text-tooltip'

interface DisbursementItemPickerModalProps {
 open: boolean
 onClose: () => void
 onSelectItems: (itemIds: string[]) => void
 transactionType: DisbursementTransactionType
 availableItems: DisbursementSelectableItem[]
 alreadySelectedIds: string[]
}

export function DisbursementItemPickerModal({
 open,
 onClose,
 onSelectItems,
 transactionType,
 availableItems,
 alreadySelectedIds,
}: DisbursementItemPickerModalProps) {
 if (!open) return null

 return (
 <DisbursementItemPickerModalContent
 key={transactionType}
 open={open}
 onClose={onClose}
 onSelectItems={onSelectItems}
 transactionType={transactionType}
 availableItems={availableItems}
 alreadySelectedIds={alreadySelectedIds}
 />
 )
}

function DisbursementItemPickerModalContent({
 onClose,
 onSelectItems,
 transactionType,
 availableItems,
 alreadySelectedIds,
}: DisbursementItemPickerModalProps) {
 const [searchTerm, setSearchTerm] = useState('')
 const [selectedCategory, setSelectedCategory] = useState<string>('all')
 const [hideOutOfStock, setHideOutOfStock] = useState<boolean>(transactionType === 'material_issue')
 const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

 const dialogRef = useRef<HTMLDivElement>(null)
 const searchInputRef = useRef<HTMLInputElement>(null)

 // Focus input and ESC key handler
 useEffect(() => {
 searchInputRef.current?.focus()

 const handleKeyDown = (e: KeyboardEvent) => {
 if (e.key === 'Escape') {
 onClose()
 }
 }
 window.addEventListener('keydown', handleKeyDown)
 return () => window.removeEventListener('keydown', handleKeyDown)
 }, [onClose])


 // Extract unique categories from items
 const categories = useMemo(() => {
 const map = new Map<string, string>()
 availableItems.forEach((it) => {
 if (it.category?.id && it.category?.name) {
 map.set(it.category.id, it.category.name)
 }
 })
 return Array.from(map.entries()).map(([id, name]) => ({ id, name }))
 }, [availableItems])

 const categoryOptions: FilterOption[] = useMemo(
 () => categories.map((cat) => ({ value: cat.id, label: cat.name })),
 [categories]
 )

 // Filter items matching the transaction type first
 const typeEligibleItems = useMemo(() => {
 return availableItems.filter((it) => {
 if (transactionType === 'material_issue') {
 return it.item_type === 'material'
 }
 if (!isCentralDisbursementItem(it)) return false
 if (transactionType === 'asset_borrow') {
 return isCentralDisbursementItem(it) && it.quantity >= 1
 }
 return it.item_type === 'asset'
 })
 }, [availableItems, transactionType])

 // Apply search, category filter, and out-of-stock toggle
 const filteredItems = useMemo(() => {
 const term = searchTerm.trim().toLowerCase()

 return typeEligibleItems.filter((item) => {
 // Category filter
 if (selectedCategory !== 'all' && item.category?.id !== selectedCategory) {
 return false
 }

 // Out-of-stock toggle (mainly for materials)
 if (hideOutOfStock && item.quantity <= 0) {
 return false
 }

 // Search term
 if (!term) return true

 const nameMatch = item.item_name.toLowerCase().includes(term)
 const assetMatch = item.asset_no ? item.asset_no.toLowerCase().includes(term) : false
 const serialMatch = item.serial_no ? item.serial_no.toLowerCase().includes(term) : false
 const catMatch = item.category?.name ? item.category.name.toLowerCase().includes(term) : false

 return nameMatch || assetMatch || serialMatch || catMatch
 })
 }, [typeEligibleItems, searchTerm, selectedCategory, hideOutOfStock])

 // Eligible un-added items for "Select All"
 const selectableVisibleItems = useMemo(() => {
 const alreadySet = new Set(alreadySelectedIds)
 return filteredItems.filter((it) => !alreadySet.has(it.id) && it.quantity > 0)
 }, [filteredItems, alreadySelectedIds])

 const allVisibleSelected =
 selectableVisibleItems.length > 0 &&
 selectableVisibleItems.every((it) => selectedIds.has(it.id))

 function handleToggleItem(id: string) {
 if ((availableItems.find(item => item.id === id)?.quantity ?? 0) <= 0) return
 if (alreadySelectedIds.includes(id)) return
 setSelectedIds((prev) => {
 const next = new Set(prev)
 if (next.has(id)) {
 next.delete(id)
 } else {
 next.add(id)
 }
 return next
 })
 }

 function handleToggleSelectAll() {
 if (allVisibleSelected) {
 // Deselect visible selectable items
 setSelectedIds((prev) => {
 const next = new Set(prev)
 selectableVisibleItems.forEach((it) => next.delete(it.id))
 return next
 })
 } else {
 // Select all visible selectable items
 setSelectedIds((prev) => {
 const next = new Set(prev)
 selectableVisibleItems.forEach((it) => next.add(it.id))
 return next
 })
 }
 }

 function handleConfirm() {
 if (selectedIds.size === 0) return
 onSelectItems(Array.from(selectedIds))
 onClose()
 }

 return (
 <div
 className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4 animate-in fade-in duration-150"
 onClick={onClose}
 >
 <div
 ref={dialogRef}
 role="dialog"
 aria-modal="true"
 aria-labelledby="item-picker-title"
 className="w-full max-w-4xl bg-card border border-border rounded shadow-2xl flex flex-col max-h-[calc(100dvh-1.5rem)] overflow-hidden animate-in zoom-in-95 duration-150"
 onClick={(e) => e.stopPropagation()}
 >
 {/* Header */}
 <div className="flex shrink-0 items-start justify-between gap-2 px-4 sm:px-6 py-3.5 border-b border-border bg-muted/40">
 <div className="flex items-center gap-2.5">
 <div className="p-1.5 rounded bg-primary/10 text-primary">
 <Package className="h-5 w-5" />
 </div>
 <div>
 <div className="flex flex-wrap items-center gap-2">
 <h2 id="item-picker-title" className="text-sm font-bold text-foreground">
 {transactionType === 'material_issue' ? 'เลือกวัสดุจากคลัง' : 'เลือกครุภัณฑ์จากคลัง'}
 </h2>
 <span className="px-2 py-0.5 rounded text-xs font-medium bg-secondary text-secondary-foreground">
 {transactionType === 'material_issue' && 'วัสดุสิ้นเปลือง'}
 {transactionType === 'asset_handover' && 'ครุภัณฑ์ (ส่งมอบ)'}
 {transactionType === 'asset_borrow' && 'ของส่วนกลาง (ยืมใช้งาน)'}
 </span>
 </div>
 <p className="text-xs text-muted-foreground">
 {transactionType === 'material_issue'
 ? 'ค้นหาและเลือกวัสดุที่ต้องการนำเข้าเอกสารเบิกจ่าย'
 : transactionType === 'asset_borrow'
 ? 'แสดงเฉพาะรายการของส่วนกลางที่พร้อมให้ยืม'
 : 'ค้นหาและเลือกครุภัณฑ์ที่ต้องการนำเข้าเอกสาร'}
 </p>
 </div>
 </div>
 <Button
 type="button"
 variant="ghost"
 size="icon-sm"
 onClick={onClose}
 aria-label="ปิดหน้าต่าง"
 >
 <X className="h-4 w-4" />
 </Button>
 </div>

 {/* Toolbar: Search & Filters */}
 <div className="p-3 sm:p-4 border-b border-border bg-background/50 space-y-2.5">
 <div className="flex flex-col sm:flex-row gap-2">
 {/* Search Input */}
 <div className="relative flex-1 lg:max-w-64">
 <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
 <input
 ref={searchInputRef}
 type="text"
 value={searchTerm}
 onChange={(e) => setSearchTerm(e.target.value)}
 placeholder="ค้นหาชื่อวัสดุ, รหัสครุภัณฑ์, Serial Number หรือหมวดหมู่..."
 aria-label="ค้นหาวัสดุหรือครุภัณฑ์"
 className="min-h-10 w-full pl-8 pr-8 lg:h-8 lg:min-h-8 rounded border border-input bg-background text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
 />
 {searchTerm && (
 <Button
 type="button"
 variant="ghost"
 size="icon-xs"
 onClick={() => setSearchTerm('')}
 aria-label="ล้างคำค้นหา"
 className="absolute right-1.5 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground hover:text-foreground"
 >
 <X className="h-3.5 w-3.5" />
 </Button>
 )}
 </div>

 {/* Category Dropdown */}
 {categories.length > 0 && (
 <div className="w-full sm:w-auto shrink-0">
 <FilterDropdown
 label="หมวดหมู่"
 ariaLabel="กรองตามหมวดหมู่"
 name="category"
 value={selectedCategory === 'all' ? '' : selectedCategory}
 options={categoryOptions}
 onChange={(val) => setSelectedCategory(val || 'all')}
 icon={<Tag className="h-3.5 w-3.5" />}
 allLabel={`ทุกหมวดหมู่ (${typeEligibleItems.length})`}
 />
 </div>
 )}
 </div>

 {/* Quick Filter Bar */}
 <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
 <div className="flex items-center gap-3">
 <label className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground cursor-pointer select-none">
 <input
 type="checkbox"
 checked={hideOutOfStock}
 onChange={(e) => setHideOutOfStock(e.target.checked)}
 className="rounded border-input text-primary focus:ring-primary h-3.5 w-3.5 cursor-pointer"
 />
 <span className="text-xs">ซ่อนรายการที่หมดสต็อก (คงเหลือ 0)</span>
 </label>

 <span className="text-muted-foreground text-xs">
 พบ <strong>{filteredItems.length}</strong> รายการ
 </span>
 </div>

 {selectableVisibleItems.length > 0 && (
 <Button
 type="button"
 variant="ghost"
 size="xs"
 onClick={handleToggleSelectAll}
 className="gap-1 text-xs font-medium text-primary hover:bg-primary/10"
 >
 {allVisibleSelected ? (
 <>
 <span>ยกเลิกการเลือกทั้งหมด ({selectableVisibleItems.length})</span>
 </>
 ) : (
 <>
 <span>เลือกทั้งหมดที่แสดง ({selectableVisibleItems.length})</span>
 </>
 )}
 </Button>
 )}
 </div>
 </div>

 {/* Items Data Table */}
 <div role="region" aria-labelledby="item-picker-title" tabIndex={0} className="flex-1 overflow-auto min-h-0 max-h-[460px] focus-visible:-outline-offset-2">
 {filteredItems.length === 0 ? (
 <div className="py-12 px-4 text-center space-y-2">
 <Package className="h-10 w-10 mx-auto text-muted-foreground/40" />
 <p className="text-xs font-semibold text-foreground">ไม่พบวัสดุที่ตรงกับเงื่อนไขการค้นหา</p>
 <p className="text-xs text-muted-foreground">
 ลองปรับคำค้นหา หรือปิดตัวกรอง &quot;ซ่อนรายการที่หมดสต็อก&quot;
 </p>
 </div>
 ) : (
 <table className="table-data-uniform w-full min-w-[42rem] text-left border-collapse text-xs">
 <thead className="sticky top-0 z-10 bg-muted border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
 <tr>
 <th className="py-2 px-3 w-10 text-center">เลือก</th>
 <th className="py-2 px-3 w-32">รหัส / เลขครุภัณฑ์</th>
 <th className="py-2 px-3">ชื่อรายการวัสดุ</th>
 <th className="py-2 px-3 w-28">หมวดหมู่</th>
 <th className="py-2 px-3 w-28 text-right">พร้อมจ่าย</th>
 <th className="py-2 px-3 w-20 text-center">สถานะ</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-border">
 {filteredItems.map((item) => {
 const isAlreadyAdded = alreadySelectedIds.includes(item.id)
 const isSelected = selectedIds.has(item.id)
 const isOutOfStock = item.quantity <= 0

 return (
 <tr
 key={item.id}
 onClick={() => !isAlreadyAdded && handleToggleItem(item.id)}
 className={`transition-colors select-none ${
 isAlreadyAdded
 ? 'bg-muted/30 opacity-60 cursor-not-allowed'
 : isSelected
 ? 'bg-primary/10 hover:bg-primary/15 cursor-pointer font-medium'
 : 'hover:bg-muted/40 cursor-pointer'
 }`}
 >
 {/* Checkbox */}
 <td className="py-2 px-3 text-center" onClick={(e) => e.stopPropagation()}>
 <input
 type="checkbox"
 checked={isAlreadyAdded || isSelected}
 disabled={isAlreadyAdded || isOutOfStock}
 onChange={() => handleToggleItem(item.id)}
 aria-label={`เลือก ${item.item_name}`}
 className="rounded border-input text-primary focus:ring-primary h-4 w-4 cursor-pointer disabled:cursor-not-allowed"
 />
 </td>

 {/* Asset / Code */}
 <td className="py-2 px-3 font-mono text-xs text-muted-foreground max-w-[130px]">
 <TruncatedTextTooltip
 text={item.asset_no || item.serial_no || '-'}
 as="span"
 className="truncate block"
 />
 </td>

 {/* Item Name */}
 <td className="py-2 px-3">
 <div className="flex flex-col gap-0.5">
 <div className="flex items-center gap-1.5 flex-wrap">
 <TruncatedTextTooltip
 text={item.item_name}
 as="span"
 className="text-foreground truncate max-w-[320px] block"
 />
 {(item.is_central || (item.note && item.note.includes('ส่วนกลาง'))) && (
 <span className="inline-flex items-center px-1.5 py-0.2 rounded text-xs font-medium bg-success-surface text-success-ink border border-success-border">
 ส่วนกลาง
 </span>
 )}
 </div>
 <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
 {item.serial_no && item.asset_no && (
 <TruncatedTextTooltip
 text={`S/N: ${item.serial_no}`}
 as="span"
 className="font-mono truncate max-w-[120px] block"
 />
 )}
 {item.location_name && (
 <TruncatedTextTooltip
 text={`📍 ${item.location_name}`}
 as="span"
 className="truncate max-w-[140px]"
 />
 )}
 {item.responsible_person && (
 <TruncatedTextTooltip
 text={`👤 ${item.responsible_person}`}
 as="span"
 className="truncate max-w-[120px]"
 />
 )}
 {item.note && (
 <TruncatedTextTooltip
 text={`📝 ${item.note}`}
 as="span"
 className="truncate max-w-[160px] text-muted-foreground"
 />
 )}
 </div>
 </div>
 </td>

 {/* Category */}
 <td className="py-2 px-3 text-xs text-muted-foreground max-w-[120px]">
 <TruncatedTextTooltip
 text={item.category?.name || '-'}
 as="span"
 className="truncate block"
 />
 </td>

 {/* Stock Quantity */}
 <td className="py-2 px-3 text-right">
 <span
 className={`inline-flex items-baseline justify-end gap-1 font-mono font-semibold px-2 py-0.5 rounded text-xs ${
 isOutOfStock
 ? 'bg-rose-100 text-rose-700 '
 : 'bg-emerald-100 text-emerald-800 '
 }`}
 >
 <span className="tabular-nums text-right min-w-[20px]">{item.quantity}</span>
 <TruncatedTextTooltip
 text={item.unit?.name || 'หน่วย'}
 as="span"
 className="font-normal text-xs opacity-80 truncate max-w-[36px]"
 />
 </span>
 </td>

 {/* Status / Action */}
 <td className="py-2 px-3 text-center">
 {isAlreadyAdded ? (
 <span className="text-xs font-medium text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
 เพิ่มแล้ว
 </span>
 ) : isSelected ? (
 <span className="text-xs font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded inline-flex items-center gap-0.5">
 <Check className="h-3 w-3" />
 เลือกแล้ว
 </span>
 ) : (
 <span className="text-xs text-muted-foreground hover:text-foreground">
 คลิกเลือก
 </span>
 )}
 </td>
 </tr>
 )
 })}
 </tbody>
 </table>
 )}
 </div>

 {/* Footer */}
 <div data-footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 border-t border-border bg-muted/40">
 <div className="text-xs">
 <span className="text-muted-foreground">เลือกรายการใหม่: </span>
 <strong className="text-foreground font-mono">{selectedIds.size}</strong>
 <span className="text-muted-foreground"> รายการ</span>
 {selectedIds.size > 0 && (
 <Button
 type="button"
 variant="link"
 size="xs"
 onClick={() => setSelectedIds(new Set())}
 className="h-auto p-0 ml-3 text-xs text-destructive hover:underline cursor-pointer"
 >
 ล้างที่เลือก
 </Button>
 )}
 </div>

 <div className="flex items-center gap-2">
 <Button
 type="button"
 variant="outline"
 size="sm"
 onClick={onClose}
 >
 ยกเลิก
 </Button>
 <Button variant="outline-primary"
 type="button"
 size="sm"
 onClick={handleConfirm}
 disabled={selectedIds.size === 0}
 className="gap-1.5 shadow-xs"
 >
 <span>
 {transactionType === 'material_issue'
 ? `เพิ่มเข้ารายการเบิก (${selectedIds.size})`
 : transactionType === 'asset_borrow'
 ? `เพิ่มเข้ารายการยืม (${selectedIds.size})`
 : `เพิ่มเข้ารายการส่งมอบ (${selectedIds.size})`}
 </span>
 </Button>
 </div>
 </div>
 </div>
 </div>
 )
}
