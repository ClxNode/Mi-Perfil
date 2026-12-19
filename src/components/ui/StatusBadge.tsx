import type { ProjectStatus } from '../../types'

const STATUS_STYLES: Record<ProjectStatus, { label: string; dot: string; text: string }> = {
  'en-desarrollo': { label: 'En desarrollo', dot: 'bg-amber-400', text: 'text-amber-300' },
}

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { label, dot, text } = STATUS_STYLES[status]

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
