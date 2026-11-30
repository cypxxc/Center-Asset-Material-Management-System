'use client'

import { PageLoading } from '@/components/ui/page-loading'
import { Suspense, useActionState, useEffect } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import { login } from '@/features/auth/actions'
import { Button } from '@/components/ui/button'
import { Clock } from 'lucide-react'
import styles from './login.module.css'

const fieldClassName = 'h-12 w-full rounded border border-muted-foreground bg-card px-3 text-base text-foreground focus:border-ring focus:outline-2 focus:-outline-offset-2 focus:outline-ring'

function LoginForm() {
  const searchParams = useSearchParams()
  const errorParam = searchParams.get('error')
  const isIdleTimeout = searchParams.get('reason') === 'idle_timeout'
  const [state, formAction, isPending] = useActionState(login, null)
  const error = state?.error ?? (errorParam ? 'ไม่สามารถเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง' : null)

  useEffect(() => {
    // A new login starts a new idle period, independent of a previous session.
    try { localStorage.removeItem('camms_last_activity') } catch {}
    if (isIdleTimeout) {
      try {
        localStorage.removeItem('camms_last_activity')
        sessionStorage.clear()
      } catch {}
    }
  }, [isIdleTimeout])

  return (
    <main className="flex min-h-dvh items-center justify-center bg-card px-4 py-8 text-foreground sm:py-12">
      <a
        href="#login-form"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring"
      >
        ข้ามไปฟอร์มเข้าสู่ระบบ
      </a>
      <div className="w-full max-w-md space-y-6">
        <header className="space-y-3 text-center">
          <Image
            src="/images/moph-r7-logo.webp"
            alt="ตราสัญลักษณ์ เขตสุขภาพที่ 7 กระทรวงสาธารณสุข"
            width={240}
            height={88}
            priority
            className="mx-auto h-14 w-auto p-1 object-contain"
          />
          <div className="space-y-2">
            <h1 className="text-xl font-semibold">Portal</h1>
            <p className="text-sm leading-relaxed text-muted-foreground">สำนักงานเขตสุขภาพที่ 7</p>
          </div>
        </header>
        <form id="login-form" tabIndex={-1} aria-labelledby="login-title" action={formAction} className="mx-auto w-full max-w-sm space-y-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          <div className="space-y-1 text-center">
            <h2 id="login-title" className="font-heading text-2xl font-semibold">เข้าสู่ระบบ</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">ระบบบริหารจัดการครุภัณฑ์และวัสดุ</p>
          </div>

          {isIdleTimeout && !error && (
            <div role="status" className="flex items-start gap-2.5 rounded border border-warning-border bg-warning-surface p-3 text-sm text-warning-ink">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-medium">เซสชันหมดอายุเนื่องจากไม่มีการใช้งาน</p>
                <p className="mt-1 text-sm">กรุณาเข้าสู่ระบบใหม่อีกครั้ง</p>
              </div>
            </div>
          )}

          {error && (
            <p role="alert" className="rounded border border-destructive/30 bg-destructive/5 p-3 text-sm text-card-foreground">
              {error}
            </p>
          )}

          <div className={styles.field}>
            <input
              id="identifier"
              name="id"
              type="text"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck="false"
              placeholder=" "
              required
              className={fieldClassName}
            />
            <label htmlFor="identifier">ชื่อผู้ใช้</label>
          </div>
          <div className={styles.field}>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder=" "
              required
              className={fieldClassName}
            />
            <label htmlFor="password">รหัสผ่าน</label>
          </div>
          <Button aria-busy={isPending} type="submit" disabled={isPending} className="h-12 w-full text-sm font-semibold hover:bg-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {isPending ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </Button>
        </form>
      </div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <LoginForm />
    </Suspense>
  )
}
