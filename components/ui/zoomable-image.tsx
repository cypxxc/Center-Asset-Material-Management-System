'use client'

import { Tooltip } from '@/components/ui/tooltip'
import { useRef, useState } from 'react'
import { Dialog } from 'radix-ui'
import { X, ZoomIn, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ZoomableImageProps {
 src: string
 alt: string
 className?: string
 imgClassName?: string
}

export function ZoomableImage({ src, alt, className, imgClassName }: ZoomableImageProps) {
 const triggerRef = useRef<HTMLButtonElement>(null)
 const [portalContainer, setPortalContainer] = useState<HTMLDialogElement | null>(null)
 const [prevSrc, setPrevSrc] = useState(src)
 const [imgSrc, setImgSrc] = useState(src)
 const [hasImgError, setHasImgError] = useState(false)

 const [zoomImgSrc, setZoomImgSrc] = useState(src)
 const [hasZoomImgError, setHasZoomImgError] = useState(false)

 // Reset state during render when prop `src` changes
 if (prevSrc !== src) {
 setPrevSrc(src)
 setImgSrc(src)
 setHasImgError(false)
 setZoomImgSrc(src)
 setHasZoomImgError(false)
 }

 const handleImgError = () => {
 if (imgSrc !== src) {
 setImgSrc(src)
 } else {
 setHasImgError(true)
 }
 }

 const handleZoomImgError = () => {
 if (zoomImgSrc !== src) {
 setZoomImgSrc(src)
 } else {
 setHasZoomImgError(true)
 }
 }

 return (
 <Dialog.Root onOpenChange={(open) => {
 if (open) setPortalContainer(triggerRef.current?.closest('dialog') ?? null)
 }}>
 <Tooltip content="เลือกเพื่อขยายรูปภาพ"><Dialog.Trigger asChild>
 <button
 ref={triggerRef}
 type="button"
 className={cn(
 "relative group overflow-hidden cursor-zoom-in active:scale-[0.98] transition-transform block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
 className
 )}
 aria-label={`ขยายรูปภาพ: ${alt}`}
 >
 {hasImgError ? (
 <div className={cn("w-full h-full min-h-[100px] flex flex-col items-center justify-center bg-muted text-muted-foreground p-4 rounded", imgClassName)}>
 <ImageIcon className="h-6 w-6 mb-1 text-muted-foreground" />
 <span className="text-xs text-muted-foreground font-medium">ไม่สามารถโหลดรูปภาพได้</span>
 </div>
 ) : (
 <>
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={imgSrc}
 alt={alt}
 loading="lazy"
 decoding="async"
 onError={handleImgError}
 className={cn("w-full h-full object-cover transition-transform group-hover:scale-105 duration-300", imgClassName)}
 />
 <span aria-hidden="true" className="absolute bottom-2 right-2 grid size-8 place-items-center rounded border bg-card text-card-foreground shadow-sm">
 <ZoomIn className="size-4" />
 </span>
 </>
 )}
 </button>
 </Dialog.Trigger></Tooltip>

 <Dialog.Portal container={portalContainer}>
 <Dialog.Overlay className="fixed inset-0 z-50 bg-black/85" />
 <Dialog.Content
 aria-describedby={undefined}
 className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded border bg-card p-3 text-card-foreground shadow-lg"
 >
 <div className="flex w-full items-center justify-between gap-3">
 <Dialog.Title className="min-w-0 break-words text-sm font-medium">{alt || 'รูปภาพ'}</Dialog.Title>
 <Dialog.Close aria-label="ปิดหน้าต่าง" className="grid size-9 shrink-0 place-items-center rounded hover:bg-muted">
 <X className="size-5" aria-hidden="true" />
 </Dialog.Close>
 </div>
 {hasZoomImgError ? (
 <div className="w-[min(300px,80vw)] min-h-[200px] flex flex-col items-center justify-center bg-card text-muted-foreground rounded p-4 border border-border">
 <ImageIcon className="h-10 w-10 mb-2 text-muted-foreground" />
 <span className="text-sm text-muted-foreground font-medium">ไม่สามารถโหลดรูปภาพได้</span>
 </div>
 ) : (
 /* eslint-disable-next-line @next/next/no-img-element */
 <img
 src={zoomImgSrc}
 alt={alt}
 loading="lazy"
 decoding="async"
 onError={handleZoomImgError}
 className="max-h-[calc(100dvh-8rem)] max-w-full rounded object-contain"
 />
 )}

 </Dialog.Content>
 </Dialog.Portal>
 </Dialog.Root>
 )
}
