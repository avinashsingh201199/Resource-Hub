import { CATEGORIES } from "@/lib/data"
import { LearningResourcesGrid } from "@/components/learning-resources-grid"
import { BreadcrumbNav } from "@/components/breadcrumb-nav"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type CategoryType = "sectors" | "digital" | "fields"

interface PageProps {
  params: Promise<{
    categoryType: CategoryType
    categoryId: string
  }>
}

export async function generateStaticParams() {
  const params: Array<{ categoryType: CategoryType; categoryId: string }> = []
  ;(["sectors", "digital", "fields"] as const).forEach((type) => {
    CATEGORIES[type].items.forEach((item) => {
      params.push({
        categoryType: type,
        categoryId: item.id,
      })
    })
  })

  return params
}

export async function generateMetadata({ params }: PageProps) {
  const { categoryType, categoryId } = await params
  const category = CATEGORIES[categoryType]
  const item = category.items.find((i) => i.id === categoryId)

  if (!item) {
    return {
      title: "Not Found",
      description: "The requested category was not found.",
    }
  }

  return {
    title: `${item.name} - Learning Resources`,
    description: item.description,
  }
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { categoryType, categoryId } = await params
  const category = CATEGORIES[categoryType]
  const item = category.items.find((i) => i.id === categoryId)

  if (!item) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
            <p className="text-muted-foreground mb-8">The category you're looking for doesn't exist.</p>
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
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Back Button and Breadcrumb */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" size="sm" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Hub
            </Button>
          </Link>
          <BreadcrumbNav categoryType={categoryType} categoryName={item.name} />
        </div>

        {/* Header Section */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{item.name}</h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl">{item.description}</p>
        </div>

        {/* Learning Resources Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Learning Resource Types</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl">
            Explore different ways to learn about {item.name.toLowerCase()}. Choose the learning style that works best
            for you.
          </p>
          <LearningResourcesGrid categoryType={categoryType} categoryId={categoryId} categoryName={item.name} />
        </section>

        {/* Additional Info Section */}
        <section className="bg-card border border-border rounded-lg p-8 mt-12">
          <h3 className="text-2xl font-bold mb-4">Getting Started</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span>Start with foundational video resources and courses to build core knowledge</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span>Read books, documentation, and whitepapers to deepen your understanding</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span>Practice with interactive challenges and problem-solving platforms</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span>Join communities and find mentors to accelerate your learning journey</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">•</span>
              <span>Apply your knowledge through hands-on projects and real-world experience</span>
            </li>
          </ul>
        </section>
      </div>
    </main>
  )
}
