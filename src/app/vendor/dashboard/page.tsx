import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";

const links = [
  { href: "/vendor/dashboard", label: "Dashboard" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/orders", label: "Orders" },
  { href: "/vendor/payouts", label: "Payouts" },
];

export default function VendorDashboardPage() {
  return (
    <DashboardShell title="Vendor" links={links} pathname="/vendor/dashboard">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Vendor Dashboard</h1>
        <p className="mt-2 text-sm text-muted-foreground">Escrow and payout visibility in one place.</p>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card><CardHeader><CardTitle className="text-sm">Revenue (today)</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={8400000} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Escrow balance</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={128000000} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Available balance</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={43000000} /></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-sm">Payout pending</CardTitle></CardHeader><CardContent className="text-2xl font-semibold tabular-nums"><Money amountKobo={9500000} /></CardContent></Card>
      </section>
    </DashboardShell>
  );
}
