"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface BreadcrumbNavProps {
  categoryType: "sectors" | "digital" | "fields"
  categoryName: string
}

export function BreadcrumbNav({ categoryType, categoryName }: BreadcrumbNavProps) {
  const categoryLabels: Record<string, string> = {
    sectors: "Economic Sectors",
    digital: "Digital Business",
    fields: "Fields of Study",
  }

  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
      <Link href="/" className="hover:text-foreground transition-colors">
        Home
      </Link>
      <ChevronRight className="h-4 w-4" />
      <span className="text-foreground font-medium">{categoryLabels[categoryType]}</span>
      <ChevronRight className="h-4 w-4" />
      <span className="text-foreground font-medium">{categoryName}</span>
    </nav>
  )
}
