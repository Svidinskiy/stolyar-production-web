"use client";

import Link from "next/link";

import { useOrder } from "@/hooks/use-order";

import { OrderForm } from "@/components/orders/order-form";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { PageHeader } from "@/components/ui/page-header";

type EditOrderScreenProps = {
  orderId: string;
};

export function EditOrderScreen({ orderId }: EditOrderScreenProps) {
  const { order, loading, error, refetch } = useOrder(orderId);

  if (loading) {
    return (
      <LoadingPanel
        title="Загружаем заказ для редактирования"
        description="Подготавливаем текущие значения формы."
      />
    );
  }

  if (error || !order) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h2 className="text-2xl font-semibold">Не удалось открыть форму</h2>
        <p className="mt-2 text-sm leading-6">
          {error ?? "Заказ не найден или был удален."}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => void refetch()}
            className="rounded-full bg-red-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Повторить
          </button>
          <Link
            href="/orders"
            className="rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-900 transition hover:bg-red-100"
          >
            К списку заказов
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Редактирование"
        title={`Заказ ${order.orderNumber}`}
        description="Форма использует те же серверные и клиентские правила валидации, что и при создании нового заказа."
        actions={
          <Link
            href={`/orders/${order.id}`}
            className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            Вернуться в карточку
          </Link>
        }
      />

      <OrderForm mode="edit" orderId={orderId} initialOrder={order} />
    </div>
  );
}
