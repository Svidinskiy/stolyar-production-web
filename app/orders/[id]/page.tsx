import { OrderDetailsScreen } from "@/components/orders/order-details-screen";

type OrderDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailsPage({
  params,
}: OrderDetailsPageProps) {
  const { id } = await params;

  return <OrderDetailsScreen orderId={id} />;
}
