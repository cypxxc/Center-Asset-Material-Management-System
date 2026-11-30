import { redirect } from 'next/navigation'
import { getCurrentProfile } from '@/features/auth/queries'
import { ChangePasswordForm } from '@/features/auth/components/change-password-form'
import { PageContainer } from '@/components/ui/page-container'
import { PageHeader } from '@/components/ui/page-header'
import { AccountEmailForm } from '@/features/auth/components/account-email-form'
import { isInternalEmail } from '@/lib/display-email'

export const metadata = { title: 'บัญชีผู้ใช้' }

export default async function ProfilePage() {
  const profile = await getCurrentProfile()
  if (!profile) {
    redirect('/login')
  }

  return (
    <PageContainer header={<PageHeader title="บัญชีผู้ใช้" />}>
      <div className="mx-auto w-full max-w-2xl min-w-0 space-y-4 sm:space-y-6">
        <div className="rounded border border-border bg-card p-4 text-card-foreground sm:p-6">
          <h2 className="mb-3 text-base font-semibold [overflow-wrap:anywhere]">{profile.display_name?.trim() || profile.full_name}</h2>
          <dl className="grid gap-2 text-sm">
            <div className="grid gap-x-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <dt className="text-muted-foreground">ชื่อเข้าสู่ระบบ</dt>
              <dd className="[overflow-wrap:anywhere]">{profile.full_name}</dd>
            </div>
            {profile.email && !isInternalEmail(profile.email) && (
              <div className="grid gap-x-4 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <dt className="text-muted-foreground">อีเมล</dt>
                <dd className="[overflow-wrap:anywhere]">{profile.email}</dd>
              </div>
            )}
          </dl>
        </div>
        {(!profile.email || isInternalEmail(profile.email)) && <AccountEmailForm />}
        <ChangePasswordForm />
      </div>
    </PageContainer>
  )
}
