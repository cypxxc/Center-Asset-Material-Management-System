'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'
import { Dialog } from 'radix-ui'
import { LogOut, Menu, User, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from '@/features/auth/actions'
import { canSeeAdminNavigation, DISBURSEMENT_LINKS, isWorkspaceLinkActive, ROLE_LABELS, WORKSPACE_LINKS, workspaceLabel } from './nav-config'

export function MobileNavigation({ profile }: { profile?: { full_name: string; display_name?: string | null; role: string } | null }) {
  const pathname = usePathname()
  const tab = useSearchParams().get('tab')
  const [open, setOpen] = useState(false)
  const isAdmin = canSeeAdminNavigation(profile?.role)
  const linkClass = 'flex min-h-11 items-center gap-3 rounded px-3 py-2 text-sm font-medium text-sidebar-foreground hover:bg-muted aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-accent-foreground'

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button type="button" aria-label="เปิดเมนูนำทาง" className="grid size-11 shrink-0 place-items-center rounded text-foreground hover:bg-muted md:hidden">
          <Menu className="size-5" aria-hidden="true" />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 flex h-dvh w-[min(21rem,90vw)] flex-col border-r border-sidebar-border bg-sidebar shadow-xl">
          <div className="flex h-14 shrink-0 items-center justify-between border-b px-4">
            <Dialog.Title className="text-base font-semibold">เมนูนำทาง</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" aria-label="ปิดเมนูนำทาง" className="grid size-11 place-items-center rounded text-muted-foreground hover:bg-muted">
                <X className="size-5" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <nav aria-label="เมนูหลัก" className="min-h-0 flex-1 space-y-1 overflow-y-auto overscroll-y-contain p-3">
            {Object.values(WORKSPACE_LINKS).map((item) => {
              if ('admin' in item && !isAdmin) return null
              const isDisbursements = item === WORKSPACE_LINKS.disbursements
              const active = isWorkspaceLinkActive(pathname, item)
              const activeSubmenu = isDisbursements && active && isAdmin && DISBURSEMENT_LINKS.some((link) => link.tab === tab)
              const Icon = item.icon

              return (
                <div key={item.href}>
                  <Link href={item.href} onClick={() => setOpen(false)} aria-current={active && !activeSubmenu ? 'page' : undefined} className={linkClass}>
                    <Icon className="size-[18px] shrink-0" aria-hidden="true" />
                    {workspaceLabel(item, profile?.role)}
                  </Link>
                  {isDisbursements && isAdmin && (
                    <div className="ml-5 space-y-1 border-l border-sidebar-border pl-2">
                      {DISBURSEMENT_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} onClick={() => setOpen(false)}
                          aria-current={active && tab === link.tab ? 'page' : undefined} className={linkClass}>
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div className="shrink-0 space-y-2 border-t p-3">
            {profile && (
              <Link href="/profile" onClick={() => setOpen(false)} aria-current={pathname === '/profile' ? 'page' : undefined} className={cn(linkClass, 'min-w-0')}>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                  <User className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{profile.display_name?.trim() || profile.full_name}</span>
                  <span className="block text-xs text-muted-foreground">{ROLE_LABELS[profile.role] ?? profile.role}</span>
                </span>
              </Link>
            )}
            <form action={signOut}>
              <button type="submit" className="flex min-h-11 w-full items-center gap-3 rounded px-3 text-sm text-destructive hover:bg-destructive/10">
                <LogOut className="size-4" aria-hidden="true" /> ออกจากระบบ
              </button>
            </form>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
