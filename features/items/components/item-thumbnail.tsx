'use client'

import { useState } from 'react'
import { Tooltip } from '@/components/ui/tooltip'
import { ITEM_TYPE_LABELS, type ItemType } from '@/features/items/types'
import { cn } from '@/lib/utils'
import { typeIcons } from './item-type-icon'

export interface ItemThumbnailProps {
  imageUrl?: string | null
  itemName: string
  itemType: ItemType
  size?: 'sm' | 'md' | 'lg'
  className?: string
  showZoom?: boolean
}

const sizeClasses = {
  sm: 'h-9 w-9 rounded',
  md: 'h-16 w-16 rounded',
  lg: 'h-24 w-24 rounded',
}

export function ItemThumbnail({
  imageUrl,
  itemName,
  itemType,
  size = 'sm',
  className,
  showZoom = true,
}: ItemThumbnailProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const imageError = Boolean(imageUrl && failedUrl === imageUrl)
  const hasValidImage = Boolean(imageUrl) && !imageError
  const dimensions = sizeClasses[size] || sizeClasses.sm

  return (
    <Tooltip side="right" content={showZoom && hasValidImage && (
      <div data-testid="item-thumbnail-zoom-preview">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageUrl!} alt={itemName} className="size-40 max-w-full object-cover" />
        <p className="mt-1">{itemName}</p>
      </div>
    )}>
      <div
        tabIndex={showZoom && hasValidImage ? 0 : undefined}
        className={cn(
          'relative flex shrink-0 items-center justify-center overflow-hidden border border-border/60 bg-muted/80 shadow-2xs select-none',
          dimensions,
          className
        )}
        data-testid="item-thumbnail"
        role="img"
        aria-label={hasValidImage ? `รูปภาพ ${itemName}` : `ไอคอนประเภท ${ITEM_TYPE_LABELS[itemType]}`}
      >
        {hasValidImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageUrl!}
            alt={itemName}
            loading="eager"
            decoding="auto"
            onError={() => setFailedUrl(imageUrl || '')}
            className="h-full w-full object-cover"
            data-testid="item-thumbnail-image"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center text-muted-foreground"
            data-testid="item-thumbnail-fallback"
          >
            {typeIcons[itemType]}
          </div>
        )}
      </div>

    </Tooltip>
  )
}
