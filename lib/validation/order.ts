import { z } from "zod";

import { ORDER_STATUSES, type OrderStatus } from "@/lib/order-status";

const quantitySchema = z
  .string()
  .trim()
  .min(1, "Укажите количество.")
  .refine(
    (value) => Number.isInteger(Number(value)) && Number(value) > 0,
    "Количество должно быть положительным целым числом.",
  );

const priceSchema = z
  .string()
  .trim()
  .min(1, "Укажите ориентировочную стоимость.")
  .refine(
    (value) => Number.isFinite(Number(value)) && Number(value) >= 0,
    "Стоимость должна быть числом не меньше 0.",
  );

const deadlineSchema = z
  .string()
  .trim()
  .min(1, "Укажите срок выполнения.")
  .refine(
    (value) => !Number.isNaN(new Date(`${value}T00:00:00`).getTime()),
    "Укажите корректную дату.",
  );

export const orderFormSchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Имя клиента должно содержать минимум 2 символа.")
    .max(80, "Имя клиента не должно превышать 80 символов."),
  productName: z
    .string()
    .trim()
    .min(2, "Укажите название изделия.")
    .max(80, "Название изделия не должно превышать 80 символов."),
  material: z
    .string()
    .trim()
    .min(2, "Укажите материал.")
    .max(50, "Название материала не должно превышать 50 символов."),
  quantity: quantitySchema,
  dimensions: z
    .string()
    .trim()
    .min(3, "Укажите габариты изделия.")
    .max(100, "Габариты не должны превышать 100 символов."),
  deadline: deadlineSchema,
  estimatedCost: priceSchema,
  status: z.enum(ORDER_STATUSES),
  comment: z
    .string()
    .trim()
    .max(500, "Комментарий не должен превышать 500 символов.")
    .optional()
    .or(z.literal("")),
});

export const createOrderSchema = orderFormSchema.omit({ status: true });
export const updateOrderSchema = orderFormSchema;
export const updateStatusSchema = z.object({
  status: z.enum(ORDER_STATUSES),
});

export type OrderFormInput = z.input<typeof orderFormSchema>;
type NormalizedOrderInput =
  | z.input<typeof orderFormSchema>
  | (z.input<typeof createOrderSchema> & { status?: OrderStatus });

export function normalizeOrderPayload(input: NormalizedOrderInput) {
  return {
    clientName: input.clientName.trim(),
    productName: input.productName.trim(),
    material: input.material.trim(),
    quantity: Number(input.quantity),
    dimensions: input.dimensions.trim(),
    deadline: new Date(`${input.deadline}T00:00:00`),
    estimatedCost: Math.round(Number(input.estimatedCost)),
    status: input.status ?? "NEW",
    comment: input.comment?.trim() ? input.comment.trim() : null,
  };
}

export function formatZodFieldErrors(error: z.ZodError) {
  return error.flatten().fieldErrors;
}
