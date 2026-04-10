import { format } from "date-fns";
import { ru } from "date-fns/locale";

export function formatDate(value: string | Date) {
  return format(new Date(value), "d MMM yyyy", { locale: ru });
}

export function formatDateTime(value: string | Date) {
  return format(new Date(value), "d MMM yyyy, HH:mm", { locale: ru });
}

export function formatDateInput(value: string | Date) {
  return format(new Date(value), "yyyy-MM-dd");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
}
