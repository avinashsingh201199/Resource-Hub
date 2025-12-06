"use client"

import { useState, useMemo } from "react"
import { CATEGORIES } from "@/lib/data"
import { CardGrid } from "@/components/card-grid"
import { SearchBar } from "@/components/search-bar"
import { CategoryFilter } from "@/components/category-filter"
import { EmptyState } from "@/components/empty-state"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  // Prepare category filter options
  const categoryOptions = [
    { id: "sectors", label: "Economic Sectors", icon: "🏭" },
    { id: "digital", label: "Digital Business", icon: "💻" },
    { id: "fields", label: "Fields of Study", icon: "📚" },
  ]

  // Filter items based on search and category
  const filteredItems = useMemo(() => {
    const items: Array<{ type: "sectors" | "digital" | "fields"; data: any }> = []

    if (selectedCategory === null || selectedCategory === "sectors") {
      items.push(...CATEGORIES.sectors.items.map((item) => ({ type: "sectors" as const, data: item })))
    }
    if (selectedCategory === null || selectedCategory === "digital") {
      items.push(...CATEGORIES.digital.items.map((item) => ({ type: "digital" as const, data: item })))
    }
    if (selectedCategory === null || selectedCategory === "fields") {
      items.push(...CATEGORIES.fields.items.map((item) => ({ type: "fields" as const, data: item })))
    }

    return items.filter(
      (item) =>
        item.data.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.data.description.toLowerCase().includes(searchQuery.toLowerCase()),
    )
  }, [searchQuery, selectedCategory])

  // Group filtered items by category type
  const groupedItems = useMemo(() => {
    const groups: Record<string, { type: "sectors" | "digital" | "fields"; items: any[] }> = {
      sectors: { type: "sectors", items: [] },
      digital: { type: "digital", items: [] },
      fields: { type: "fields", items: [] },
    }

    filteredItems.forEach((item) => {
      groups[item.type].items.push(item.data)
    })

    return groups
  }, [filteredItems])

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-balance mb-4">Learning Resources Hub</h1>
          <p className="text-lg text-muted-foreground text-balance mb-8 max-w-2xl">
            Explore comprehensive learning resources across global sectors, fields of study, and digital businesses.
            Find the perfect resources to master any subject.
          </p>

          {/* Search Bar */}
          <div className="mb-6">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>

          {/* Category Filter */}
          <CategoryFilter categories={categoryOptions} selected={selectedCategory} onSelect={setSelectedCategory} />
        </div>

        {/* Results Count */}
        <div className="mb-8">
          <p className="text-sm text-muted-foreground">
            Found {filteredItems.length} result{filteredItems.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Content Grid */}
        <div className="space-y-12">
          {groupedItems.sectors.items.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">{CATEGORIES.sectors.label}</h2>
              <CardGrid items={groupedItems.sectors.items} categoryType="sectors" />
            </section>
          )}

          {groupedItems.digital.items.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">{CATEGORIES.digital.label}</h2>
              <CardGrid items={groupedItems.digital.items} categoryType="digital" />
            </section>
          )}

          {groupedItems.fields.items.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold mb-6">{CATEGORIES.fields.label}</h2>
              <CardGrid items={groupedItems.fields.items} categoryType="fields" />
            </section>
          )}

          {filteredItems.length === 0 && (
            <EmptyState
              title="No Results Found"
              description={`We couldn't find any resources matching "${searchQuery}". Try adjusting your search terms or browsing all categories.`}
              actionText="Clear Search"
              actionHref="/"
            />
          )}
        </div>
      </div>
    </main>
  )
}
