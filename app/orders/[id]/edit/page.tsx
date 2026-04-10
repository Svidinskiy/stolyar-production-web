import { EditOrderScreen } from "@/components/orders/edit-order-screen";

type EditOrderPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditOrderPage({ params }: EditOrderPageProps) {
  const { id } = await params;

  return <EditOrderScreen orderId={id} />;
}
