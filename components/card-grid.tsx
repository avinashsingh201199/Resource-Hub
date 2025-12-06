"use client"

import type { CardData } from "@/lib/types"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface CardGridProps {
  items: CardData[]
  categoryType: "sectors" | "digital" | "fields"
}

export function CardGrid({ items, categoryType }: CardGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {items.map((item) => (
        <Link key={item.id} href={`/${categoryType}/${item.id}`}>
          <Card className="h-full cursor-pointer transition-all hover:shadow-lg hover:border-primary/50 bg-card hover:bg-accent/5">
            <CardHeader>
              <CardTitle className="line-clamp-2 text-lg">{item.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="line-clamp-2">{item.description}</CardDescription>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
