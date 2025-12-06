import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import Link from "next/link"
import type { ResourceLink, ResourceCategory } from "@/lib/sector-resources"

interface ResourceCardsSectionProps {
  title: string
  description: string
  categories?: ResourceCategory[]
  uncategorizedResources?: ResourceLink[]
}

export function ResourceCardsSection({
  title,
  description,
  categories,
  uncategorizedResources,
}: ResourceCardsSectionProps) {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        {categories && categories.length > 0 && (
          <div className="space-y-8">
            {categories.map((category) => (
              <div key={category.name}>
                <h3 className="text-lg font-semibold mb-4 text-foreground">{category.name}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.resources.map((resource, index) => (
                    <ResourceCard key={index} resource={resource} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {uncategorizedResources && uncategorizedResources.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {uncategorizedResources.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </div>
        )}

        {(!categories || categories.length === 0) &&
          (!uncategorizedResources || uncategorizedResources.length === 0) && (
            <p className="text-sm text-muted-foreground py-4">
              Resources for this category are coming soon. You can customize them by editing the SECTOR_RESOURCES data
              in lib/sector-resources.ts
            </p>
          )}
      </CardContent>
    </Card>
  )
}

function ResourceCard({ resource }: { resource: ResourceLink }) {
  return (
    <Link href={resource.url} target="_blank" rel="noopener noreferrer" className="group block h-full">
      <div className="h-full flex flex-col gap-3 p-4 border border-border rounded-lg hover:bg-accent/10 hover:border-primary/50 transition-all duration-200 group-hover:shadow-md">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 flex-1">
            {resource.title}
          </h4>
          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary flex-shrink-0 mt-1 transition-colors" />
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 flex-1">{resource.description}</p>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-border/50">
          {resource.difficulty && (
            <Badge
              variant="outline"
              className={
                resource.difficulty === "beginner"
                  ? "bg-green-50 text-green-700 border-green-200"
                  : resource.difficulty === "intermediate"
                    ? "bg-blue-50 text-blue-700 border-blue-200"
                    : "bg-orange-50 text-orange-700 border-orange-200"
              }
            >
              {resource.difficulty.charAt(0).toUpperCase() + resource.difficulty.slice(1)}
            </Badge>
          )}
          <Badge
            variant="secondary"
            className={resource.isPaid ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"}
          >
            {resource.isPaid ? "Paid" : "Free"}
          </Badge>
        </div>
      </div>
    </Link>
  )
}
