import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/shared/status-badge";

const links = [
  { href: "/vendor/dashboard", label: "Dashboard" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/orders", label: "Orders" },
  { href: "/vendor/payouts", label: "Payouts" },
];

export default function VendorOrdersPage() {
  return (
    <DashboardShell title="Vendor" links={links} pathname="/vendor/orders">
      <h1 className="text-3xl font-semibold tracking-tight">Vendor Orders</h1>
      <Card>
        <CardHeader><CardTitle>Recent orders</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Order</th>
                  <th className="pb-3 font-medium">Customer</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/60"><td className="py-3">ORD-1001</td><td className="py-3">Ada N.</td><td className="py-3"><StatusBadge status="ESCROWED" /></td><td className="py-3">2026-02-08</td></tr>
                <tr><td className="py-3">ORD-1000</td><td className="py-3">Uche O.</td><td className="py-3"><StatusBadge status="RELEASED" /></td><td className="py-3">2026-02-05</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
