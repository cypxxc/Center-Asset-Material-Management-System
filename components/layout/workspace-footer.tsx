'use client'

import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from 'react'

export function WorkspaceFooter(props: ComponentPropsWithoutRef<'footer'>) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const footer = ref.current
    const shell = footer?.closest<HTMLElement>('[data-workspace-shell]')
    if (!footer || !shell) return

    function alignSidebar() {
      const height = footer!.getBoundingClientRect().height
      shell!.style.setProperty('--page-footer-height', height + 'px')
    }

    alignSidebar()
    const observer = new ResizeObserver(alignSidebar)
    observer.observe(footer, { box: 'border-box' })
    return () => {
      observer.disconnect()
      shell.style.removeProperty('--page-footer-height')
    }
  }, [])

  return <footer {...props} ref={ref} data-workspace-footer />
}
