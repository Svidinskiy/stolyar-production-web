"use client";

import Link from "next/link";
import { useDeferredValue, useState } from "react";

import { useOrders } from "@/hooks/use-orders";
import { ORDER_STATUSES, STATUS_LABELS, type OrderStatus } from "@/lib/order-status";

import { OrderCard } from "@/components/orders/order-card";
import { EmptyState } from "@/components/ui/empty-state";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { PageHeader } from "@/components/ui/page-header";

type StatusFilter = OrderStatus | "ALL";

export function OrdersListScreen() {
  const { orders, loading, error, refetch } = useOrders();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("ALL");
  const deferredSearch = useDeferredValue(searchQuery.trim().toLowerCase());

  const filteredOrders = orders.filter((order) => {
    const matchesStatus =
      statusFilter === "ALL" ? true : order.status === statusFilter;

    const matchesSearch =
      deferredSearch.length === 0
        ? true
        : `${order.clientName} ${order.productName}`
            .toLowerCase()
            .includes(deferredSearch);

    return matchesStatus && matchesSearch;
  });

  if (loading) {
    return (
      <LoadingPanel
        title="Загружаем реестр заказов"
        description="Подготавливаем фильтры, поиск и список карточек."
      />
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h2 className="text-2xl font-semibold">Не удалось открыть список заказов</h2>
        <p className="mt-2 text-sm leading-6">{error}</p>
        <button
          type="button"
          onClick={() => void refetch()}
          className="mt-4 rounded-full bg-red-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          Повторить
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Заказы"
        title="Реестр заказов мастерской"
        description="Список заказов с быстрым поиском по клиенту или изделию и фильтрацией по текущему этапу производства."
        actions={
          <Link
            href="/orders/new"
            className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
          >
            Добавить заказ
          </Link>
        }
      />

      <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_0.7fr_auto] lg:items-end">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Поиск
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Например, Иван Петров или стол"
              className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Статус
            </span>
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
              className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            >
              <option value="ALL">Все статусы</option>
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-700">
            Найдено заказов:{" "}
            <span className="font-semibold text-stone-950">
              {filteredOrders.length}
            </span>
          </div>
        </div>
      </section>

      {orders.length === 0 ? (
        <EmptyState
          title="Список заказов пуст"
          description="Добавьте первый заказ, чтобы увидеть карточки, фильтрацию по статусам и производственную сводку на главной странице."
          actionHref="/orders/new"
          actionLabel="Создать заказ"
        />
      ) : filteredOrders.length === 0 ? (
        <EmptyState
          title="Ничего не найдено"
          description="Попробуйте изменить поисковый запрос или выбрать другой статус. Фильтрация работает без перезагрузки страницы."
        />
      ) : (
        <section className="grid gap-4 xl:grid-cols-2">
          {filteredOrders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </section>
      )}
    </div>
  );
}
