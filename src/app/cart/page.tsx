"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Money } from "@/components/shared/money";
import { useCart } from "@/store/cart-store";

export default function CartPage() {
  const { items, subtotalKobo, updateQty, removeItem, clearCart } = useCart();
  const feeKobo = useMemo(() => Math.round(subtotalKobo * 0.05), [subtotalKobo]);
  const totalKobo = subtotalKobo + feeKobo;

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 md:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Cart</h1>
      <p className="mt-2 text-sm text-muted-foreground">Money is tracked in kobo and rendered in NGN.</p>

      {items.length === 0 ? (
        <Card className="mt-6">
          <CardContent className="py-10 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Link href="/marketplace" className="mt-4 inline-block">
              <Button>Go to marketplace</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="space-y-3">
            {items.map((item) => (
              <Card key={item.productId}>
                <CardContent className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.vendorName}</p>
                    <p className="text-sm tabular-nums"><Money amountKobo={item.unitPriceKobo} /></p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" onClick={() => updateQty(item.productId, item.qty - 1)}>-</Button>
                    <span className="w-7 text-center text-sm tabular-nums">{item.qty}</span>
                    <Button variant="outline" size="sm" onClick={() => updateQty(item.productId, item.qty + 1)}>+</Button>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => removeItem(item.productId)}>Remove</Button>
                </CardContent>
              </Card>
            ))}
          </section>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="flex justify-between"><span>Subtotal</span><span className="tabular-nums"><Money amountKobo={subtotalKobo} /></span></p>
              <p className="flex justify-between"><span>Platform fee</span><span className="tabular-nums"><Money amountKobo={feeKobo} /></span></p>
              <p className="flex justify-between border-t border-border pt-2 font-semibold"><span>Total</span><span className="tabular-nums"><Money amountKobo={totalKobo} /></span></p>
              <Link href="/checkout" className="block pt-2"><Button className="w-full">Proceed to checkout</Button></Link>
              <Button variant="outline" className="w-full" onClick={clearCart}>Clear cart</Button>
            </CardContent>
          </Card>
        </div>
      )}
    </main>
  );
}
