import { EventEmitter } from 'events'

type Order = {
  id: string
  customerEmail: string
  total: number
}

class OrderStore extends EventEmitter {
  private orders: Order[] = []

  placeOrder(order: Order): void {
    this.orders.push(order)
    this.emit('orderPlaced', order)
  }

  cancelOrder(id: string): void {
    const index = this.orders.findIndex(o => o.id === id)

    if (index !== -1) {
      const [order] = this.orders.splice(index, 1)
      this.emit('orderCancelled', order)
    }
  }

  getOrders(): Order[] {
    return [...this.orders]
  }
}

const store = new OrderStore()

store.on('orderPlaced', order => {
  console.log(
    `[ShipmentQueue] scheduling delivery for ${order.id}`
  )
})

store.on('orderPlaced', order => {
  console.log(
    `[EmailService] sending confirmation to ${order.customerEmail}`
  )
})

store.on('orderPlaced', order => {
  console.log(
    `[AuditLog] recorded order ${order.id}`
  )
})

store.placeOrder({
  id: 'ORD-001',
  customerEmail: 'alice@example.com',
  total: 1500,
})

/*
Explore 2

EventEmitter already provides event registration, listener removal,
once-only listeners, named events, and listener management, reducing the
amount of custom Observer code we need to maintain.
*/