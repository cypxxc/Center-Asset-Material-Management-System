'use client'

import { Tooltip } from '@/components/ui/tooltip'
import { DropdownChevron } from '@/components/ui/dropdown-chevron'
import { useId, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useSearchParams } from 'next/navigation'
import { LogOut, PanelLeftClose, PanelLeftOpen, User } from 'lucide-react'
import { signOut } from '@/features/auth/actions'
import { cn } from '@/lib/utils'
import { canSeeAdminNavigation, DISBURSEMENT_LINKS, isWorkspaceLinkActive, ROLE_LABELS, WORKSPACE_LINKS, workspaceLabel } from './nav-config'

interface SidebarProps {
  profile: {
    full_name: string
    display_name?: string | null
    email: string | null
    role: string
  } | null
  sidebarData?: {
    categories: { id: string; name: string; icon?: string | null; count: number }[]
    locations: { id: string; name: string; count: number }[]
    counts: {
      total_assets: number
      total_supplies: number
      archive_count: number
      trash_count: number
    }
  }
}

const collapseKey = 'camms-sidebar-collapsed'
const collapseEvent = 'camms:sidebar'
let collapsedFallback = false

function subscribe(callback: () => void) {
  window.addEventListener(collapseEvent, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(collapseEvent, callback)
    window.removeEventListener('storage', callback)
  }
}

function getCollapsed() {
  try {
    return localStorage.getItem(collapseKey) === 'true'
  } catch {
    return collapsedFallback
  }
}

export function Sidebar({ profile }: SidebarProps) {
  const pathname = usePathname()
  const tab = useSearchParams().get('tab')
  const submenuId = useId()
  const collapsed = useSyncExternalStore(subscribe, getCollapsed, () => false)
  const [folderOpen, setFolderOpen] = useState<{ path: string; tab: string | null; open: boolean } | null>(null)
  const isAdmin = canSeeAdminNavigation(profile?.role)
  const displayName = profile?.display_name?.trim() || profile?.full_name
  const CollapseIcon = collapsed ? PanelLeftOpen : PanelLeftClose
  const collapseLabel = collapsed ? 'ขยายแถบเมนู' : 'ย่อแถบเมนู'
  const { overview, inventory, materials, central, disbursements, settings, auditLogs } = WORKSPACE_LINKS
  const isDisbursements = isWorkspaceLinkActive(pathname, disbursements)
  const activeSubmenu = isDisbursements && isAdmin && DISBURSEMENT_LINKS.some((link) => link.tab === tab)
  const expanded = folderOpen?.path === pathname && folderOpen.tab === tab ? folderOpen.open : isDisbursements
  const linkClass = 'flex min-h-10 min-w-0 flex-1 items-center gap-3 rounded px-3 py-2 text-sm leading-snug text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-accent-foreground'

  function toggleCollapsed() {
    collapsedFallback = !collapsed
    try {
      localStorage.setItem(collapseKey, String(!collapsed))
    } catch {
      // The current session can still change the sidebar width.
    }
    window.dispatchEvent(new Event(collapseEvent))
  }

  function renderLink(item: (typeof WORKSPACE_LINKS)[keyof typeof WORKSPACE_LINKS]) {
    const label = workspaceLabel(item, profile?.role)
    const active = isWorkspaceLinkActive(pathname, item) && (item !== disbursements || collapsed || !activeSubmenu)
    const Icon = item.icon
    return (
      <Tooltip content={collapsed ? label : undefined} key={item.href}><Link href={item.href} aria-current={active ? 'page' : undefined}
        aria-label={collapsed ? label : undefined}
        className={cn(linkClass, collapsed && 'mx-auto size-10 justify-center px-0')}>
        <Icon className="size-[18px] shrink-0" aria-hidden="true" />
        {!collapsed && <span>{label}</span>}
      </Link></Tooltip>
    )
  }

  return (
    <aside data-collapsed={collapsed} aria-label="แถบเมนู" className={cn('hidden min-h-0 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex', collapsed ? 'w-[4.5rem]' : 'w-64')}>
      <div className={cn('flex shrink-0 items-center border-b border-sidebar-border px-3', collapsed ? 'flex-col gap-1 py-2' : 'h-14 justify-between gap-2')}>
        <Link href="/dashboard" aria-label="Portal สำนักงานเขตสุขภาพที่ 7" className="flex min-w-0 items-center gap-2.5 rounded">
          <Image src="/images/moph-r7-emblem.webp" alt="" width={34} height={34} className="size-[34px] shrink-0 p-0.5" />
          {!collapsed && (
            <span className="min-w-0">
              <span className="block text-base font-semibold leading-tight text-foreground">Portal</span>
              <span className="block truncate text-xs leading-snug text-muted-foreground">สำนักงานเขตสุขภาพที่ 7</span>
            </span>
          )}
        </Link>
        <Tooltip content={collapseLabel}><button type="button" onClick={toggleCollapsed} aria-label={collapseLabel} aria-expanded={!collapsed}
          className="grid size-9 shrink-0 place-items-center rounded text-muted-foreground hover:bg-muted hover:text-foreground">
          <CollapseIcon className="size-4" aria-hidden="true" />
        </button></Tooltip>
      </div>

      <nav aria-label="เมนูหลัก" className="min-h-0 flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {renderLink(overview)}
        <div className="space-y-1">
          {collapsed ? <div className="mb-2 border-t border-sidebar-border" /> : <p className="px-3 pb-1 text-xs font-semibold text-muted-foreground">งานทะเบียน</p>}
          {[inventory, materials, central].map(renderLink)}
          {collapsed || !isAdmin ? renderLink(disbursements) : (
            <div>
              <div className="flex items-stretch rounded text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-within:bg-sidebar-accent has-[a[aria-current=page]]:bg-sidebar-accent has-[a[aria-current=page]]:text-sidebar-accent-foreground [&>a]:text-inherit">
                {renderLink(disbursements)}
                <button type="button" aria-label="เมนูย่อยเบิก - จ่าย" aria-expanded={expanded} aria-controls={submenuId}
                  onClick={() => setFolderOpen({ path: pathname, tab, open: !expanded })}
                  className="grid w-10 shrink-0 place-items-center rounded text-inherit focus-visible:-outline-offset-2">
                  <DropdownChevron />
                </button>
              </div>
              <div id={submenuId} hidden={!expanded} className="ml-5 space-y-1 border-l border-sidebar-border pl-2 pt-1">
                {DISBURSEMENT_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} className={linkClass} aria-current={isDisbursements && tab === link.tab ? 'page' : undefined}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        {isAdmin && (
          <div className="space-y-1">
            {collapsed ? <div className="mb-2 border-t border-sidebar-border" /> : <p className="px-3 pb-1 text-xs font-semibold text-muted-foreground">จัดการระบบ</p>}
            {[settings, auditLogs].map(renderLink)}
          </div>
        )}
      </nav>

      <div data-sidebar-footer className={cn('flex shrink-0 items-center gap-1 border-t border-sidebar-border p-3', collapsed && 'flex-col')}>
        {profile && (
          <Tooltip content={displayName}><Link href="/profile" aria-current={pathname === '/profile' ? 'page' : undefined} aria-label={collapsed ? displayName : undefined} className={cn('flex min-w-0 items-center gap-2 rounded p-1.5 hover:bg-muted aria-[current=page]:bg-accent', !collapsed && 'flex-1')}>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
              <User className="size-4" aria-hidden="true" />
            </span>
            {!collapsed && <span className="min-w-0">
              <span className="block truncate text-sm font-semibold leading-snug">{displayName}</span>
              <span className="block truncate text-xs text-muted-foreground">{ROLE_LABELS[profile.role] ?? profile.role}</span>
            </span>}
          </Link></Tooltip>
        )}
        <form action={signOut}>
          <Tooltip content="ออกจากระบบ"><button type="submit" aria-label="ออกจากระบบ" className="grid size-9 place-items-center rounded text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <LogOut className="size-4" aria-hidden="true" />
          </button></Tooltip>
        </form>
      </div>
    </aside>
  )
}
