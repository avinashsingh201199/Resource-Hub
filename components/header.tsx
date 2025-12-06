"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
            LR
          </div>
          <span className="font-bold text-lg hidden sm:inline">Learning Resources</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="#search">
            <Button variant="outline" size="sm">
              Search
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
