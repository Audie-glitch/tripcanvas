export interface Card {
  id: string
  title: string
  note: string
  url: string
}

export interface Day {
  id: string
  title: string
  date: string
  cards: Card[]
}

export interface Trip {
  id: string
  name: string
  startDate: string
  endDate: string
  days: Day[]
  ideas: Card[]
}
