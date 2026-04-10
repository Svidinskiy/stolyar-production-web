import Link from "next/link";

import { OrderForm } from "@/components/orders/order-form";
import { PageHeader } from "@/components/ui/page-header";

export default function NewOrderPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Создание заказа"
        title="Новый заказ для мастерской"
        description="Минимальная форма для регистрации клиента, изделия, сроков и ориентировочной стоимости. После сохранения заказ попадет в общую базу и получит статус «Новый»."
        actions={
          <Link
            href="/orders"
            className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            К списку заказов
          </Link>
        }
      />

      <OrderForm mode="create" />
    </div>
  );
}
