'use client'

import { PageContainer } from '@/components/ui/page-container'
import { PageHeader } from '@/components/ui/page-header'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ItemForm } from '@/features/items/components/item-form'
import { createItem } from '@/features/items/actions'
import { ReferenceOption } from '@/features/items/types'
import { Button } from '@/components/ui/button'

interface NewItemPageClientProps {
  categories: ReferenceOption[]
  locations: ReferenceOption[]
  units: ReferenceOption[]
  responsibleUsers?: ReferenceOption[]
}

export function NewItemPageClient({
  categories,
  locations,
  units,
  responsibleUsers,
}: NewItemPageClientProps) {
  return (
    <PageContainer contentClassName="mx-auto max-w-4xl" header={
      <PageHeader title="ขึ้นทะเบียนครุภัณฑ์ใหม่" actions={
        <Button variant="outline" size="sm" asChild>
          <Link href="/items"><ArrowLeft aria-hidden="true" /> ย้อนกลับ</Link>
        </Button>
      } />
    }>
        <ItemForm
          action={createItem}
          categories={categories}
          locations={locations}
          units={units}
          responsibleUsers={responsibleUsers}
          showActions={true}
        />
    </PageContainer>
  )
}
