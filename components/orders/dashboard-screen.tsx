"use client";

import Link from "next/link";

import { useOrders } from "@/hooks/use-orders";
import { formatCurrency, formatDate } from "@/lib/format";
import { buildDashboardStats } from "@/lib/orders";

import { EmptyState } from "@/components/ui/empty-state";
import { LoadingPanel } from "@/components/ui/loading-panel";
import { PageHeader } from "@/components/ui/page-header";
import { StatCard } from "@/components/ui/stat-card";
import { StatusBadge } from "@/components/ui/status-badge";

export function DashboardScreen() {
  const { orders, loading, error, refetch } = useOrders();
  const stats = buildDashboardStats(orders);
  const latestOrders = orders.slice(0, 5);

  if (loading) {
    return (
      <LoadingPanel
        title="Загружаем статистику мастерской"
        description="Подтягиваем данные по текущим заказам и последним изменениям."
      />
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 text-red-900">
        <h2 className="text-2xl font-semibold">Не удалось загрузить дашборд</h2>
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
        eyebrow="Главная"
        title="Учёт заказов столярной мастерской"
        description="Компактный учебный MVP для демонстрации командной разработки: backend хранит и обрабатывает данные заказов, frontend показывает их в удобном интерфейсе и поддерживает рабочий сценарий от создания до выдачи."
        actions={
          <>
            <Link
              href="/orders"
              className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              Перейти к списку
            </Link>
            <Link
              href="/orders/new"
              className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
            >
              Создать заказ
            </Link>
          </>
        }
      />

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          label="Всего заказов"
          value={stats.total}
          hint="Общее количество записей в системе."
          accentClassName="bg-stone-900"
        />
        <StatCard
          label="Новые"
          value={stats.newCount}
          hint="Заказы, которые только поступили в работу."
          accentClassName="bg-slate-400"
        />
        <StatCard
          label="В работе"
          value={stats.inProgressCount}
          hint="Этапы от подтверждения до покраски."
          accentClassName="bg-amber-500"
        />
        <StatCard
          label="Готовые"
          value={stats.readyCount}
          hint="Изделия готовы к выдаче или отгрузке."
          accentClassName="bg-emerald-500"
        />
        <StatCard
          label="Выданные"
          value={stats.deliveredCount}
          hint="Успешно завершенные заказы."
          accentClassName="bg-teal-500"
        />
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
                Последние заказы
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-stone-950">
                Актуальная производственная лента
              </h2>
            </div>

            <Link
              href="/orders"
              className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
            >
              Все заказы
            </Link>
          </div>

          {latestOrders.length === 0 ? (
            <div className="mt-6">
              <EmptyState
                title="Заказов пока нет"
                description="После добавления первого заказа здесь появятся последние изменения и быстрый переход в карточки."
                actionHref="/orders/new"
                actionLabel="Создать первый заказ"
              />
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {latestOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-stone-50/80 p-4 lg:flex-row lg:items-center lg:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-xs uppercase tracking-[0.26em] text-stone-500">
                        {order.orderNumber}
                      </p>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="mt-2 text-lg font-semibold text-stone-900">
                      {order.productName}
                    </p>
                    <p className="text-sm text-stone-600">
                      {order.clientName} • срок до {formatDate(order.deadline)}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-stone-500">Стоимость</p>
                      <p className="text-lg font-semibold text-stone-900">
                        {formatCurrency(order.estimatedCost)}
                      </p>
                    </div>
                    <Link
                      href={`/orders/${order.id}`}
                      className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700"
                    >
                      Открыть
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside className="rounded-3xl border border-stone-200/80 bg-[linear-gradient(180deg,rgba(255,252,247,0.95),rgba(244,232,213,0.85))] p-6 shadow-sm">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Демонстрационный акцент
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-950">
            Что показать на защите
          </h2>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-stone-700">
            <li>Разделение на клиентский интерфейс и API для работы с заказами.</li>
            <li>Хранение статусов в SQLite через Prisma и автоматическую генерацию номера заказа.</li>
            <li>Единый сценарий: список, карточка, изменение статуса, редактирование и удаление.</li>
            <li>Командную документацию в папке `docs` для отчёта и защиты курсовой.</li>
          </ul>
        </aside>
      </div>
    </div>
  );
}
