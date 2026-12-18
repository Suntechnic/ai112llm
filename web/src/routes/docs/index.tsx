import { createFileRoute } from '@tanstack/react-router'

import { Guide } from '@/features/ai112/guide'

export const Route = createFileRoute('/docs/')({
  component: Guide,
})
