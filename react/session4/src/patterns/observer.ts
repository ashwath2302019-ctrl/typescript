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
    this.observers.forEach(o => o.update(data))
  }
}

/*
Why is notify protected instead of public?

notify() is protected so that only the Subject itself can decide when observers
should be notified. If it were public, any external code could trigger fake
notifications without changing the actual state.

Example:
store.notify({ id: "FAKE-001" });

Observers would receive an order notification even though no order was actually
placed. This could send fake emails, create shipment requests, or record
incorrect audit logs, leading to inconsistent system behavior.
*/

type Order = {
  id: string
  customerEmail: string
  total: number
}

class OrderStore extends Subject {
  private orders: Order[] = []

  placeOrder(order: Order): void {
    this.orders.push(order)
    this.notify(order)
  }

  cancelOrder(id: string): void {
    const index = this.orders.findIndex(order => order.id === id)

    if (index !== -1) {
      const [order] = this.orders.splice(index, 1)

      this.notify({
        cancelled: true,
        order,
      })
    }
  }

  getOrders(): Order[] {
    return [...this.orders]
  }
}

class ShipmentQueue implements Observer {
  update(data: unknown): void {
    if (
      typeof data === 'object' &&
      data !== null &&
      'id' in data
    ) {
      const order = data as Order

      console.log(
        `[ShipmentQueue] scheduling delivery for ${order.id}`
      )
    }
  }
}

class EmailService implements Observer {
  update(data: unknown): void {
    if (
      typeof data === 'object' &&
      data !== null &&
      'customerEmail' in data
    ) {
      const order = data as Order

      console.log(
        `[EmailService] sending confirmation to ${order.customerEmail}`
      )
    }
  }
}

class AuditLog implements Observer {
  update(data: unknown): void {
    if (
      typeof data === 'object' &&
      data !== null &&
      'id' in data
    ) {
      const order = data as Order

      console.log(
        `[AuditLog] recorded order ${order.id} at ${new Date().toISOString()}`
      )
    }
  }
}

class AnalyticsService implements Observer {
  update(data: unknown): void {
    if (
      typeof data === 'object' &&
      data !== null &&
      'id' in data &&
      'total' in data
    ) {
      const order = data as Order

      console.log(
        `[AnalyticsService] tracking purchase event for order ${order.id}, value: ${order.total}`
      )
    }
  }
}

const store = new OrderStore()

const shipment = new ShipmentQueue()
const email = new EmailService()
const audit = new AuditLog()
const analytics = new AnalyticsService()

store.subscribe(shipment)
store.subscribe(email)
store.subscribe(audit)

store.placeOrder({
  id: 'ORD-001',
  customerEmail: 'alice@example.com',
  total: 1500,
})

store.placeOrder({
  id: 'ORD-002',
  customerEmail: 'bob@example.com',
  total: 800,
})

/*
How many lines of OrderStore changed to add AuditLog?

Zero lines in OrderStore changed.

Only a new AuditLog observer was created and subscribed.
This shows that the Observer pattern follows the Open/Closed Principle,
allowing new functionality to be added without modifying existing subject logic.
*/

console.log('\n--- Unsubscribe AuditLog ---')

store.unsubscribe(audit)

store.placeOrder({
  id: 'ORD-003',
  customerEmail: 'carol@example.com',
  total: 200,
})

console.log('\n--- Subscribe AuditLog Again ---')

store.subscribe(audit)

store.placeOrder({
  id: 'ORD-004',
  customerEmail: 'david@example.com',
  total: 450,
})

/*
When would you unsubscribe an observer at runtime?

1. A user disables email notifications, so the EmailService observer is removed.

2. A temporary analytics or monitoring service is stopped to reduce processing
or because it is no longer needed, while other observers continue working.
*/

console.log('\n--- Add AnalyticsService ---')

store.subscribe(analytics)

store.placeOrder({
  id: 'ORD-005',
  customerEmail: 'eve@example.com',
  total: 3200,
})

/*
Can you tell from placeOrder() that four different actions happen?

No. The placeOrder() method only calls notify(), so the additional work is hidden
inside the observer chain.

This becomes a problem when there are many observers or when some observers are
slow, perform expensive operations, or fail unexpectedly. A long observer chain
can make the system harder to understand, debug, and maintain, and it may also
increase the time required to process an event.
*/