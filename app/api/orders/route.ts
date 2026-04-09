import { NextResponse } from "next/server";

import { generateOrderNumber } from "@/lib/orders";
import { prisma } from "@/lib/prisma";
import {
  createOrderSchema,
  formatZodFieldErrors,
  normalizeOrderPayload,
} from "@/lib/validation/order";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      orderBy: [{ createdAt: "desc" }],
    });

    return NextResponse.json(orders);
  } catch (error) {
    console.error("Ошибка при получении заказов:", error);

    return NextResponse.json(
      { error: "Не удалось получить список заказов." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const parsedPayload = createOrderSchema.safeParse(payload);

    if (!parsedPayload.success) {
      return NextResponse.json(
        {
          error: "Проверьте корректность заполнения формы.",
          fieldErrors: formatZodFieldErrors(parsedPayload.error),
        },
        { status: 400 },
      );
    }

    const order = await prisma.$transaction(async (tx) => {
      const orderNumber = await generateOrderNumber(tx);

      return tx.order.create({
        data: {
          orderNumber,
          ...normalizeOrderPayload(parsedPayload.data),
        },
      });
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error("Ошибка при создании заказа:", error);

    return NextResponse.json(
      { error: "Не удалось создать заказ." },
      { status: 500 },
    );
  }
}
