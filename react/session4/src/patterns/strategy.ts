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
    return [...products].sort((a, b) => a.name.localeCompare(b.name))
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
    return [...products].sort((a, b) => b.salesCount - a.salesCount)
  }
}

/*
Why must sort() return a new array?

sort() should return a new array to avoid modifying the original product list.
If it sorted the original array in place, other parts of the program using the
same array would unexpectedly see the changed order.

Example:

const items = products;
catalogue.sort(items);

console.log(products);

The original products array would already be sorted, even if another part of
the application expected the original order.
*/

class ProductCatalogue {
  private strategy: SortStrategy

  constructor(strategy: SortStrategy) {
    this.strategy = strategy
  }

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
  { name: 'Webcam', price: 1999, rating: 3.9, salesCount: 2100 },
  { name: 'Mouse', price: 899, rating: 4.5, salesCount: 3400 },
]

const catalogue = new ProductCatalogue(new SortByName())

console.log('By name:', catalogue.sort(products).map(p => p.name))

catalogue.setStrategy(new SortByPrice())
console.log('By price:', catalogue.sort(products).map(p => p.name))

catalogue.setStrategy(new SortByRating())
console.log('By rating:', catalogue.sort(products).map(p => p.name))

catalogue.setStrategy(new SortByPopularity())
console.log('By popularity:', catalogue.sort(products).map(p => p.name))

/*
The sort() call on ProductCatalogue looks identical for every strategy.

This shows that ProductCatalogue depends only on the SortStrategy interface,
not on any specific sorting implementation. The caller does not need to know
how sorting is performed.

Compared to a large if/else statement, this approach is cleaner, easier to
extend, and avoids modifying existing code whenever a new sorting method is
added.
*/

class SortByPriceDesc implements SortStrategy {
  sort(products: Product[]): Product[] {
    return [...products].sort((a, b) => b.price - a.price)
  }
}

catalogue.setStrategy(new SortByPriceDesc())
console.log('By price desc:', catalogue.sort(products).map(p => p.name))

/*
How many existing lines of code changed to add this strategy?

Zero existing lines were modified.

Only the new SortByPriceDesc class was added and selected using
setStrategy(). If an if/else implementation had been used, the existing
sorting logic would have needed to be edited to add another condition.
*/

type SortFn = (products: Product[]) => Product[]

const sortByName: SortFn = products =>
  [...products].sort((a, b) => a.name.localeCompare(b.name))

const sortByPrice: SortFn = products =>
  [...products].sort((a, b) => a.price - b.price)

function applySort(products: Product[], fn: SortFn): Product[] {
  return fn(products)
}

console.log('\nFunction-based strategies:')

console.log(
  'By name:',
  applySort(products, sortByName).map(p => p.name)
)

console.log(
  'By price:',
  applySort(products, sortByPrice).map(p => p.name)
)

console.log(
  'By rating inline:',
  applySort(products, p =>
    [...p].sort((a, b) => b.rating - a.rating)
  ).map(p => p.name)
)

/*
When would you prefer the class-based strategy over the function-based one?

Class-based strategies are better when the strategy needs its own state,
configuration, or dependencies.

For example, a DiscountStrategy that stores a discount percentage or accesses
a pricing service is easier to implement as a class. Simple stateless sorting
logic is well suited for function-based strategies.
*/