import type { OrderStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

const variantByStatus: Record<OrderStatus, "default" | "secondary" | "success" | "warning" | "danger"> = {
  PAID: "default",
  ESCROWED: "warning",
  RELEASED: "success",
  REFUNDED: "danger",
  PENDING: "secondary",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return <Badge variant={variantByStatus[status]}>{status}</Badge>;
}
