interface Observer {
  update(data: unknown): void
}

class Subject {
  private observers: Observer[] = []

  subscribe(observer: Observer): void {
    this.observers.push(observer)
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter(o => o !== observer)
  }

  protected notify(data: unknown): void {
    this.observers.forEach(observer => observer.update(data))
  }
}

type PriceChangeEvent = {
  product: string
  oldPrice: number
  newPrice: number
}

class PricingEngine extends Subject {
  updatePrice(
    product: string,
    oldPrice: number,
    newPrice: number
  ): void {
    this.notify({
      product,
      oldPrice,
      newPrice,
    })
  }
}

class DiscountAlertObserver implements Observer {
  update(data: unknown): void {
    if (
      typeof data !== 'object' ||
      data === null ||
      !('product' in data) ||
      !('oldPrice' in data) ||
      !('newPrice' in data)
    ) {
      return
    }

    const event = data as PriceChangeEvent

    const discount =
      ((event.oldPrice - event.newPrice) / event.oldPrice) * 100

    if (discount > 10) {
      console.log(
        `[Discount] ${event.product} dropped by ${discount.toFixed(
          2
        )}% — alert sent`
      )
    }
  }
}

class PriceHistoryObserver implements Observer {
  update(data: unknown): void {
    if (
      typeof data !== 'object' ||
      data === null ||
      !('product' in data) ||
      !('oldPrice' in data) ||
      !('newPrice' in data)
    ) {
      return
    }

    const event = data as PriceChangeEvent

    console.log(
      `[History] ${event.product}: ${event.oldPrice} -> ${event.newPrice}`
    )
  }
}

class BudgetTrackerObserver implements Observer {
  private readonly budgetLimit = 2000

  update(data: unknown): void {
    if (
      typeof data !== 'object' ||
      data === null ||
      !('product' in data) ||
      !('newPrice' in data)
    ) {
      return
    }

    const event = data as PriceChangeEvent

    if (event.newPrice < this.budgetLimit) {
      console.log(
        `[Budget] ${event.product} is now under budget at ${event.newPrice}`
      )
    }
  }
}

const engine = new PricingEngine()

engine.subscribe(new DiscountAlertObserver())
engine.subscribe(new PriceHistoryObserver())
engine.subscribe(new BudgetTrackerObserver())

engine.updatePrice('Monitor', 18999, 14999)
engine.updatePrice('Keyboard', 2499, 1999)
engine.updatePrice('Mouse', 899, 849)

/*
Which observer fires for which price change?

Monitor (18999 -> 14999)
- DiscountAlertObserver fires because the price dropped by more than 10%.
- PriceHistoryObserver fires because it records every price change.
- BudgetTrackerObserver does not fire because the new price is still above 2000.

Keyboard (2499 -> 1999)
- DiscountAlertObserver fires because the price dropped by about 20%.
- PriceHistoryObserver fires because it logs every update.
- BudgetTrackerObserver fires because the new price is below the 2000 budget threshold.

Mouse (899 -> 849)
- DiscountAlertObserver does not fire because the discount is less than 10%.
- PriceHistoryObserver fires because it always records price changes.
- BudgetTrackerObserver fires because the new price is below the budget limit.

This demonstrates that all observers receive every event, but each observer
decides independently whether it should react.
*/