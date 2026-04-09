"use client";

import Link from "next/link";
import { startTransition, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { ApiError, type ApiFieldErrors, fetchJson } from "@/lib/api";
import { formatDateInput } from "@/lib/format";
import { STATUS_OPTIONS, type OrderStatus } from "@/lib/order-status";
import {
  createOrderSchema,
  updateOrderSchema,
  type OrderFormInput,
} from "@/lib/validation/order";
import type { OrderRecord } from "@/types/order";

import { StatusBadge } from "@/components/ui/status-badge";

type OrderFormMode = "create" | "edit";

type OrderFormProps = {
  mode: OrderFormMode;
  orderId?: string;
  initialOrder?: OrderRecord;
};

type OrderFormValues = OrderFormInput;
type FormErrors = Partial<Record<keyof OrderFormValues, string>>;

const inputClassName =
  "w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100";

function createInitialValues(order?: OrderRecord): OrderFormValues {
  if (!order) {
    return {
      clientName: "",
      productName: "",
      material: "",
      quantity: "1",
      dimensions: "",
      deadline: "",
      estimatedCost: "",
      status: "NEW",
      comment: "",
    };
  }

  return {
    clientName: order.clientName,
    productName: order.productName,
    material: order.material,
    quantity: String(order.quantity),
    dimensions: order.dimensions,
    deadline: formatDateInput(order.deadline),
    estimatedCost: String(order.estimatedCost),
    status: order.status,
    comment: order.comment ?? "",
  };
}

function mapFieldErrors(fieldErrors?: ApiFieldErrors) {
  const nextErrors: FormErrors = {};

  if (!fieldErrors) {
    return nextErrors;
  }

  for (const [key, messages] of Object.entries(fieldErrors)) {
    if (messages?.[0]) {
      nextErrors[key as keyof OrderFormValues] = messages[0];
    }
  }

  return nextErrors;
}

export function OrderForm({ mode, orderId, initialOrder }: OrderFormProps) {
  const router = useRouter();
  const [values, setValues] = useState<OrderFormValues>(
    createInitialValues(initialOrder),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setValues(createInitialValues(initialOrder));
  }, [initialOrder]);

  function updateField<K extends keyof OrderFormValues>(
    key: K,
    value: OrderFormValues[K],
  ) {
    setValues((current) => ({
      ...current,
      [key]: value,
    }));

    setErrors((current) => ({
      ...current,
      [key]: undefined,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);

    const payload =
      mode === "create"
        ? {
            clientName: values.clientName,
            productName: values.productName,
            material: values.material,
            quantity: values.quantity,
            dimensions: values.dimensions,
            deadline: values.deadline,
            estimatedCost: values.estimatedCost,
            comment: values.comment,
          }
        : values;

    const validationResult =
      mode === "create"
        ? createOrderSchema.safeParse(payload)
        : updateOrderSchema.safeParse(payload);

    if (!validationResult.success) {
      setErrors(mapFieldErrors(validationResult.error.flatten().fieldErrors));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetchJson<OrderRecord>(
        mode === "create" ? "/api/orders" : `/api/orders/${orderId}`,
        {
          method: mode === "create" ? "POST" : "PATCH",
          body: JSON.stringify(payload),
        },
      );

      startTransition(() => {
        router.push(`/orders/${response.id}`);
      });
    } catch (error) {
      if (error instanceof ApiError) {
        setSubmitError(error.message);
        setErrors(mapFieldErrors(error.fieldErrors));
      } else {
        setSubmitError("Не удалось сохранить заказ. Попробуйте еще раз.");
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
              {mode === "create" ? "Создание" : "Редактирование"}
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-950">
              {mode === "create"
                ? "Новый заказ в производство"
                : "Редактирование существующего заказа"}
            </h2>
          </div>

          {mode === "create" ? (
            <div className="rounded-2xl bg-stone-100 px-4 py-3 text-sm text-stone-700">
              Статус при создании: <StatusBadge status="NEW" className="ml-2" />
            </div>
          ) : (
            <div className="min-w-[240px]">
              <label className="mb-2 block text-sm font-medium text-stone-700">
                Текущий статус
              </label>
              <select
                value={values.status}
                onChange={(event) =>
                  updateField("status", event.target.value as OrderStatus)
                }
                className={inputClassName}
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status.value} value={status.value}>
                    {status.label}
                  </option>
                ))}
              </select>
              {errors.status ? (
                <p className="mt-2 text-sm text-red-700">{errors.status}</p>
              ) : null}
            </div>
          )}
        </div>
      </section>

      <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-stone-950">Основные данные</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Клиент
            </span>
            <input
              type="text"
              value={values.clientName}
              onChange={(event) => updateField("clientName", event.target.value)}
              className={inputClassName}
              placeholder="Например, Иван Петров"
            />
            {errors.clientName ? (
              <p className="mt-2 text-sm text-red-700">{errors.clientName}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Изделие
            </span>
            <input
              type="text"
              value={values.productName}
              onChange={(event) => updateField("productName", event.target.value)}
              className={inputClassName}
              placeholder="Например, шкаф или стол"
            />
            {errors.productName ? (
              <p className="mt-2 text-sm text-red-700">{errors.productName}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Материал
            </span>
            <input
              type="text"
              value={values.material}
              onChange={(event) => updateField("material", event.target.value)}
              className={inputClassName}
              placeholder="Например, дуб или МДФ"
            />
            {errors.material ? (
              <p className="mt-2 text-sm text-red-700">{errors.material}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Количество
            </span>
            <input
              type="number"
              min="1"
              step="1"
              value={values.quantity}
              onChange={(event) => updateField("quantity", event.target.value)}
              className={inputClassName}
            />
            {errors.quantity ? (
              <p className="mt-2 text-sm text-red-700">{errors.quantity}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Габариты
            </span>
            <input
              type="text"
              value={values.dimensions}
              onChange={(event) => updateField("dimensions", event.target.value)}
              className={inputClassName}
              placeholder="Например, 160x90x75 см"
            />
            {errors.dimensions ? (
              <p className="mt-2 text-sm text-red-700">{errors.dimensions}</p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Срок выполнения
            </span>
            <input
              type="date"
              value={values.deadline}
              onChange={(event) => updateField("deadline", event.target.value)}
              className={inputClassName}
            />
            {errors.deadline ? (
              <p className="mt-2 text-sm text-red-700">{errors.deadline}</p>
            ) : null}
          </label>
        </div>
      </section>

      <section className="rounded-3xl border border-stone-200/80 bg-white/85 p-6 shadow-sm">
        <h3 className="text-xl font-semibold text-stone-950">
          Экономика и комментарий
        </h3>
        <div className="mt-5 grid gap-5 md:grid-cols-[0.7fr_1.3fr]">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Ориентировочная стоимость, ₽
            </span>
            <input
              type="number"
              min="0"
              step="100"
              value={values.estimatedCost}
              onChange={(event) =>
                updateField("estimatedCost", event.target.value)
              }
              className={inputClassName}
              placeholder="Например, 32000"
            />
            {errors.estimatedCost ? (
              <p className="mt-2 text-sm text-red-700">
                {errors.estimatedCost}
              </p>
            ) : null}
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">
              Комментарий
            </span>
            <textarea
              value={values.comment}
              onChange={(event) => updateField("comment", event.target.value)}
              rows={5}
              className={inputClassName}
              placeholder="Дополнительные пожелания, детали производства или выдачи"
            />
            {errors.comment ? (
              <p className="mt-2 text-sm text-red-700">{errors.comment}</p>
            ) : null}
          </label>
        </div>
      </section>

      {submitError ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {submitError}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-700 disabled:cursor-not-allowed disabled:bg-stone-400"
        >
          {isSubmitting
            ? "Сохраняем..."
            : mode === "create"
              ? "Создать заказ"
              : "Сохранить изменения"}
        </button>
        <Link
          href={mode === "create" ? "/orders" : `/orders/${orderId}`}
          className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
        >
          Отмена
        </Link>
      </div>
    </form>
  );
}
