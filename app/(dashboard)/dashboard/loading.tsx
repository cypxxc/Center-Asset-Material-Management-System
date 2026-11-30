import { PageContainer } from '@/components/ui/page-container'
import { AcquisitionChartSkeleton } from '@/components/dashboard/dashboard-acquisition-chart'

export default function DashboardLoading() {
  return (
    <PageContainer
      maxWidth="full"
      className="p-4 sm:p-5 lg:px-6 lg:py-6"
      contentClassName="space-y-6"
    >
      <div className="grid gap-5 sm:gap-6 lg:grid-cols-2">
        <AcquisitionChartSkeleton />
        <AcquisitionChartSkeleton title="ทะเบียนวัสดุ" />
      </div>
      <AcquisitionChartSkeleton title="ยอดรวมการยืมและเบิกที่สำเร็จ" />
    </PageContainer>
  )
}
