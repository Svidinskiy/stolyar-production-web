import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function parseOrderId(id: string) {
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }

  return numericId;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const orderId = parseOrderId(id);

  if (!orderId) {
    return NextResponse.json(
      { error: "Некорректный идентификатор заказа." },
      { status: 400 },
    );
  }

  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json({ error: "Заказ не найден." }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error("Ошибка при получении заказа:", error);

    return NextResponse.json(
      { error: "Не удалось получить данные заказа." },
      { status: 500 },
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const orderId = parseOrderId(id);

  if (!orderId) {
    return NextResponse.json(
      { error: "Некорректный идентификатор заказа." },
      { status: 400 },
    );
  }

  try {
    const existingOrder = await prisma.order.findUnique({
      where: { id: orderId },
      select: { id: true },
    });

    if (!existingOrder) {
      return NextResponse.json({ error: "Заказ не найден." }, { status: 404 });
    }

    const payload = await request.json();
    const payloadKeys =
      payload && typeof payload === "object" ? Object.keys(payload) : [];

    if (payloadKeys.length === 1 && payloadKeys.includes("status")) {
      const order = await prisma.order.update({
        where: { id: orderId },
        data: {
          status: payload.status,
        },
      });

      return NextResponse.json(order);
    }

    const order = await prisma.order.update({
      where: { id: orderId },
      data: {
        clientName: String(payload.clientName ?? "").trim(),
        productName: String(payload.productName ?? "").trim(),
        material: String(payload.material ?? "").trim(),
        quantity: Number(payload.quantity ?? 1),
        dimensions: String(payload.dimensions ?? "").trim(),
        deadline: new Date(`${payload.deadline}T00:00:00`),
        estimatedCost: Math.round(Number(payload.estimatedCost ?? 0)),
        status: payload.status,
        comment: payload.comment ? String(payload.comment).trim() : null,
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("Ошибка при обновлении заказа:", error);

    return NextResponse.json(
      { error: "Не удалось обновить заказ." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const orderId = parseOrderId(id);

  if (!orderId) {
    return NextResponse.json(
      { error: "Некорректный идентификатор заказа." },
      { status: 400 },
    );
  }

  try {
    const existingOrder = await prisma.order.findUnique({
      where: { id: orderId },
      select: { id: true },
    });

    if (!existingOrder) {
      return NextResponse.json({ error: "Заказ не найден." }, { status: 404 });
    }

    await prisma.order.delete({
      where: { id: orderId },
    });

    return NextResponse.json({
      message: "Заказ успешно удален.",
    });
  } catch (error) {
    console.error("Ошибка при удалении заказа:", error);

    return NextResponse.json(
      { error: "Не удалось удалить заказ." },
      { status: 500 },
    );
  }
}
