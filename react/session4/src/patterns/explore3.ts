type Product = {
  name: string
  price: number
  rating: number
  salesCount: number
}

interface SortStrategy {
  sort(products: Product[]): Product[]
}

class SortByField implements SortStrategy {
  constructor(
    private field: keyof Product,
    private direction: 'asc' | 'desc'
  ) {}

  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => {
      const first = a[this.field]
      const second = b[this.field]

      if (typeof first === 'string' && typeof second === 'string') {
        return this.direction === 'asc'
          ? first.localeCompare(second)
          : second.localeCompare(first)
      }

      return this.direction === 'asc'
        ? Number(first) - Number(second)
        : Number(second) - Number(first)
    })
  }
}

const products: Product[] = [
  { name: 'Keyboard', price: 2499, rating: 4.3, salesCount: 1200 },
  { name: 'Monitor', price: 18999, rating: 4.7, salesCount: 340 },
  { name: 'Headset', price: 3499, rating: 4.1, salesCount: 870 },
]

console.log(
  new SortByField('price', 'asc')
    .sort(products)
    .map(p => p.name)
)

console.log(
  new SortByField('rating', 'desc')
    .sort(products)
    .map(p => p.name)
)

/*
Explore 3

Class-based strategies store configuration as object state. A closure can
also store configuration, but classes are easier to extend, test, and reuse
when additional behavior or dependencies are required.
*/