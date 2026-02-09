import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const links = [
  { href: "/vendor/dashboard", label: "Dashboard" },
  { href: "/vendor/products", label: "Products" },
  { href: "/vendor/orders", label: "Orders" },
  { href: "/vendor/payouts", label: "Payouts" },
];

export default function VendorProductsPage() {
  return (
    <DashboardShell title="Vendor" links={links} pathname="/vendor/products">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Vendor Products</h1>
        <Button>Add product</Button>
      </div>
      <Card>
        <CardHeader><CardTitle>Catalog</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Product</th>
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/60"><td className="py-3">Wireless POS Terminal</td><td className="py-3">24</td><td className="py-3">ACTIVE</td><td className="py-3">Edit</td></tr>
                <tr><td className="py-3">SME Inventory Scanner</td><td className="py-3">40</td><td className="py-3">ACTIVE</td><td className="py-3">Edit</td></tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}
