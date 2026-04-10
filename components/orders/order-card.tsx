import Link from "next/link";

import { formatCurrency, formatDate } from "@/lib/format";
import type { OrderRecord } from "@/types/order";

import { StatusBadge } from "@/components/ui/status-badge";

type OrderCardProps = {
  order: OrderRecord;
};

export function OrderCard({ order }: OrderCardProps) {
  return (
    <article className="rounded-3xl border border-stone-200/80 bg-white/85 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-stone-200/60">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-stone-500">
            {order.orderNumber}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-stone-950">
            {order.productName}
          </h3>
          <p className="mt-1 text-sm text-stone-600">{order.clientName}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-stone-500">Материал</dt>
          <dd className="mt-1 font-medium text-stone-900">{order.material}</dd>
        </div>
        <div>
          <dt className="text-stone-500">Срок</dt>
          <dd className="mt-1 font-medium text-stone-900">
            {formatDate(order.deadline)}
          </dd>
        </div>
        <div>
          <dt className="text-stone-500">Количество</dt>
          <dd className="mt-1 font-medium text-stone-900">{order.quantity} шт.</dd>
        </div>
        <div>
          <dt className="text-stone-500">Стоимость</dt>
          <dd className="mt-1 font-medium text-stone-900">
            {formatCurrency(order.estimatedCost)}
          </dd>
        </div>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/orders/${order.id}`}
          className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-700"
        >
          Открыть карточку
        </Link>
        <Link
          href={`/orders/${order.id}/edit`}
          className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          Редактировать
        </Link>
      </div>
    </article>
  );
}
