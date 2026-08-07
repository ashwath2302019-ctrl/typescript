type Product = {
  name: string
  price: number
  rating: number
  salesCount: number
}

interface SortStrategy {
  sort(products: Product[]): Product[]
}

class SortByName implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) =>
      a.name.localeCompare(b.name)
    )
  }
}

class SortByPrice implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => a.price - b.price)
  }
}

class SortByRating implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.rating - a.rating)
  }
}

class SortByPopularity implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort(
      (a, b) => b.salesCount - a.salesCount
    )
  }
}

class SortStrategyFactory {
  static create(type: string): SortStrategy {
    switch (type) {
      case 'name':
        return new SortByName()

      case 'price':
        return new SortByPrice()

      case 'rating':
        return new SortByRating()

      case 'popularity':
        return new SortByPopularity()

      default:
        throw new Error(`Unknown strategy: ${type}`)
    }
  }
}

class ProductCatalogue {
  constructor(private strategy: SortStrategy) {}

  setStrategy(strategy: SortStrategy): void {
    this.strategy = strategy
  }

  sort(products: Product[]): Product[] {
    return this.strategy.sort(products)
  }
}

const products: Product[] = [
  { name: 'Keyboard', price: 2499, rating: 4.3, salesCount: 1200 },
  { name: 'Monitor', price: 18999, rating: 4.7, salesCount: 340 },
  { name: 'Headset', price: 3499, rating: 4.1, salesCount: 870 },
]

const catalogue = new ProductCatalogue(
  SortStrategyFactory.create('rating')
)

console.log(catalogue.sort(products).map(p => p.name))

/*
Explore 4

The Factory creates the appropriate Strategy object based on a string,
while the Strategy performs the sorting algorithm. This keeps object
creation centralized and allows new strategies to be added with minimal
changes to the client code.
*/