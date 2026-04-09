import type { OrderStatus } from "@/lib/order-status";

export interface OrderRecord {
  id: number;
  orderNumber: string;
  clientName: string;
  productName: string;
  material: string;
  quantity: number;
  dimensions: string;
  deadline: string;
  estimatedCost: number;
  status: OrderStatus;
  comment: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  total: number;
  newCount: number;
  inProgressCount: number;
  readyCount: number;
  deliveredCount: number;
}
