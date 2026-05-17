import { HeartOff } from 'lucide-react'
import { Button } from './ui/button'

interface EmptyStateProps {
  actionLabel?: string
  description: string
  onAction?: () => void
  title: string
}

export function EmptyState({
  actionLabel,
  description,
  onAction,
  title,
}: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-stone-300 bg-white/80 p-10 text-center shadow-sm">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-stone-100 text-stone-500">
        <HeartOff className="h-6 w-6" />
      </div>
      <h2 className="font-heading text-2xl font-semibold text-stone-950">
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone-600">
        {description}
      </p>
      {actionLabel ? (
        <Button className="mt-6" variant="outline" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  )
}
