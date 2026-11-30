'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { MobileNavigation } from './mobile-navigation'

interface HeaderProps {
  profile?: { full_name: string; display_name?: string | null; role: string } | null
}

export function Header({ profile }: HeaderProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const showInventoryLink = pathname.startsWith('/items/') && pathname !== '/items/'
  const isCentral = ['true', '1'].includes(searchParams.get('is_central') ?? '')
  const isMaterial = searchParams.get('type') === 'material'
  const inventoryHref = isCentral ? '/items?is_central=true' : isMaterial ? '/items?type=material' : '/items?type=asset'
  const inventoryLabel = isCentral ? 'ส่วนกลาง' : isMaterial ? 'ทะเบียนวัสดุ' : 'ทะเบียนครุภัณฑ์'

  return (
    <header className="relative z-20 flex min-h-14 shrink-0 items-center gap-3 border-b border-border bg-card px-3 sm:px-4 md:hidden">
      <MobileNavigation profile={profile} />
      {showInventoryLink ? (
        <Link href={inventoryHref} className="inline-flex min-h-9 items-center gap-2 rounded text-xs text-muted-foreground hover:text-primary">
          <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
          กลับไป{inventoryLabel}
        </Link>
      ) : (
        <span className="text-xs font-semibold">{pathname === '/dashboard' ? 'Dashboard' : 'Portal'}</span>
      )}
    </header>
  )
}
