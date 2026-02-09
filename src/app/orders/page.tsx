import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";
import { StatusBadge } from "@/components/shared/status-badge";

const orders = [
  { id: "ORD-1001", amountKobo: 18250000, status: "ESCROWED" as const, updatedAt: "2026-02-08" },
  { id: "ORD-1000", amountKobo: 3800000, status: "RELEASED" as const, updatedAt: "2026-02-05" },
];

export default function OrdersPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Orders</h1>
      <p className="mt-2 text-sm text-muted-foreground">Track payment and escrow statuses.</p>
      <Card className="mt-6">
        <CardHeader><CardTitle>Recent orders</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border/60">
                    <td className="py-3 font-medium">{order.id}</td>
                    <td className="py-3 tabular-nums"><Money amountKobo={order.amountKobo} /></td>
                    <td className="py-3"><StatusBadge status={order.status} /></td>
                    <td className="py-3 text-muted-foreground">{order.updatedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
