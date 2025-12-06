import { CATEGORIES, LEARNING_RESOURCES } from "@/lib/data"
import { SECTOR_RESOURCES } from "@/lib/sector-resources"
import { ResourceLinksSection } from "@/components/resource-links-section"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type CategoryType = "sectors" | "digital" | "fields"

interface PageProps {
  params: Promise<{
    categoryType: CategoryType
    categoryId: string
    resourceId: string
  }>
}

export async function generateStaticParams() {
  const params: Array<{ categoryType: CategoryType; categoryId: string; resourceId: string }> = []
  ;(["sectors", "digital", "fields"] as const).forEach((type) => {
    CATEGORIES[type].items.forEach((item) => {
      LEARNING_RESOURCES.forEach((resource) => {
        params.push({
          categoryType: type,
          categoryId: item.id,
          resourceId: resource.id,
        })
      })
    })
  })

  return params
}

export async function generateMetadata({ params }: PageProps) {
  const { resourceId, categoryId } = await params
  const resource = LEARNING_RESOURCES.find((r) => r.id === resourceId)

  if (!resource) {
    return {
      title: "Not Found",
      description: "The requested resource was not found.",
    }
  }

  return {
    title: `${resource.name} Resources`,
    description: `Resources for ${resource.name}`,
  }
}

export default async function ResourceDetailPage({ params }: PageProps) {
  const { categoryType, categoryId, resourceId } = await params
  const category = CATEGORIES[categoryType]
  const categoryItem = category.items.find((i) => i.id === categoryId)
  const resource = LEARNING_RESOURCES.find((r) => r.id === resourceId)

  const sectorResources = SECTOR_RESOURCES[categoryType]?.[categoryId]?.[resourceId]

  if (!categoryItem || !resource) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-4">Resource Not Found</h1>
            <p className="text-muted-foreground mb-8">The resource you're looking for doesn't exist.</p>
            <Link href="/">
              <Button>Return to Home</Button>
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link href={`/${categoryType}/${categoryId}`}>
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to {categoryItem.name}
          </Button>
        </Link>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 overflow-x-auto pb-2">
          <Link href="/" className="hover:text-foreground transition-colors whitespace-nowrap">
            Home
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link
            href={`/${categoryType}/${categoryId}`}
            className="hover:text-foreground transition-colors whitespace-nowrap"
          >
            {categoryItem.name}
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground font-medium whitespace-nowrap">{resource.name}</span>
        </nav>

        {/* Header Section */}
        <div className="mb-12">
          <div className="flex items-start gap-4 mb-6">
            <span className="text-5xl">{resource.icon}</span>
            <div>
              <h1 className="text-4xl font-bold mb-2">{resource.name}</h1>
              <p className="text-lg text-muted-foreground">{categoryItem.name}</p>
            </div>
          </div>
        </div>

        {/* Resource Links Section */}
        {sectorResources ? (
          <ResourceLinksSection
            title={`${resource.name} Links`}
            description={`Useful resources for learning ${resource.name.toLowerCase()}`}
            links={sectorResources.links}
          />
        ) : (
          <Card className="mb-12">
            <CardHeader>
              <CardTitle>Resources for {categoryItem.name}</CardTitle>
              <CardDescription>Learning resources specific to {categoryItem.name.toLowerCase()}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Resources for this combination are coming soon. You can customize them by editing the SECTOR_RESOURCES
                data in lib/sector-resources.ts
              </p>
            </CardContent>
          </Card>
        )}

        {/* Navigation */}
        <div className="flex gap-4 mt-12 justify-between">
          <Link href={`/${categoryType}/${categoryId}`}>
            <Button variant="outline">Back to Resources</Button>
          </Link>
          <Link href="/">
            <Button variant="outline">Back to Home</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
