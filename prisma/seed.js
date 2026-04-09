/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const orders = [
  {
    orderNumber: "ORD-1001",
    clientName: "Иван Петров",
    productName: "Обеденный стол",
    material: "дуб",
    quantity: 1,
    dimensions: "160x90x75 см",
    deadline: new Date("2026-04-18"),
    estimatedCost: 48500,
    status: "NEW",
    comment: "Нужна устойчивая столешница и матовое покрытие.",
  },
  {
    orderNumber: "ORD-1002",
    clientName: "Анна Смирнова",
    productName: "Шкаф-купе",
    material: "МДФ",
    quantity: 1,
    dimensions: "220x180x60 см",
    deadline: new Date("2026-04-28"),
    estimatedCost: 76000,
    status: "APPROVED",
    comment: "Согласован светлый фасад и внутренние полки.",
  },
  {
    orderNumber: "ORD-1003",
    clientName: "Сергей Волков",
    productName: "Стеллаж",
    material: "береза",
    quantity: 2,
    dimensions: "200x100x35 см",
    deadline: new Date("2026-04-22"),
    estimatedCost: 35800,
    status: "CUTTING",
    comment: "Один стеллаж для мастерской, второй для офиса.",
  },
  {
    orderNumber: "ORD-1004",
    clientName: "Мария Кузнецова",
    productName: "Комод",
    material: "сосна",
    quantity: 1,
    dimensions: "120x80x45 см",
    deadline: new Date("2026-04-20"),
    estimatedCost: 29400,
    status: "ASSEMBLY",
    comment: "Нужно предусмотреть шариковые направляющие.",
  },
  {
    orderNumber: "ORD-1005",
    clientName: "Дмитрий Орлов",
    productName: "Тумба",
    material: "ЛДСП",
    quantity: 3,
    dimensions: "60x45x55 см",
    deadline: new Date("2026-04-16"),
    estimatedCost: 21600,
    status: "PAINTING",
    comment: "Комплект для офиса, единый оттенок графит.",
  },
  {
    orderNumber: "ORD-1006",
    clientName: "Ольга Лебедева",
    productName: "Полка",
    material: "дуб",
    quantity: 4,
    dimensions: "90x25x4 см",
    deadline: new Date("2026-04-14"),
    estimatedCost: 12800,
    status: "READY",
    comment: "Подготовить к самовывозу.",
  },
  {
    orderNumber: "ORD-1007",
    clientName: "Алексей Егоров",
    productName: "Шкаф",
    material: "МДФ",
    quantity: 1,
    dimensions: "210x140x55 см",
    deadline: new Date("2026-04-12"),
    estimatedCost: 68900,
    status: "DELIVERED",
    comment: "Заказ выдан клиенту, претензий нет.",
  },
  {
    orderNumber: "ORD-1008",
    clientName: "Наталья Павлова",
    productName: "Стол",
    material: "сосна",
    quantity: 1,
    dimensions: "140x80x75 см",
    deadline: new Date("2026-04-11"),
    estimatedCost: 25100,
    status: "CANCELED",
    comment: "Клиент отменил проект после согласования эскиза.",
  },
  {
    orderNumber: "ORD-1009",
    clientName: "Павел Фомин",
    productName: "Комод",
    material: "береза",
    quantity: 1,
    dimensions: "110x90x45 см",
    deadline: new Date("2026-04-25"),
    estimatedCost: 33200,
    status: "APPROVED",
    comment: "Запрос на мягкое закрывание ящиков.",
  },
  {
    orderNumber: "ORD-1010",
    clientName: "Елена Захарова",
    productName: "Стеллаж",
    material: "ЛДСП",
    quantity: 2,
    dimensions: "190x80x30 см",
    deadline: new Date("2026-04-30"),
    estimatedCost: 27400,
    status: "NEW",
    comment: "Нужна компактная конструкция под архив.",
  },
];

async function main() {
  await prisma.order.deleteMany();
  await prisma.order.createMany({ data: orders });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Ошибка при выполнении seed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
