import { IN_PROGRESS_STATUSES, type OrderStatus } from "@/lib/order-status";
import type { DashboardStats, OrderRecord } from "@/types/order";

type OrderNumberClient = {
  order: {
    findFirst(args: {
      orderBy: { id: "desc" };
      select: { orderNumber: true };
    }): Promise<{ orderNumber: string } | null>;
  };
};

export async function generateOrderNumber(client: OrderNumberClient) {
  const latestOrder = await client.order.findFirst({
    orderBy: { id: "desc" },
    select: { orderNumber: true },
  });

  const lastNumber = latestOrder
    ? Number.parseInt(latestOrder.orderNumber.replace("ORD-", ""), 10)
    : 1000;

  return `ORD-${String(lastNumber + 1).padStart(4, "0")}`;
}

export function isOrderInProgress(status: OrderStatus) {
  return IN_PROGRESS_STATUSES.includes(status);
}

export function buildDashboardStats(
  orders: Array<Pick<OrderRecord, "status">>,
): DashboardStats {
  return {
    total: orders.length,
    newCount: orders.filter((order) => order.status === "NEW").length,
    inProgressCount: orders.filter((order) => isOrderInProgress(order.status))
      .length,
    readyCount: orders.filter((order) => order.status === "READY").length,
    deliveredCount: orders.filter((order) => order.status === "DELIVERED")
      .length,
  };
}
