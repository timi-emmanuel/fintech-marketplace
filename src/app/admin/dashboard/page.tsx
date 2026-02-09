import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/vendors", label: "Vendors" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/payouts", label: "Payouts" },
];

export default function AdminDashboardPage() {
  return (
    <DashboardShell title="Admin" links={links} pathname="/admin/dashboard">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Operational queue and platform exposure.</p>
      </div>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card><CardHeader><CardTitle className="text-sm">Total escrow</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={985000000} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Platform revenue</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={126000000} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Payout approvals</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">5</CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Vendor approvals</CardTitle></CardHeader><CardContent className="text-2xl font-semibold">7</CardContent></Card>
      </section>
    </DashboardShell>
  );
}
