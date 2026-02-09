import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/payouts", label: "Payouts" },
];

export default function AdminOrdersPage() {
  return (
    <DashboardShell title="Admin" links={links} pathname="/admin/orders">
      <h1 className="text-3xl font-semibold tracking-tight">Order Oversight</h1>
      <Card>
        <CardHeader><CardTitle>Flagged orders</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Issue</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/60"><td className="py-3">ORD-1001</td><td className="py-3">Delayed delivery confirmation</td><td className="py-3"><StatusBadge status="ESCROWED" /></td><td className="py-3">2026-02-08</td></tr>
                <tr><td className="py-3">ORD-0995</td><td className="py-3">Refund requested</td><td className="py-3"><StatusBadge status="REFUNDED" /></td><td className="py-3">2026-02-03</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
