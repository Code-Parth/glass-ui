import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Badge } from "@/styles/radix-nova/ui/badge"

export function Announcement() {
  return (
    <Badge asChild variant="secondary" className="border-glass-border bg-glass-tint-subtle">
      <Link href="/docs/changelog">
        Trace, Code Block and AI Elements <ArrowRightIcon />
      </Link>
    </Badge>
  )
}
