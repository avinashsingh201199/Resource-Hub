"use client"

import { LEARNING_RESOURCES } from "@/lib/data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

interface LearningResourcesGridProps {
  categoryType: string
  categoryId: string
  categoryName: string
}

export function LearningResourcesGrid({ categoryType, categoryId, categoryName }: LearningResourcesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {LEARNING_RESOURCES.map((resource) => (
        <Link
          key={resource.id}
          href={`/${categoryType}/${categoryId}/${resource.id}`}
          className="group transition-transform hover:scale-105"
        >
          <Card className="h-full cursor-pointer transition-all hover:shadow-lg hover:border-primary/50 bg-card hover:bg-accent/5">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{resource.name}</CardTitle>
                <span className="text-2xl">{resource.icon}</span>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{resource.category}</CardDescription>
              <p className="text-xs text-muted-foreground mt-3">
                Explore {resource.name.toLowerCase()} resources for {categoryName}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
