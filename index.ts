// Тип способа получения заказа: только самовывоз или курьер.
type DeliveryMethod = "pickup" | "courier"

// Описание одного заказа мастерской.
interface Order {
  title: string
  price: number
  count: number
  delivery: DeliveryMethod
  urgent: boolean
}

// Все проверочные заказы из условия идут в таком порядке.
const orders: Order[] = [
  {
    title: "Набор стикеров",
    price: 250,
    count: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    title: "Футболка",
    price: 1200,
    count: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    title: "Значок",
    price: 150,
    count: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    title: "Плакат",
    price: -100,
    count: 1,
    delivery: "courier",
    urgent: false,
  },
]

// Проверяем значения заказа во время выполнения программы.
// Если заказ правильный, возвращаем null, а если нет — текст ошибки.
function validateOrder(order: Order): string | null {
  if (typeof order.title !== "string" || order.title.trim() === "") {
    // Вложенный шаблон: если в названии только пробелы, добавляем подсказку.
    const hasOnlySpaces = typeof order.title === "string" && order.title.length > 0
    return `название не должно быть пустым${hasOnlySpaces ? ` (сейчас там только пробелы)` : ""}`
  }

  if (typeof order.price !== "number" || !Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом"
  }

  if (typeof order.count !== "number" || !Number.isInteger(order.count) || order.count <= 0) {
    return "количество должно быть целым числом больше 0"
  }

  if (order.delivery !== "pickup" && order.delivery !== "courier") {
    return "способ получения должен быть pickup или courier"
  }

  if (typeof order.urgent !== "boolean") {
    return "срочность должна быть true или false"
  }

  return null
}

// Считаем подытог, доставку, срочность и итоговую сумму заказа.
function calculateOrder(order: Order) {
  const subtotal = order.price * order.count
  const deliveryCost = order.delivery === "courier" ? 300 : 0
  const urgentCost = order.urgent ? 500 : 0
  const total = subtotal + deliveryCost + urgentCost

  return { subtotal, deliveryCost, urgentCost, total }
}

// Сначала проверяем заказ. Если он с ошибкой, печатаем только её.
// Для правильного заказа считаем и печатаем сумму.
function printOrder(order: Order): void {
  const errorText = validateOrder(order)

  if (errorText !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${errorText}`)
    return
  }

  const result = calculateOrder(order)
  const line =
    `${order.title} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | ` +
    `срочность: ${result.urgentCost} | итого: ${result.total}`

  console.log(line)
}

// Печатаем все заказы по порядку.
orders.forEach((order) => printOrder(order))
