import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Money } from "@/components/shared/money";

export default function CheckoutPage() {
  const subtotalKobo = 14500000;
  const feeKobo = 725000;
  const totalKobo = subtotalKobo + feeKobo;

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 md:grid-cols-[1.4fr_1fr] md:px-6">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
        <p className="text-sm text-muted-foreground">Step-based flow before Paystack initialization.</p>

        <Card>
          <CardHeader><CardTitle>1. Shipping details</CardTitle></CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <input className="h-10 rounded-xl border border-input bg-background px-3 text-sm" placeholder="Full name" />
            <input className="h-10 rounded-xl border border-input bg-background px-3 text-sm" placeholder="Phone" />
            <input className="h-10 rounded-xl border border-input bg-background px-3 text-sm md:col-span-2" placeholder="Address" />
            <input className="h-10 rounded-xl border border-input bg-background px-3 text-sm" placeholder="State" />
            <input className="h-10 rounded-xl border border-input bg-background px-3 text-sm" placeholder="City" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>2. Payment method</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Paystack will be initialized after order validation.</p>
            <Button className="mt-4">Initiate payment</Button>
          </CardContent>
        </Card>
      </section>

      <aside>
        <Card className="sticky top-20">
          <CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="flex justify-between"><span>Subtotal</span><Money amountKobo={subtotalKobo} /></p>
            <p className="flex justify-between"><span>Platform fee</span><Money amountKobo={feeKobo} /></p>
            <p className="flex justify-between border-t border-border pt-2 font-semibold"><span>Total</span><Money amountKobo={totalKobo} /></p>
          </CardContent>
        </Card>
      </aside>
    </main>
  );
}
