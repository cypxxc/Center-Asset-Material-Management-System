'use client'

import { useEffect } from 'react'
import { logger } from '@/lib/logging'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    logger.error(
      {
        operation: 'globalError',
        feature: 'root',
        details: { digest: error.digest },
      },
      error
    )
  }, [error])

  return (
    <html lang="th">
      <body className="font-sans antialiased min-h-dvh bg-background text-foreground flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded border bg-card p-6 text-center shadow-sm sm:p-8">
          <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-foreground mb-2">ระบบขัดข้อง</h2>
          <p className="text-sm text-muted-foreground mb-6">
            ขออภัย ระบบไม่สามารถดำเนินการต่อได้ กรุณาเริ่มการทำงานใหม่อีกครั้ง
          </p>
          <button
            onClick={() => reset()}
            className="min-h-10 w-full rounded bg-primary py-2 font-medium text-primary-foreground hover:brightness-90 transition-colors cursor-pointer text-sm"
          >
            เริ่มการทำงานใหม่
          </button>
        </div>
      </body>
    </html>
  )
}
