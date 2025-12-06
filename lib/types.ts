export interface CardData {
  id: string
  name: string
  description: string
}

export interface CategoryGroup {
  label: string
  icon: string
  items: CardData[]
}

export interface LearningResource {
  id: string
  category: string
  name: string
  icon: string
}
