import type { ComponentPropsWithRef } from 'react'
import { DropdownChevron } from './dropdown-chevron'

export function NativeSelect(props: ComponentPropsWithRef<'select'>) {
  if (props.multiple || (props.size ?? 1) > 1 || props.hidden) {
    return <select {...props} />
  }

  return (
    <span className="native-select">
      <select {...props} />
      <DropdownChevron className="text-muted-foreground" />
    </span>
  )
}
