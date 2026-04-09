"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useOrder } from "@/hooks/use-order";
import { ApiError, fetchJson } from "@/lib/api";
import { formatCurrency, formatDate, formatDateTime } from "@/lib/format";
import { STATUS_OPTIONS, type OrderStatus } from "@/lib/order-status";
import type { OrderRecord } from "@/types/order";

import { LoadingPanel } from "@/components/ui/loading-panel";
import { PageHeader } from "@/components/ui/page-header";
import { StatusBadge } from "@/components/ui/status-badge";

type OrderDetailsScreenProps = {
  orderId: string;
};

export function OrderDetailsScreen({ orderId }: OrderDetailsScreenProps) {
  const router = useRouter();
  const { order, loading, error, setOrder, refetch } = useOrder(orderId);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>("NEW");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (order) {
      setSelectedStatus(order.status);
    }
  }, [order]);

  async function handleStatusUpdate() {
    if (!order) {
      return;
    }

    setIsUpdatingStatus(true);
    setActionError(null);
    setStatusMessage(null);

    try {
      const updatedOrder = await fetchJson<OrderRecord>(`/api/orders/${order.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: selectedStatus }),
      });

      setOrder(updatedOrder);
      setStatusMessage("Статус заказа успешно обновлен.");
    } catch (error) {
      setActionError(
        error instanceof ApiError
          ? error.message
          : "Не удалось изменить статус заказа.",
      );
    } finally {
      setIsUpdatingStatus(false);
    }
  }

  async function handleDelete() {
    if (!order) {
      return;
    }

    const isConfirmed = window.confirm(
      `Удалить заказ ${order.orderNumber}? Это действие нельзя отменить.`,
    );

    if (!isConfirmed) {
      return;
    }

    setIsDeleting(true);
    setActionError(null);

    try {
      await fetchJson<{ message: string }>(`/api/orders/${order.id}`, {
        method: "DELETE",
      });

      startTransition(() => {
        router.push("/orders");
      });
    } catch (error) {
      setActionError(
        error instanceof ApiError
          ? error.message
          : "Не удалось удалить заказ.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  if (loading) {
    return (
      <LoadingPanel
        title="Загружаем карточку заказа"
        description="Подтягиваем подробные данные и статус производства."
      />
    );
  }

  if (error || !order) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h2 className="text-2xl font-semibold">Карточка заказа недоступна</h2>
        <p className="mt-2 text-sm leading-6">
          {error ?? "Запись не найдена в базе данных."}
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
        eyebrow={order.orderNumber}
        title={order.productName}
        description={`Заказ клиента ${order.clientName}. Карточка объединяет полные данные, операции редактирования и отдельный сценарий изменения статуса.`}
        actions={
          <>
            <Link
              href="/orders"
              className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              К списку
            </Link>
            <Link
              href={`/orders/${order.id}/edit`}
              className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
            >
              Редактировать
            </Link>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={order.status} />
            <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
              {formatCurrency(order.estimatedCost)}
            </span>
          </div>

          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-stone-500">Клиент</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-950">
                {order.clientName}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Изделие</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-950">
                {order.productName}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Материал</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {order.material}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Количество</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {order.quantity} шт.
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Размеры</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {order.dimensions}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Срок выполнения</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {formatDate(order.deadline)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Создан</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {formatDateTime(order.createdAt)}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Обновлен</dt>
              <dd className="mt-1 text-base font-medium text-stone-900">
                {formatDateTime(order.updatedAt)}
              </dd>
            </div>
          </dl>

          <div className="mt-6 rounded-2xl bg-stone-50 p-4">
            <p className="text-sm font-medium text-stone-500">Комментарий</p>
            <p className="mt-2 text-sm leading-6 text-stone-700">
              {order.comment?.trim()
                ? order.comment
                : "Комментарий к заказу не указан."}
            </p>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Управление статусом
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-950">
              Изменить этап выполнения
            </h2>
            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-medium text-stone-700">
                Новый статус
              </span>
              <select
                value={selectedStatus}
                onChange={(event) =>
                  setSelectedStatus(event.target.value as OrderStatus)
                }
                className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={() => void handleStatusUpdate()}
              disabled={isUpdatingStatus}
              className="mt-4 w-full rounded-full bg-amber-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-amber-300"
            >
              {isUpdatingStatus ? "Сохраняем..." : "Обновить статус"}
            </button>
            {statusMessage ? (
              <p className="mt-3 text-sm text-emerald-700">{statusMessage}</p>
            ) : null}
          </section>

          <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              Действия
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <Link
                href={`/orders/${order.id}/edit`}
                className="rounded-full border border-stone-300 px-5 py-3 text-center text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                Редактировать заказ
              </Link>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={isDeleting}
                className="rounded-full bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:bg-red-300"
              >
                {isDeleting ? "Удаляем..." : "Удалить заказ"}
              </button>
            </div>
            {actionError ? (
              <p className="mt-3 text-sm text-red-700">{actionError}</p>
            ) : null}
          </section>
        </aside>
      </div>
    </div>
  );
}
