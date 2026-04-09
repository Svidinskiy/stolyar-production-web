"use client";

import { useEffect, useState } from "react";

import { ApiError, fetchJson } from "@/lib/api";
import type { OrderRecord } from "@/types/order";

export function useOrders() {
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchJson<OrderRecord[]>("/api/orders");
        setOrders(data);
      } catch (error) {
        setError(
          error instanceof ApiError
            ? error.message
            : "Не удалось загрузить список заказов.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadOrders();
  }, [reloadKey]);

  return {
    orders,
    loading,
    error,
    refetch: () => setReloadKey((current) => current + 1),
  };
}
