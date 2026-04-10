export const ORDER_STATUSES = [
  "NEW",
  "APPROVED",
  "CUTTING",
  "ASSEMBLY",
  "PAINTING",
  "READY",
  "DELIVERED",
  "CANCELED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const STATUS_LABELS: Record<OrderStatus, string> = {
  NEW: "Новый",
  APPROVED: "Подтвержден",
  CUTTING: "Раскрой",
  ASSEMBLY: "Сборка",
  PAINTING: "Покраска",
  READY: "Готов",
  DELIVERED: "Выдан",
  CANCELED: "Отменен",
};

export const STATUS_STYLES: Record<OrderStatus, string> = {
  NEW: "bg-slate-100 text-slate-700 ring-slate-200",
  APPROVED: "bg-sky-100 text-sky-700 ring-sky-200",
  CUTTING: "bg-amber-100 text-amber-800 ring-amber-200",
  ASSEMBLY: "bg-indigo-100 text-indigo-700 ring-indigo-200",
  PAINTING: "bg-rose-100 text-rose-700 ring-rose-200",
  READY: "bg-emerald-100 text-emerald-700 ring-emerald-200",
  DELIVERED: "bg-teal-100 text-teal-700 ring-teal-200",
  CANCELED: "bg-zinc-200 text-zinc-700 ring-zinc-300",
};

export const STATUS_OPTIONS = ORDER_STATUSES.map((status) => ({
  value: status,
  label: STATUS_LABELS[status],
}));

export const IN_PROGRESS_STATUSES: OrderStatus[] = [
  "APPROVED",
  "CUTTING",
  "ASSEMBLY",
  "PAINTING",
];
