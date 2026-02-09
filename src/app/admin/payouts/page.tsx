import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";
import { StatusBadge } from "@/components/shared/status-badge";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/payouts", label: "Payouts" },
];

export default function AdminPayoutsPage() {
  return (
    <DashboardShell title="Admin" links={links} pathname="/admin/payouts">
      <h1 className="text-3xl font-semibold tracking-tight">Payout Approvals</h1>
      <Card>
        <CardHeader><CardTitle>Pending payouts</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Request</th>
                  <th className="pb-3 font-medium">Vendor</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/60">
                  <td className="py-3">PAYOUT-023</td>
                  <td className="py-3">Lagos Pay Devices</td>
                  <td className="py-3 tabular-nums"><Money amountKobo={6500000} /></td>
                  <td className="py-3"><StatusBadge status="PENDING" /></td>
                  <td className="py-3"><Button size="sm">Approve</Button></td>
                </tr>
                <tr>
                  <td className="py-3">PAYOUT-022</td>
                  <td className="py-3">Kano Retail Tech</td>
                  <td className="py-3 tabular-nums"><Money amountKobo={7300000} /></td>
                  <td className="py-3"><StatusBadge status="PENDING" /></td>
                  <td className="py-3"><Button size="sm">Approve</Button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
