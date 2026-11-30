'use client'

import { Tooltip } from '@/components/ui/tooltip'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const actionButtonClassName = 'h-8.5 gap-1.5 rounded px-3 text-xs cursor-pointer'

export interface ItemsBulkBarProps {
  onEdit?: () => void
  selectedCount: number
  userCanWrite: boolean
  userCanDelete: boolean
  canPrintBatch: boolean
  showPrintButton: boolean
  onBatchPrint: () => void
  onBulkDelete?: () => void
  onClearSelection: () => void
}

export function ItemsBulkBar({
  onEdit,
  selectedCount,
  userCanWrite,
  userCanDelete,
  canPrintBatch,
  showPrintButton,
  onBatchPrint,
  onBulkDelete,
  onClearSelection,
}: ItemsBulkBarProps) {
  if (selectedCount === 0) return null

  return (
    <div role="region" aria-label="จัดการรายการที่เลือก" className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border bg-card px-4 py-2 text-card-foreground">
      <span aria-live="polite" className="mr-auto text-sm font-medium text-card-foreground">
        เลือกอยู่ {selectedCount.toLocaleString('th-TH')} รายการ
      </span>

      {/* Bulk Print Asset Tag */}
      {userCanWrite && showPrintButton && (
        <Tooltip content={!canPrintBatch ? 'ต้องโหลดข้อมูลรายการที่เลือกให้ครบก่อนพิมพ์ลาเบล' : undefined} disabledTrigger={!canPrintBatch}><Button
          disabled={!canPrintBatch}
          onClick={onBatchPrint}
          variant="outline"
          className={actionButtonClassName}
        >
          <span>พิมพ์ลาเบล ({selectedCount})</span>
        </Button></Tooltip>
      )}

      {userCanWrite && (
        <Tooltip content={!onEdit ? 'เลือกรายการเดียวเพื่อแก้ไขข้อมูล' : undefined} disabledTrigger={!onEdit}><Button variant="outline" className={actionButtonClassName} disabled={!onEdit} onClick={onEdit}>
          แก้ไขข้อมูล
        </Button></Tooltip>
      )}

      {userCanDelete && onBulkDelete && (
        <Tooltip content="ยกเลิกรายการที่เลือก"><Button
          onClick={onBulkDelete}
          variant="destructive"
          aria-label="ยกเลิกรายการที่เลือก"
          className={`${actionButtonClassName} text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30`}
        >
          <span>ยกเลิก</span>
          <span className="sr-only">ลบทั้งหมด</span>
        </Button></Tooltip>
      )}

      {/* Clear Selection */}
      <Tooltip content="ยกเลิกการเลือก"><Button
        variant="outline"
        onClick={onClearSelection}
        className="h-8.5 w-8.5 rounded p-0 cursor-pointer bg-card hover:bg-accent text-card-foreground border-input"
        aria-label="ยกเลิกการเลือก"
      >
        <X className="size-3.5" />
      </Button></Tooltip>
    </div>
  )
}
