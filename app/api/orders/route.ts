import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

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
    const latestOrder = await prisma.order.findFirst({
      orderBy: { id: "desc" },
      select: { id: true },
    });

    const orderNumber = `ORD-${String((latestOrder?.id ?? 1000) + 1).padStart(
      4,
      "0",
    )}`;

    const order = await prisma.order.create({
      data: {
        orderNumber,
        clientName: String(payload.clientName ?? "").trim(),
        productName: String(payload.productName ?? "").trim(),
        material: String(payload.material ?? "").trim(),
        quantity: Number(payload.quantity ?? 1),
        dimensions: String(payload.dimensions ?? "").trim(),
        deadline: new Date(`${payload.deadline}T00:00:00`),
        estimatedCost: Math.round(Number(payload.estimatedCost ?? 0)),
        status: "NEW",
        comment: payload.comment ? String(payload.comment).trim() : null,
      },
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
