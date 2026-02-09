import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";
import { StatusBadge } from "@/components/shared/status-badge";

const links = [
  { href: "/vendor/dashboard", label: "Dashboard" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/orders", label: "Orders" },
  { href: "/vendor/payouts", label: "Payouts" },
];

export default function VendorPayoutsPage() {
  return (
    <DashboardShell title="Vendor" links={links} pathname="/vendor/payouts">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Vendor Payouts</h1>
        <Button>Request payout</Button>
      </div>
      <Card>
        <CardHeader><CardTitle>Payout history</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Request</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Updated</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/60"><td className="py-3">PAYOUT-023</td><td className="py-3 tabular-nums"><Money amountKobo={6500000} /></td><td className="py-3"><StatusBadge status="PENDING" /></td><td className="py-3">2026-02-08</td></tr>
                <tr><td className="py-3">PAYOUT-022</td><td className="py-3 tabular-nums"><Money amountKobo={7800000} /></td><td className="py-3"><StatusBadge status="RELEASED" /></td><td className="py-3">2026-02-02</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
