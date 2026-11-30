import { ArrowLeftRight, Boxes, History, LayoutDashboard, Package, Settings, Warehouse } from 'lucide-react'

export const ROLE_LABELS: Record<string, string> = {
  admin: 'ผู้ดูแลระบบ',
  user: 'ผู้ใช้งานทั่วไป',
}

export const WORKSPACE_LINKS = {
  overview: { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  inventory: { href: '/items', label: 'ครุภัณฑ์', icon: Package, nested: true },
  materials: { href: '/materials', label: 'วัสดุ', icon: Boxes, nested: true },
  central: { href: '/central-items', label: 'วัสดุ - ครุภัณฑ์คงคลัง', icon: Warehouse },
  disbursements: { href: '/disbursements', label: 'เบิก - จ่าย', icon: ArrowLeftRight, nested: true },
  settings: { href: '/settings', label: 'ตั้งค่าระบบ', icon: Settings, admin: true },
  auditLogs: { href: '/admin/audit-logs', label: 'ประวัติการทำรายการ', icon: History, admin: true, nested: true },
} satisfies Record<string, { href: string; label: string; icon: typeof Package; nested?: boolean; admin?: boolean }>

export const DISBURSEMENT_LINKS = [
  { href: '/disbursements?tab=requests', label: 'อนุมัติ', tab: 'requests' },
  { href: '/disbursements?tab=documents', label: 'จ่าย', tab: 'documents' },
] as const

export function canSeeAdminNavigation(role?: string) {
  return role === 'admin'
}

export function workspaceLabel(item: { href: string; label: string }, role?: string) {
  return item.href === WORKSPACE_LINKS.disbursements.href && role === 'user' ? 'เบิก' : item.label
}

export function isWorkspaceLinkActive(pathname: string, item: { href: string; nested?: boolean }) {
  return pathname === item.href || Boolean(item.nested && pathname.startsWith(item.href + '/'))
}
