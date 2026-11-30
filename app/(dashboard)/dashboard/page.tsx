import { PageLoading } from '@/components/ui/page-loading'
import { Suspense } from 'react'
import { getCurrentProfile } from '@/features/auth/queries'
import { redirect } from 'next/navigation'
import { PageContainer } from '@/components/ui/page-container'
import { DashboardAcquisitionChart } from '@/components/dashboard/dashboard-acquisition-chart'
import { DashboardRealtimeBoundary } from '@/components/dashboard/dashboard-realtime-boundary'
import { AdminDashboardWorkQueue } from '@/components/dashboard/dashboard-admin-work-queue'
import { DashboardDisbursementChart } from '@/components/dashboard/dashboard-disbursement-chart'

export const metadata = { title: 'Dashboard' }

export default async function DashboardPage() {
  const profile = await getCurrentProfile()

  if (!profile) {
    redirect('/login')
  }

  return (
    <PageContainer
      maxWidth="full"
      className="p-4 sm:p-5 lg:px-6 lg:py-4 xl:py-4"
      contentClassName="dashboard-workspace space-y-6 lg:space-y-4"
    >
      <DashboardRealtimeBoundary tables={profile.role === 'admin' ? ['items', 'audit_logs'] : ['items']} />

      {/* 1. Quick Action — รออนุมัติ */}
      {profile.role === 'admin' && (
        <Suspense fallback={<PageLoading />}>
          <AdminDashboardWorkQueue />
        </Suspense>
      )}

      {/* 2. กราฟทะเบียนครุภัณฑ์ | กราฟทะเบียนวัสดุ */}
      <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-y-0">
        <Suspense fallback={<PageLoading />}>
          <DashboardAcquisitionChart />
        </Suspense>
        <Suspense fallback={<PageLoading />}>
          <DashboardAcquisitionChart itemType="material" />
        </Suspense>
      </div>

      {/* 3. กราฟยอดรวมการยืมและเบิกสำเร็จ */}
      <Suspense fallback={<PageLoading />}>
        <DashboardDisbursementChart />
      </Suspense>
    </PageContainer>
  )
}
