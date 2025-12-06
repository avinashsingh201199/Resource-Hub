"use client"

import { Button } from "@/components/ui/button"

interface CategoryFilterProps {
  categories: Array<{ id: string; label: string; icon: string }>
  selected: string | null
  onSelect: (category: string | null) => void
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === null ? "default" : "outline"}
        onClick={() => onSelect(null)}
        size="sm"
        className="rounded-full"
      >
        All Categories
      </Button>
      {categories.map((cat) => (
        <Button
          key={cat.id}
          variant={selected === cat.id ? "default" : "outline"}
          onClick={() => onSelect(cat.id)}
          size="sm"
          className="rounded-full"
        >
          <span className="mr-1">{cat.icon}</span>
          {cat.label}
        </Button>
      ))}
    </div>
  )
}
