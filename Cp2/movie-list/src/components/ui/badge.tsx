import type { HTMLAttributes } from 'react'
import { cn } from '../../lib/utils'

function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-stone-200 bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700',
        className,
      )}
      {...props}
    />
  )
}

export { Badge }
