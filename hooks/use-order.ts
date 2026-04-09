"use client";

import { useEffect, useState } from "react";

import { ApiError, fetchJson } from "@/lib/api";
import type { OrderRecord } from "@/types/order";

export function useOrder(orderId: string) {
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function loadOrder() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchJson<OrderRecord>(`/api/orders/${orderId}`);
        setOrder(data);
      } catch (error) {
        setError(
          error instanceof ApiError
            ? error.message
            : "Не удалось загрузить данные заказа.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadOrder();
  }, [orderId, reloadKey]);

  return {
    order,
    loading,
    error,
    setOrder,
    refetch: () => setReloadKey((current) => current + 1),
  };
}
